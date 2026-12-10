# Sends every item of queue.json ({file, caption}) as a real Telegram video (not a link) to the owner chats.
import json, os, subprocess, sys
B = os.environ.get('BOT', '')
if not B: print('NO_TOKEN'); sys.exit(1)
BASE = 'https://raw.githubusercontent.com/ssc-field-gyan/ssc-video-bot/post-media/'
bad = 0
for it in json.load(open('queue.json')):
    f = os.path.basename(it['file'])
    subprocess.run(['curl', '-sSfL', '-o', f, BASE + f], check=True)
    fid = None
    for chat in os.environ['OWNERS'].split(','):
        a = ['curl', '-sS', '--max-time', '240', f'https://api.telegram.org/bot{B}/sendVideo', '--form-string', f'chat_id={chat}',
             '--form-string', f"caption={it['caption']}", '--form-string', 'supports_streaming=true', '--form-string', 'width=1080', '--form-string', 'height=1920']
        a += ['--form-string', f'video={fid}'] if fid else ['-F', f'video=@{f};type=video/mp4']
        r = subprocess.run(a, capture_output=True, text=True)
        try: j = json.loads(r.stdout)
        except Exception: j = {'ok': False, 'description': 'no response'}
        if j.get('ok'):
            m = j['result']; fid = (m.get('video') or {}).get('file_id') or fid
            print('SENT', f, chat[-4:], 'msg', m['message_id'], 'video' in m)
        else: bad += 1; print('FAIL', f, chat[-4:], j.get('description'))
sys.exit(1 if bad else 0)
