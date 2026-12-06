#!/usr/bin/env python3
"""Transcribe an audio/video file (Hindi by default) with faster-whisper.
Usage: transcribe.py <file> [language] [model: small|medium|large-v3]. Writes check-out/<name>.json and .txt
(text, segments and word timestamps) so Claude can read what is actually said."""
import json, os, sys
from faster_whisper import WhisperModel

src = sys.argv[1]
lang = sys.argv[2] if len(sys.argv) > 2 else "hi"
model_name = sys.argv[3] if len(sys.argv) > 3 else "large-v3"
name = os.path.splitext(os.path.basename(src))[0]
os.makedirs("check-out", exist_ok=True)
model = WhisperModel(model_name, device="cpu", compute_type="int8")
segs, info = model.transcribe(src, language=lang, word_timestamps=True, beam_size=5)
out = {"language": info.language, "duration": round(info.duration, 2), "segments": []}
for s in segs:
    out["segments"].append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip(),
                            "words": [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)} for w in (s.words or [])]})
json.dump(out, open(f"check-out/{name}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
open(f"check-out/{name}.txt", "w", encoding="utf-8").write(
    "\n".join(f"[{s['start']:6.2f}-{s['end']:6.2f}] {s['text']}" for s in out["segments"]))
print(open(f"check-out/{name}.txt", encoding="utf-8").read())
