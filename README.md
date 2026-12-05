# SSC Field Gyan daily video bot

Roz subah 8:00 IST (GitHub Actions) ek video banta hai aur Telegram par Document ke roop me aata hai, saath me Instagram/Facebook/YouTube caption + hashtags. Video apne aap kahin post nahi hota.

## Files
- `.github/workflows/daily.yml` : schedule + manual "Run workflow"
- `generate.py` : topic -> Gemini TTS (1 request) -> Pillow frames -> ffmpeg -> Telegram
- `topics.json` : topics. `approved: true` hone par hi roz wala run use karega. Manual test me draft bhi chalta hai.
- `requirements.txt`

## Secrets (Settings -> Secrets and variables -> Actions)
TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID (comma-separated for multiple chats), GEMINI_API_KEY

## Test
Actions -> "Daily SSC video" -> Run workflow.

## Limits
Gemini free tier TTS (gemini-3.8-flash-tts): 3 request/min, 10 request/din. Ek video = 1 request.
