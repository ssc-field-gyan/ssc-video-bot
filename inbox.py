# Reads the Gyan Field Studio bot's pending updates (does NOT confirm them, so Zapier still sees text messages),
# downloads photos/videos whose caption starts with "post" from owner chats, publishes them on branch post-media,
# and records them in inbox.json on branch tg-inbox. The autopilot worker then writes captions and posts.
import json, os, subprocess, urllib.request, sys, time
B = os.environ.get('BOT', '')
if not B:
    print('NO_TOKEN: add repository secret GF_STUDIO_BOT_TOKEN'); sys.exit(1)
OWN = set(os.environ['OWNERS'].split(','))
api = lambda m, **q: json.load(urllib.request.urlopen(f'https://api.telegram.org/bot{B}/{m}?' + urllib.parse.urlencode(q), timeout=60))
import urllib.parse
def sh(c): subprocess.run(c, shell=True, check=True)
R = f"https://x-access-token:{os.environ['GH']}@github.com/{os.environ['REPO']}.git"
sh('git config --global user.name bot && git config --global user.email bot@users.noreply.github.com')
# current inbox
subprocess.run(f'git clone -q --depth 1 -b tg-inbox {R} inbox || (mkdir inbox && cd inbox && git init -q -b tg-inbox && echo "[]" > inbox.json)', shell=True)
inbox = json.load(open('inbox/inbox.json')) if os.path.exists('inbox/inbox.json') else []
seen = {(i['chat_id'], i['msg_id']) for i in inbox}
# --- outgoing: send.json = {"batch": "<id>", "items": [{"chat_id", "video_url", "caption"}]} -> sendVideo (playable in chat).
# Results are appended to sent.json on branch tg-inbox; a batch id already there is never sent twice.
sent = json.load(open('inbox/sent.json')) if os.path.exists('inbox/sent.json') else []
done_batches = {x.get('batch') for x in sent}
if os.path.exists('send.json'):
    job = json.load(open('send.json'))
    if job.get('batch') and job['batch'] not in done_batches:
        res = []
        for it in job.get('items', []):
            try:
                if not it.get('video_url'):  # text-only message (used when the Zapier MCP daily cap is hit)
                    out = subprocess.run(['curl', '-s', '--form-string', 'chat_id=' + str(it['chat_id']), '--form-string', 'text=' + it.get('text', it.get('caption', ''))[:4000],
                                          f'https://api.telegram.org/bot{B}/sendMessage'], capture_output=True, text=True, timeout=60).stdout
                    r = json.loads(out)
                    res.append({'chat_id': it['chat_id'], 'text': True, 'ok': bool(r.get('ok')), 'message_id': r.get('result', {}).get('message_id'), 'error': None if r.get('ok') else out[:200]})
                    time.sleep(1); continue
                fn = 'out_' + it['video_url'].rsplit('/', 1)[-1]
                if not os.path.exists(fn): urllib.request.urlretrieve(it['video_url'], fn)
                out = subprocess.run(['curl', '-s', '-F', 'video=@' + fn, '--form-string', 'chat_id=' + str(it['chat_id']),
                                      '--form-string', 'caption=' + it.get('caption', '')[:1024], '--form-string', 'supports_streaming=true',
                                      f'https://api.telegram.org/bot{B}/sendVideo'], capture_output=True, text=True, timeout=300).stdout
                r = json.loads(out)
                if r.get('ok'): res.append({'chat_id': it['chat_id'], 'video_url': it['video_url'], 'ok': True, 'message_id': r['result']['message_id']})
                else: res.append({'chat_id': it['chat_id'], 'video_url': it['video_url'], 'ok': False, 'error': out[:200]})
            except Exception as e:
                res.append({'chat_id': it['chat_id'], 'video_url': it['video_url'], 'ok': False, 'error': str(e)[:200]})
            time.sleep(1)
        sent.append({'batch': job['batch'], 'time': int(time.time()), 'results': res})
        json.dump(sent, open('inbox/sent.json', 'w'), ensure_ascii=False, indent=1)
        sh(f'cd inbox && git add sent.json && git commit -q -m "sent {job["batch"]}" && git push -q {R} HEAD:tg-inbox')
        print('sent batch', job['batch'], sum(1 for x in res if x['ok']), '/', len(res))
ups = api('getUpdates', allowed_updates=json.dumps(['message']), limit=100).get('result', [])
new = []
for u in ups:
    m = u.get('message') or {}
    chat = str(m.get('chat', {}).get('id', '')); cap = (m.get('caption') or '').strip()
    if chat not in OWN or not cap.lower().startswith('post'): continue
    if (chat, m['message_id']) in seen: continue
    if 'photo' in m: f, kind, ext = m['photo'][-1], 'photo', 'jpg'
    elif 'video' in m: f, kind, ext = m['video'], 'video', 'mp4'
    elif 'document' in m and (m['document'].get('mime_type', '').startswith(('image/', 'video/'))):
        f = m['document']; kind = 'video' if f['mime_type'].startswith('video/') else 'photo'; ext = 'mp4' if kind == 'video' else 'jpg'
    else: continue
    if f.get('file_size', 0) > 20_000_000:
        new.append({'chat_id': chat, 'msg_id': m['message_id'], 'kind': kind, 'caption': cap, 'error': 'file > 20 MB (Telegram bot limit)', 'status': 'error'}); continue
    path = api('getFile', file_id=f['file_id'])['result']['file_path']
    name = f'tg_{chat}_{m["message_id"]}.{ext}'
    urllib.request.urlretrieve(f'https://api.telegram.org/file/bot{B}/{path}', name)
    new.append({'chat_id': chat, 'msg_id': m['message_id'], 'kind': kind, 'caption': cap, 'file': name, 'date': m.get('date'), 'status': 'new',
                'url': f"https://raw.githubusercontent.com/{os.environ['REPO']}/post-media/{name}"})
print('new items:', len(new))
if not new: sys.exit(0)
files = [n['file'] for n in new if n.get('file')]
if files:
    sh(f'git clone -q --depth 1 -b post-media {R} pm')
    for fn in files: sh(f'cp {fn} pm/')
    sh('cd pm && git add -A && git commit -q -m "tg inbox media" && git push -q origin post-media')
inbox += new
json.dump(inbox, open('inbox/inbox.json', 'w'), ensure_ascii=False, indent=1)
sh(f'cd inbox && git add inbox.json && git commit -q -m "inbox +{len(new)}" && git push -q {R} HEAD:tg-inbox')
