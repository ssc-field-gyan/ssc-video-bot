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
