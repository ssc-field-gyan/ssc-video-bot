#!/usr/bin/env python3
"""Turn story.json + voice.mp3 into data.js and story.js for the 3D factory.

usage: python3 tools/build_story.py factory/stories/<slug>

story.json:
{
  "subtitle": "सच्ची घटना • नूरानांग, अरुणाचल 1962",
  "scenes": [
    {"tpl": "hook_mg", "o": {"kit": "olive"},
     "lines": ["एक मशीनगन", "जो पूरी पोस्ट पर भारी पड़ रही थी", "और तीन जवान"],
     "hud": ["3 जवान • 1 मशीनगन", "red"]},            # hud optional; style red|dark|white
    ...
  ]
}
Every line must be spoken in voice.mp3 in the same order, with a short pause between lines
(write the TTS text with one line per sentence, ending each with '।' or '…').
Timing: ffmpeg silencedetect finds the pauses; segments are merged/split to match the line count.
Check the printed table; if a line is clearly off, pass --times with manual starts.
"""
import json, re, subprocess, sys, os
d = sys.argv[1]; S = json.load(open(os.path.join(d, 'story.json')))
voice = os.path.join(d, 'voice.mp3')
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', voice]))
log = subprocess.run(['ffmpeg', '-i', voice, '-af', 'silencedetect=noise=-33dB:d=0.18', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]
en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
# speech segments = gaps between silences
segs, cur = [], 0.0
for a, b in zip(st, en + [dur] * (len(st) - len(en))):
    if a - cur > 0.08: segs.append([cur, a])
    cur = b
if dur - cur > 0.08: segs.append([cur, dur])
lines = [(i, l) for i, sc in enumerate(S['scenes']) for l in sc['lines']]
N = len(lines)
while len(segs) < N:  # too few pauses: split the longest segment in half
    k = max(range(len(segs)), key=lambda k: segs[k][1] - segs[k][0]); a, b = segs[k]; m = (a + b) / 2; segs[k:k + 1] = [[a, m], [m, b]]
# group the M speech segments into N lines (in order) so each line's length matches its share of characters
M = len(segs); chars = [max(1, len(l.replace(' ', ''))) for _, l in lines]; speech = sum(b - a for a, b in segs)
exp = [speech * c / sum(chars) + 0.4 * lines[i][1].rstrip('।?').count(',') + 0.4 * lines[i][1].rstrip('।?').count('?') for i, c in enumerate(chars)]
INF = 1e18; best = [[INF] * (M + 1) for _ in range(N + 1)]; arg = [[0] * (M + 1) for _ in range(N + 1)]; best[0][0] = 0
for i in range(1, N + 1):
    for j in range(i, M - (N - i) + 1):
        for k in range(i - 1, j):
            if best[i - 1][k] >= INF: continue
            dd = segs[j - 1][1] - segs[k][0]
            gap = (segs[j][0] - segs[j - 1][1]) if j < M else 1.0
            c = best[i - 1][k] + 2.5 * __import__('math').log(max(dd, 0.1) / max(exp[i - 1], 0.4)) ** 2 - 2.0 * min(gap, 0.9)
            if c < best[i][j]: best[i][j] = c; arg[i][j] = k
j = M; groups = []
for i in range(N, 0, -1):
    k = arg[i][j]; groups.append([segs[k][0], segs[j - 1][1]]); j = k
segs = groups[::-1]
CAP = [[round(a, 2), round(b, 2), l] for (a, b), (_, l) in zip(segs, lines)]
# scene boundaries: a scene starts a little before its first line
first = {}
for (a, b), (si, _) in zip(segs, lines): first.setdefault(si, a)
B = [0.0] + [round(max(0.0, first[i] - 0.25), 2) for i in range(1, len(S['scenes']))] + [round(dur, 2)]
STY = {'red': ['#b71c1c', '#ffffff', '#ffd54f'], 'dark': ['#14141c', '#ffd54f', '#ffd54f'], 'white': ['#ffffff', '#b71c1c', '#b71c1c']}
HUD = []
for i, sc in enumerate(S['scenes']):
    if sc.get('hud'):
        txt, sty = sc['hud'][0], (sc['hud'][1] if len(sc['hud']) > 1 else 'dark')
        HUD.append([round(B[i] + 0.2, 2), round(B[i + 1] - 0.2, 2), txt] + STY[sty] + [430])
js = f"const B={json.dumps(B)};const TOTAL={round(dur, 2)};const SUBTITLE={json.dumps(S['subtitle'], ensure_ascii=False)};const CAP={json.dumps(CAP, ensure_ascii=False)};const HUD={json.dumps(HUD, ensure_ascii=False)};"
open(os.path.join(d, 'data.js'), 'w').write(js)
extra = S.get('extra_js', '')
open(os.path.join(d, 'story.js'), 'w').write(extra + '\nconst STORY=' + json.dumps([{'tpl': s['tpl'], 'o': s.get('o', {})} for s in S['scenes']], ensure_ascii=False, indent=1) + ';\n')
for c in CAP: print(f"{c[0]:6.2f}-{c[1]:6.2f}  {c[2]}")
print('scenes', B)
