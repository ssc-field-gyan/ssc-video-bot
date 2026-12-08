import json
from faster_whisper import WhisperModel
m=WhisperModel("large-v3",device="cpu",compute_type="int8")
seg,info=m.transcribe("nsg.mp3",language="hi",word_timestamps=True,condition_on_previous_text=False,vad_filter=True,vad_parameters=dict(min_silence_duration_ms=250),beam_size=5)
out=[]
for s in seg:
    out.append({"start":s.start,"end":s.end,"text":s.text,"words":[{"w":w.word,"s":w.start,"e":w.end} for w in s.words]})
import os
os.makedirs("o",exist_ok=True)
json.dump(out,open("o/nsgw.json","w"),ensure_ascii=False)
