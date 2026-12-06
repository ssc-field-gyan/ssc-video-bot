#!/usr/bin/env python3
"""Generate a voice-over file from a request JSON and save it under voice-out/.

Request file (JSON): {"name": "raju_daroga", "provider": "gemini"|"elevenlabs",
  "text": "...", "voice": "Fenrir" or an ElevenLabs voice_id, "model": optional}
Secrets (env): GEMINI_API_KEY, ELEVENLABS_API_KEY (only the one you use).
"""
import base64, json, os, sys, urllib.request, urllib.error, wave

req = json.load(open(sys.argv[1], encoding="utf-8"))
name = "".join(c for c in req["name"] if c.isalnum() or c in "_-") or "voice"
os.makedirs("voice-out", exist_ok=True)


def post(url, payload, headers):
    r = urllib.request.Request(url, data=json.dumps(payload).encode(), headers=headers, method="POST")
    try:
        with urllib.request.urlopen(r, timeout=300) as x:
            return x.read()
    except urllib.error.HTTPError as e:
        raise SystemExit(f"{url.split('?')[0]} -> {e.code}: {e.read().decode()[:300]}")


if req.get("provider", "gemini") == "elevenlabs":
    vid = req.get("voice", "TX3LPaxmHKxFdv7VOQHJ")
    data = post(f"https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_128",
                {"text": req["text"], "model_id": req.get("model", "eleven_multilingual_v2")},
                {"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
    out = f"voice-out/{name}.mp3"
    open(out, "wb").write(data)
else:
    model = req.get("model", "gemini-2.5-flash-preview-tts")
    body = json.loads(post(
        f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={os.environ['GEMINI_API_KEY']}",
        {"contents": [{"parts": [{"text": req["text"]}]}],
         "generationConfig": {"responseModalities": ["AUDIO"],
                              "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": req.get("voice", "Fenrir")}}}}},
        {"Content-Type": "application/json"}))
    pcm = base64.b64decode(body["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
    out = f"voice-out/{name}.wav"
    with wave.open(out, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
print("wrote", out, os.path.getsize(out), "bytes")
