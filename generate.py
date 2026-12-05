"""SSC Field Gyan daily video: topic -> Gemini TTS -> Pillow frames -> ffmpeg -> Telegram.

Keys sirf environment se aate hain (GitHub secrets). Kabhi print/log nahi hote.
"""
import base64
import io
import json
import math
import os
import random
import re
import subprocess
import sys
import time
import wave
from pathlib import Path

import numpy as np
import requests
from PIL import Image, ImageDraw, ImageFont

_PREVIEW = os.environ.get("PREVIEW") == "1"
W, H, FPS = (540, 960, 15) if _PREVIEW else (1080, 1920, 30)
SR = 24000
OUT = Path("out")
OUT.mkdir(exist_ok=True)

TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "")
CHATS = [c.strip() for c in os.environ.get("TELEGRAM_CHAT_ID", "").split(",") if c.strip()]
GKEY = os.environ.get("GEMINI_API_KEY", "")
ALLOW_DRAFT = os.environ.get("ALLOW_DRAFT", "0") == "1"
MARK_USED = os.environ.get("MARK_USED", "0") == "1"
FAKE_TTS = os.environ.get("FAKE_TTS", "0") == "1"  # sirf local test
SKIP_TG = os.environ.get("SKIP_TELEGRAM", "0") == "1"  # sirf local test
TTS_MODELS = ["gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts"]
VOICE = "Fenrir"
STYLE = "energetic, excited young Indian male narrator, fast-paced, clear Hindi"
LOW_TOPIC_WARN = 2

FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/noto/NotoSansDevanagari-Bold.ttf",
    "/usr/share/fonts/truetype/noto/NotoSerifDevanagari-Bold.ttf",
]


LATIN_CANDIDATES = [
    "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
]


def latin_font(size):
    for p in LATIN_CANDIDATES:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return font(size)


def has_deva(text):
    return any("\u0900" <= c <= "\u097f" for c in text)


def font(size):
    for p in FONT_CANDIDATES:
        if os.path.exists(p):
            return ImageFont.truetype(p, size, layout_engine=ImageFont.Layout.RAQM)
    raise RuntimeError("Devanagari font nahi mila (fonts-noto-core install karo)")


def scrub(s):
    for secret in (TOKEN, GKEY):
        if secret:
            s = s.replace(secret, "***")
    return s


# ---------------------------------------------------------------- Telegram
def tg_message(text):
    if SKIP_TG or not TOKEN or not CHATS:
        print("[telegram skipped]", scrub(text)[:200])
        return
    for chat in CHATS:
        for i in range(0, len(text), 3800):
            r = requests.post(
                f"https://api.telegram.org/bot{TOKEN}/sendMessage",
                data={"chat_id": chat, "text": text[i:i + 3800]}, timeout=60)
            if not r.ok:
                print("telegram message failed", r.status_code)


def tg_document(path, caption):
    if SKIP_TG or not TOKEN or not CHATS:
        print("[telegram skipped] document", path)
        return
    blob = open(path, "rb").read()
    for chat in CHATS:
        r = requests.post(
            f"https://api.telegram.org/bot{TOKEN}/sendDocument",
            data={"chat_id": chat, "caption": caption[:1000]},
            files={"document": (os.path.basename(path), blob, "video/mp4")}, timeout=600)
        if not r.ok:
            raise RuntimeError(f"Telegram sendDocument fail {r.status_code}: {scrub(r.text)[:200]}")


# ---------------------------------------------------------------- topics
def pick_topic():
    topics = json.load(open("topics.json", encoding="utf-8"))
    ok = lambda t: (not t.get("used")) and (t.get("approved") or ALLOW_DRAFT)
    avail = [t for t in topics if ok(t)]
    return topics, (avail[0] if avail else None), len(avail)


# ---------------------------------------------------------------- TTS
def read_wav_bytes(b):
    if b[:4] == b"RIFF":
        with wave.open(io.BytesIO(b)) as w:
            assert w.getnchannels() == 1 and w.getsampwidth() == 2
            rate = w.getframerate()
            x = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").astype(np.float32) / 32768
    else:
        rate = SR
        x = np.frombuffer(b, dtype="<i2").astype(np.float32) / 32768
    if rate != SR:
        n = int(len(x) * SR / rate)
        x = np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x).astype(np.float32)
    return x


def fake_voice(text):
    dur = max(1.5, 0.075 * len(text.replace(" ", "")))
    t = np.arange(int(dur * SR)) / SR
    env = (0.5 + 0.5 * np.sin(2 * np.pi * 3.2 * t)) ** 0.7
    return (0.3 * env * np.sin(2 * np.pi * 140 * t)).astype(np.float32)


def tts(text, idx):
    if FAKE_TTS:
        return fake_voice(text)
    from google import genai
    client = genai.Client(api_key=GKEY, http_options={"api_version": "v1beta"})
    last = None
    for attempt in range(7):
        model = TTS_MODELS[0] if attempt < 4 else TTS_MODELS[1]
        try:
            it = client.interactions.create(
                model=model,
                input=[{"type": "user_input", "content": [{
                    "type": "text", "text": text,
                    "annotations": [{"type": "speech_metadata", "style": STYLE}]}]}],
                response_format={"type": "audio"},
                generation_config={"speech_config": [{"voice": VOICE}]},
            )
            x = read_wav_bytes(base64.b64decode(it.output_audio.data))
            if len(x) < SR * 0.8:
                raise RuntimeError("audio bahut chhota")
            return x
        except Exception as e:  # noqa
            last = scrub(f"{type(e).__name__}: {e}")
            print(f"TTS scene {idx} attempt {attempt + 1} fail: {last[:200]}")
            time.sleep(min(70, 8 * (attempt + 1)))
    raise RuntimeError("Gemini TTS fail: " + last[:300])


def trim(x):
    a = np.abs(x)
    thr = max(0.02, a.max() * 0.04)
    idx = np.where(a > thr)[0]
    if len(idx) == 0:
        return x, 0, len(x)
    s = max(0, idx[0] - int(0.05 * SR))
    e = min(len(x), idx[-1] + int(0.12 * SR))
    return x[s:e], s, e


# ---------------------------------------------------------------- sfx / music
def whoosh(dur=0.45):
    n = int(dur * SR)
    noise = np.random.RandomState(1).randn(n).astype(np.float32)
    env = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    k = 40
    lp = np.convolve(noise, np.ones(k) / k, mode="same")
    return (lp * env * 2.0).astype(np.float32) * 0.5


def pop(dur=0.14):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = 700 + 500 * np.exp(-t * 30)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 28) * 0.6).astype(np.float32)


def music(total):
    n = int(total * SR)
    t = np.arange(n) / SR
    chords = [(220, 277.2, 329.6), (174.6, 220, 261.6), (196, 246.9, 293.7), (164.8, 207.7, 246.9)]
    out = np.zeros(n, dtype=np.float32)
    seg = 4.0
    for i in range(int(total / seg) + 1):
        a, b = int(i * seg * SR), min(n, int((i + 1) * seg * SR))
        if a >= n:
            break
        tt = t[a:b]
        c = chords[i % 4]
        s = sum(np.sin(2 * np.pi * f * tt) for f in c) / 3
        out[a:b] = s * (0.6 + 0.4 * np.sin(2 * np.pi * 2.0 * tt))
    kick = (np.exp(-np.arange(2400) / 500.0) * np.sin(2 * np.pi * 60 * np.arange(2400) / SR)).astype(np.float32)
    for bt in np.arange(0, total - 0.2, 0.5):
        put(out, kick * 1.2, float(bt))
    fade = np.minimum(1, np.minimum(t / 1.0, (total - t) / 1.5))
    return (out * fade * 0.05).astype(np.float32)


def _put_placeholder():
    pass


def put(buf, x, at):
    a = int(at * SR)
    b = min(len(buf), a + len(x))
    if a < len(buf):
        buf[a:b] += x[:b - a]


# ---------------------------------------------------------------- drawing
PALETTES = [
    ((26, 38, 82), (60, 90, 170), (255, 196, 61)),
    ((20, 60, 70), (40, 140, 140), (255, 140, 66)),
    ((60, 30, 80), (130, 70, 170), (90, 220, 190)),
    ((30, 50, 40), (70, 120, 80), (250, 205, 80)),
]
UNIFORMS = {"olive": ((84, 98, 52), (60, 70, 38)), "navy": ((36, 52, 100), (24, 36, 70))}


def iso_bg(pal, seed, scale=1.35):
    rnd = random.Random(seed)
    bw, bh = int(W * scale), int(H * scale)
    top, mid, acc = pal
    img = Image.new("RGB", (bw, bh))
    d = ImageDraw.Draw(img)
    for y in range(bh):
        k = y / bh
        d.line([(0, y), (bw, y)], fill=tuple(int(top[i] * (1 - k) + mid[i] * k) for i in range(3)))
    tw, th = 140, 70
    ox, oy = bw // 2, int(bh * 0.46)
    for gy in range(-12, 12):
        for gx in range(-12, 12):
            cx = ox + (gx - gy) * tw // 2
            cy = oy + (gx + gy) * th // 2
            shade = 18 if (gx + gy) % 2 else 0
            col = tuple(min(255, mid[i] // 2 + 40 + shade) for i in range(3))
            d.polygon([(cx, cy - th // 2), (cx + tw // 2, cy), (cx, cy + th // 2), (cx - tw // 2, cy)],
                      fill=col, outline=tuple(max(0, c - 25) for c in col))
    for _ in range(14):
        gx, gy = rnd.randint(-8, 8), rnd.randint(-8, 8)
        if abs(gx) < 2 and abs(gy) < 2:
            continue
        cx = ox + (gx - gy) * tw // 2
        cy = oy + (gx + gy) * th // 2
        hh = rnd.randint(60, 220)
        base = tuple(min(255, int(c * rnd.uniform(0.8, 1.3)) + 30) for c in (acc if rnd.random() < 0.3 else mid))
        l = tuple(int(c * 0.78) for c in base)
        r = tuple(int(c * 0.6) for c in base)
        d.polygon([(cx, cy - th // 2 - hh), (cx + tw // 2, cy - hh), (cx, cy + th // 2 - hh), (cx - tw // 2, cy - hh)], fill=base)
        d.polygon([(cx - tw // 2, cy - hh), (cx, cy + th // 2 - hh), (cx, cy + th // 2), (cx - tw // 2, cy)], fill=l)
        d.polygon([(cx + tw // 2, cy - hh), (cx, cy + th // 2 - hh), (cx, cy + th // 2), (cx + tw // 2, cy)], fill=r)
    return img


def ease_back(x):
    x = max(0.0, min(1.0, x))
    c1 = 1.70158
    c3 = c1 + 1
    return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2


def draw_character(d, cx, cy, s, t, amp, uniform, wave_arm=False):
    body, dark = UNIFORMS[uniform]
    skin = (232, 178, 132)
    bob = math.sin(t * 5) * 8 * s
    cy = cy + bob
    # shadow
    d.ellipse([cx - 150 * s, cy + 330 * s, cx + 150 * s, cy + 380 * s], fill=(0, 0, 0, 70))
    # legs
    d.rounded_rectangle([cx - 85 * s, cy + 150 * s, cx - 10 * s, cy + 340 * s], 20 * s, fill=dark)
    d.rounded_rectangle([cx + 10 * s, cy + 150 * s, cx + 85 * s, cy + 340 * s], 20 * s, fill=dark)
    d.rounded_rectangle([cx - 100 * s, cy + 320 * s, cx - 5 * s, cy + 355 * s], 14 * s, fill=(25, 25, 25))
    d.rounded_rectangle([cx + 5 * s, cy + 320 * s, cx + 100 * s, cy + 355 * s], 14 * s, fill=(25, 25, 25))
    # torso
    d.rounded_rectangle([cx - 120 * s, cy - 70 * s, cx + 120 * s, cy + 170 * s], 40 * s, fill=body)
    d.rectangle([cx - 120 * s, cy + 110 * s, cx + 120 * s, cy + 135 * s], fill=(40, 30, 20))
    d.rectangle([cx - 20 * s, cy + 108 * s, cx + 20 * s, cy + 137 * s], fill=(230, 190, 60))
    # generic badge (original, no real emblem)
    d.ellipse([cx + 40 * s, cy - 30 * s, cx + 90 * s, cy + 20 * s], fill=(240, 200, 70))
    d.ellipse([cx + 52 * s, cy - 18 * s, cx + 78 * s, cy + 8 * s], fill=dark)
    # arms
    sw = math.sin(t * 6) * 12 * s
    d.rounded_rectangle([cx - 165 * s, cy - 50 * s, cx - 115 * s, cy + 110 * s + sw], 24 * s, fill=body)
    d.ellipse([cx - 170 * s, cy + 90 * s + sw, cx - 108 * s, cy + 150 * s + sw], fill=skin)
    if wave_arm:
        ang = math.sin(t * 9) * 25 * s
        d.rounded_rectangle([cx + 115 * s, cy - 180 * s + ang, cx + 165 * s, cy - 40 * s], 24 * s, fill=body)
        d.ellipse([cx + 108 * s, cy - 235 * s + ang, cx + 172 * s, cy - 170 * s + ang], fill=skin)
    else:
        d.rounded_rectangle([cx + 115 * s, cy - 50 * s, cx + 165 * s, cy + 110 * s - sw], 24 * s, fill=body)
        d.ellipse([cx + 108 * s, cy + 90 * s - sw, cx + 172 * s, cy + 150 * s - sw], fill=skin)
    # neck + head
    d.rectangle([cx - 30 * s, cy - 110 * s, cx + 30 * s, cy - 60 * s], fill=skin)
    hy = cy - 200 * s
    d.ellipse([cx - 95 * s, hy - 100 * s, cx + 95 * s, hy + 105 * s], fill=skin)
    d.ellipse([cx - 108 * s, hy - 10 * s, cx - 85 * s, hy + 40 * s], fill=skin)
    d.ellipse([cx + 85 * s, hy - 10 * s, cx + 108 * s, hy + 40 * s], fill=skin)
    # cap
    d.pieslice([cx - 105 * s, hy - 130 * s, cx + 105 * s, hy + 60 * s], 180, 360, fill=body)
    d.rounded_rectangle([cx - 115 * s, hy - 38 * s, cx + 115 * s, hy - 12 * s], 10 * s, fill=dark)
    d.ellipse([cx - 22 * s, hy - 95 * s, cx + 22 * s, hy - 52 * s], fill=(240, 200, 70))
    # eyes (blink)
    blink = (t % 3.0) < 0.12
    eh = 3 * s if blink else 20 * s
    for ex in (-38, 38):
        d.ellipse([cx + ex * s - 14 * s, hy + 15 * s - eh / 2, cx + ex * s + 14 * s, hy + 15 * s + eh / 2], fill=(25, 25, 30))
    d.line([cx - 60 * s, hy - 8 * s, cx - 20 * s, hy - 14 * s], fill=(50, 30, 20), width=int(8 * s))
    d.line([cx + 20 * s, hy - 14 * s, cx + 60 * s, hy - 8 * s], fill=(50, 30, 20), width=int(8 * s))
    # moustache + mouth
    mh = 6 + 38 * min(1.0, amp * 3.0)
    d.ellipse([cx - 32 * s, hy + 55 * s, cx + 32 * s, hy + 55 * s + mh * s], fill=(120, 40, 40))
    d.pieslice([cx - 55 * s, hy + 35 * s, cx + 55 * s, hy + 62 * s], 0, 180, fill=(45, 30, 25))


def fit_font(text, maxw, start=120, minsize=48):
    size = start
    while size > minsize:
        f = font(size) if has_deva(text) else latin_font(size)
        if f.getlength(text) <= maxw:
            return f
        size -= 4
    return font(minsize) if has_deva(text) else latin_font(minsize)


def draw_label(img, text, t_since):
    if not text:
        return
    p = ease_back(t_since / 0.45)
    if p <= 0:
        return
    f = fit_font(text, 860)
    tw = f.getlength(text)
    bw, bh = int(tw + 90), 190
    layer = Image.new("RGBA", (bw + 20, bh + 20), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.rounded_rectangle([10 + 8, 10 + 10, bw + 10 + 8, bh + 10 + 10], 44, fill=(0, 0, 0, 110))
    d.rounded_rectangle([10, 10, bw + 10, bh + 10], 44, fill=(255, 196, 61, 255), outline=(30, 30, 40, 255), width=8)
    d.text((10 + bw / 2, 10 + bh / 2), text, font=f, fill=(25, 25, 40, 255), anchor="mm")
    sc = max(0.05, p)
    layer = layer.resize((max(1, int(layer.width * sc)), max(1, int(layer.height * sc))), Image.BILINEAR)
    img.alpha_composite(layer, (540 - layer.width // 2, 330 - layer.height // 2))


def draw_watermark(d):
    f = latin_font(54)
    d.text((540, 110), "SSC FIELD GYAN", font=f, fill=(255, 255, 255, 235), anchor="mm",
           stroke_width=5, stroke_fill=(0, 0, 0, 200))


def chunk_words(words, n=4):
    chunks, cur = [], []
    for i, w in enumerate(words):
        cur.append(i)
        if len(cur) >= n or w["word"][-1] in "।?!,":
            chunks.append(cur)
            cur = []
    if cur:
        chunks.append(cur)
    return chunks


def draw_caption(frame, words, chunks, t):
    # current word = last word whose start <= t
    cur = -1
    for i, w in enumerate(words):
        if w["start"] <= t:
            cur = i
    if cur < 0 or t > words[-1]["end"] + 0.4:
        return
    chunk = next(c for c in chunks if cur in c)
    cs = words[chunk[0]]["start"]
    a = min(1.0, max(0.0, (t - cs) / 0.16))
    dy = int((1 - a) * 34)
    layer = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    # dark strip behind captions for readability
    d.rectangle([0, 1500, 1080, 1780], fill=(0, 0, 0, int(96 * a)))
    f = font(84)
    gap = f.getlength(" ")
    lines, line, lw = [], [], 0
    for i in chunk:
        wl = f.getlength(words[i]["word"])
        if line and lw + gap + wl > 960:
            lines.append((line, lw))
            line, lw = [], 0
        lw += (gap if line else 0) + wl
        line.append(i)
    lines.append((line, lw))
    y = 1560
    for ln, lw in lines:
        x = 540 - lw / 2
        for i in ln:
            col = (255, 224, 40, int(255 * a)) if i == cur else (255, 255, 255, int(255 * a))
            d.text((x, y), words[i]["word"], font=f, fill=col, anchor="lm",
                   stroke_width=8, stroke_fill=(0, 0, 0, int(255 * a)))
            x += f.getlength(words[i]["word"]) + gap
        y += 120
    frame.alpha_composite(layer, (0, dy))



# ---------------------------------------------------------------- AI scene images
def gen_scene_image(sc, i, topic):
    """Gemini image model se cinematic 9:16 scene frame; fail ho to None (fallback: PIL bg)."""
    if not GKEY:
        return None
    try:
        from google import genai
        from google.genai import types as gt
        client = genai.Client(api_key=GKEY, http_options={"api_version": "v1beta"})
        label = (sc.get("label") or "").upper()
        force_bg = ""
        for key, desc in [("BSF", "Indian Border Security Force soldiers patrolling a desert border fence at sunset, Thar desert dunes"),
                          ("ITBP", "Indo-Tibetan Border Police soldiers on a snowy Himalayan mountain patrol, prayer flags, high peaks"),
                          ("SSB", "Indian Sashastra Seema Bal soldiers patrolling a lush green forest river border post"),
                          ("ASSAM", "Indian Assam Rifles soldiers patrolling misty green northeast India hills with bamboo forest"),
                          ("CRPF", "Indian CRPF commandos training on an obstacle course ground, olive green uniforms"),
                          ("CISF", "Indian CISF security personnel guarding a modern airport terminal, glass facade, reflective floor")]:
            if key in label:
                force_bg = desc
                break
        scene_desc = {
            "hook": "grand parade ground of Indian paramilitary forces, rows of soldiers marching in ceremonial uniform, Indian tricolor flags waving, epic wide low-angle shot, golden hour",
            "twist": "line of Indian paramilitary soldiers of different forces standing side by side, dramatic rim lighting, dark smoky background, cinematic",
            "item": "Indian paramilitary soldiers on duty, cinematic dramatic shot",
            "reveal": "heroic low-angle shot of an Indian CISF security officer in front of a modern airport glass terminal at golden hour, lens flare",
            "outro": "large Indian tricolor flag waving at dawn, silhouettes of saluting soldiers, emotional cinematic wide shot",
        }
        base = scene_desc.get(sc.get("kind", "item"), scene_desc["item"])
        prompt = ("Ultra detailed cinematic 3D render, dramatic volumetric lighting, film still quality, "
                  "vertical 9:16 portrait composition. Scene: " + (force_bg or base) +
                  ". Absolutely no text, no words, no letters, no numbers, no watermark, no logo.")
        last = ""
        # pehle free pollinations image API try karo
        try:
            import urllib.parse
            url = ("https://image.pollinations.ai/prompt/" + urllib.parse.quote(prompt[:700]) +
                   "?width=768&height=1344&nologo=true&seed=" + str(1000 + i))
            for attempt in range(3):
                try:
                    rr = requests.get(url, headers={"User-Agent": "Mozilla/5.0"}, timeout=90)
                    if rr.ok and rr.headers.get("content-type", "").startswith("image") and len(rr.content) > 20000:
                        img = Image.open(io.BytesIO(rr.content)).convert("RGB")
                        tr = W / H
                        w0, h0 = img.size
                        if w0 / h0 > tr:
                            nw = int(h0 * tr); x0 = (w0 - nw) // 2
                            img = img.crop((x0, 0, x0 + nw, h0))
                        else:
                            nh = int(w0 / tr); y0 = (h0 - nh) // 2
                            img = img.crop((0, y0, w0, y0 + nh))
                        img = img.resize((W, H), Image.LANCZOS)
                        img.save(OUT / f"scene_{i}.png")
                        return img
                    print(f"img scene {i} pollinations attempt {attempt + 1}: {rr.status_code}")
                except Exception as e:  # noqa
                    print(f"img scene {i} pollinations attempt {attempt + 1} err: {type(e).__name__}")
                time.sleep(12)
        except Exception as e:  # noqa
            print("pollinations init fail:", scrub(str(e))[:120])
        for model in ["gemini-2.0-flash-exp-image-generation", "gemini-2.5-flash-image"]:
            try:
                cfg = None
                try:
                    cfg = gt.GenerateContentConfig(response_modalities=["IMAGE"],
                                                   image_config=gt.ImageConfig(aspect_ratio="9:16"))
                except Exception:
                    cfg = gt.GenerateContentConfig(response_modalities=["IMAGE"])
                r = client.models.generate_content(model=model, contents=[prompt], config=cfg)
                for part in r.candidates[0].content.parts:
                    data = getattr(getattr(part, "inline_data", None), "data", None)
                    if data:
                        img = Image.open(io.BytesIO(data)).convert("RGB")
                        tr = W / H
                        w0, h0 = img.size
                        if w0 / h0 > tr:
                            nw = int(h0 * tr); x0 = (w0 - nw) // 2
                            img = img.crop((x0, 0, x0 + nw, h0))
                        else:
                            nh = int(w0 / tr); y0 = (h0 - nh) // 2
                            img = img.crop((0, y0, w0, y0 + nh))
                        img = img.resize((W, H), Image.LANCZOS)
                        img.save(OUT / f"scene_{i}.png")
                        return img
            except Exception as e:  # noqa
                last = scrub(f"{type(e).__name__}: {e}")
                print(f"img scene {i} {model} fail: {last[:160]}")
                time.sleep(5)
        return None
    except Exception as e:  # noqa
        print("img gen init fail:", scrub(str(e))[:160])
        return None


def vignette_layer():
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    cx, cy = W / 2, H / 2
    dist = np.sqrt(((x - cx) / (W / 2)) ** 2 + ((y - cy) / (H / 2)) ** 2)
    a = np.clip((dist - 0.75) / 0.55, 0, 1) * 110
    return Image.fromarray(a.astype(np.uint8), "L")


# ---------------------------------------------------------------- build
def split_by_silence(x, scenes):
    """Poori narration ek TTS request me; scene boundary awaaz ki khamoshi se dhoondho."""
    n = len(scenes)
    weights = [len(sc["text"].replace(" ", "")) + 8 * sc["text"].count("।") for sc in scenes]
    tot = float(sum(weights))
    win = int(0.02 * SR)
    m = len(x) // win
    env = np.array([np.abs(x[i * win:(i + 1) * win]).mean() for i in range(m)])
    thr = max(0.01, env.max() * 0.06)
    quiet = env < thr
    gaps, i = [], 0
    while i < m:
        if quiet[i]:
            j = i
            while j < m and quiet[j]:
                j += 1
            if (j - i) * 0.02 >= 0.18:
                gaps.append(((i + j) / 2 * win, (j - i) * 0.02))
            i = j
        else:
            i += 1
    bounds, acc, last = [0], 0.0, 0
    for k in range(n - 1):
        acc += weights[k]
        guess = acc / tot * len(x)
        cand = [g for g in gaps if g[0] > last + SR * 1.0 and abs(g[0] - guess) < 2.0 * SR]
        pos = min(cand, key=lambda g: abs(g[0] - guess))[0] if cand else guess
        bounds.append(int(pos))
        last = int(pos)
    bounds.append(len(x))
    parts = [x[bounds[k]:bounds[k + 1]] for k in range(n)]
    return parts


def build(topic):
    scenes = topic["scenes"]
    full_text = " ".join(sc["text"] for sc in scenes)
    x = tts(full_text, 0)  # sirf 1 request (free tier: 10 request/din)
    x, _, _ = trim(x)
    x = (x / (np.abs(x).max() or 1) * 0.9).astype(np.float32)
    voices = []
    for i, v in enumerate(split_by_silence(x, scenes)):
        v, _, _ = trim(v) if len(v) > SR * 0.5 else (v, 0, len(v))
        voices.append(v.astype(np.float32))
        print(f"scene {i}: voice {len(v) / SR:.1f}s")
    lead, tail = 0.35, 0.3
    timeline, t0 = [], 0.0
    for sc, v in zip(scenes, voices):
        dur = lead + len(v) / SR + tail
        words = []
        toks = sc["text"].split()
        wt = [len(w) + 2 + (3 if w[-1] in "।?!,." else 0) for w in toks]
        tot = sum(wt)
        cursor = t0 + lead
        span = len(v) / SR
        for w, k in zip(toks, wt):
            ln = span * k / tot
            words.append({"word": w, "start": cursor, "end": cursor + ln})
            cursor += ln
        timeline.append({"start": t0, "dur": dur, "voice_at": t0 + lead, "words": words})
        t0 += dur
    total = t0 + 1.2  # end me extra khamoshi: awaaz kate nahi
    audio = music(total)
    for sc, tl, v in zip(scenes, timeline, voices):
        put(audio, v, tl["voice_at"])
        put(audio, whoosh() * 0.7, tl["start"] - 0.05 if tl["start"] > 0 else 0)
        if sc.get("label"):
            put(audio, pop() * 0.8, tl["start"] + 0.35)
    audio = np.clip(audio, -0.98, 0.98)
    wav_path = OUT / "audio.wav"
    with wave.open(str(wav_path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((audio * 32767).astype("<i2").tobytes())

    rnd_seed = hash(topic["id"]) % 1000
    bgs, chunks_all = [], []
    for i, sc in enumerate(scenes):
        img = gen_scene_image(sc, i, topic)
        if img is None:
            img = iso_bg(PALETTES[(i + rnd_seed) % len(PALETTES)], 100 + i).convert("RGB").resize((W, H), Image.LANCZOS)
        bgs.append(img)
        chunks_all.append(chunk_words(timeline[i]["words"]))
    vig = vignette_layer()
    # amplitude envelope per scene for mouth
    envs = []
    for v in voices:
        win = SR // FPS
        n = len(v) // win
        envs.append(np.array([np.abs(v[j * win:(j + 1) * win]).mean() for j in range(n)]) if n else np.zeros(1))

    video_tmp = OUT / "video_noaudio.mp4"
    final = OUT / "video.mp4"
    ff = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
         "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "24",
         "-pix_fmt", "yuv420p", str(video_tmp)], stdin=subprocess.PIPE)
    nframes = int(os.environ.get("MAX_FRAMES") or 0) or int(total * FPS)
    si = 0
    for fr in range(nframes):
        t = fr / FPS
        while si + 1 < len(timeline) and t >= timeline[si + 1]["start"]:
            si += 1
        tl = timeline[si]
        ts = t - tl["start"]
        prog = ts / tl["dur"]
        # camera: slow zoom + pan (Ken Burns)
        bg = bgs[si]
        zoom = 1.02 + 0.14 * prog if si % 2 == 0 else 1.16 - 0.14 * prog
        cw, ch = W / zoom, H / zoom
        pan = (prog - 0.5) * 60 * (1 if si % 2 else -1)
        cx0 = bg.width / 2 - cw / 2 + pan
        cy0 = bg.height / 2 - ch / 2
        frame = bg.crop((int(cx0), int(cy0), int(cx0 + cw), int(cy0 + ch))).resize((W, H), Image.BILINEAR).convert("RGBA")
        # crossfade from previous scene
        if si > 0 and ts < 0.4:
            pbg = bgs[si - 1]
            pzoom = 1.16 if (si - 1) % 2 == 0 else 1.02
            pcw, pch = W / pzoom, H / pzoom
            pframe = pbg.crop((int(pbg.width / 2 - pcw / 2), int(pbg.height / 2 - pch / 2),
                               int(pbg.width / 2 + pcw / 2), int(pbg.height / 2 + pch / 2))).resize((W, H), Image.BILINEAR).convert("RGBA")
            frame = Image.blend(pframe, frame, ts / 0.4)
        # vignette (dark edges) + film grain
        dark = Image.new("RGB", (W, H), (0, 0, 0))
        frame = Image.composite(dark, frame.convert("RGB"), vig).convert("RGBA")
        # overlays on a full-res layer so PREVIEW scaling stays correct
        ov = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0))
        d = ImageDraw.Draw(ov, "RGBA")
        sc = scenes[si]
        d.rectangle([0, 0, int(1080 * min(1.0, t / total)), 10], fill=(255, 153, 51, 230))
        draw_label(ov, sc.get("label", ""), ts - 0.3)
        draw_watermark(d)
        draw_caption(ov, tl["words"], chunks_all[si], t)
        frame.alpha_composite(ov.resize((W, H), Image.BILINEAR))
        arr = np.asarray(frame.convert("RGB"), dtype=np.int16)
        noise = np.random.randint(-6, 7, arr.shape[:2], dtype=np.int16)[:, :, None]
        arr = np.clip(arr + noise, 0, 255).astype(np.uint8)
        ff.stdin.write(arr.tobytes())
        if fr % 300 == 0:
            print(f"frame {fr}/{nframes}")
    ff.stdin.close()
    if ff.wait() != 0:
        raise RuntimeError("ffmpeg video render fail")
    for crf in (24, 28, 32):
        src = video_tmp
        cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", str(src), "-i", str(wav_path), "-c:v", "copy",
               "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", str(final)]
        if crf > 24:
            cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", str(src), "-i", str(wav_path), "-c:v", "libx264",
                   "-crf", str(crf), "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k",
                   "-movflags", "+faststart", str(final)]
        subprocess.run(cmd, check=True)
        if final.stat().st_size < 48 * 1024 * 1024:
            break
    return final, total, timeline


def probe(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,duration,width,height,r_frame_rate",
                          "-of", "json", str(path)], capture_output=True, text=True, check=True).stdout
    return json.loads(out)["streams"]


def main():
    topics, topic, n_avail = pick_topic()
    if topic is None:
        tg_message("⚠️ Koi approved unused topic nahi bacha. topics.json me naye topic add karo ya approved true karo.")
        return
    print("topic:", topic["id"])
    final, total, timeline = build(topic)
    st = probe(final)
    v = next(s for s in st if s["codec_type"] == "video")
    a = next(s for s in st if s["codec_type"] == "audio")
    vd, ad = float(v["duration"]), float(a["duration"])
    mb = final.stat().st_size / 1024 / 1024
    warn = []
    if not 60 <= vd <= 90:
        warn.append(f"⚠️ Video {vd:.0f}s ka hai (60-90s chahiye)")
    if abs(vd - ad) > 0.3:
        warn.append(f"⚠️ audio/video length alag: {ad:.1f}s vs {vd:.1f}s")
    if mb >= 50:
        warn.append(f"⚠️ file {mb:.1f} MB")
    if not topic.get("approved"):
        warn.append("📝 Ye script abhi DRAFT hai (approve nahi hui).")
    cap = topic["captions"]
    tags = " ".join(topic["hashtags"])
    tg_document(str(final), f"🎬 {topic['title']}\n{vd:.0f}s | {mb:.1f} MB | {v['width']}x{v['height']}")
    msg = (f"📸 INSTAGRAM\n{cap['instagram']}\n\n{tags}\n\n"
           f"📘 FACEBOOK\n{cap['facebook']}\n\n{tags}\n\n"
           f"▶️ YOUTUBE\n{cap['youtube']}\n\n{tags}")
    tg_message(msg)
    if warn:
        tg_message("\n".join(warn))
    left = n_avail - 1
    if left <= LOW_TOPIC_WARN:
        tg_message(f"⚠️ Sirf {left} approved topic bache hain. Naye topics add karo.")
    for t in topics:
        if t["id"] == topic["id"] and MARK_USED:
            t["used"] = True
    if MARK_USED:
        json.dump(topics, open("topics.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("done", f"{vd:.1f}s {mb:.1f}MB")


if __name__ == "__main__":
    try:
        main()
    except Exception as e:  # noqa
        import traceback
        traceback.print_exc()
        msg = scrub(f"❌ Video system fail: {type(e).__name__}: {e}")[:900]
        print(msg)
        try:
            tg_message(msg)
        except Exception:
            pass
        sys.exit(1)
