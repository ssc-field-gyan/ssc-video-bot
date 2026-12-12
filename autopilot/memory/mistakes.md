# GALTI REGISTER — read this FIRST in every run, before writing any script or scene.
# Every complaint from the owner (Telegram "Change n: ..." / "Style: ..." or the Claude chat) becomes one rule here,
# with date, what went wrong, and the rule that prevents it. Before sending any video, go through EVERY rule below
# and check the stills/frames against it. Never delete a rule; if it is replaced, mark it "(replaced by #x)".

| # | date | galti (owner ne kya bola) | rule (aage se kya karna hai) |
|---|---|---|---|
| 1 | 2026-12 | Soldiers robot jaise lag rahe the | Use the `soldier()` model with breathing/sway/walk; never stiff box people for soldiers. |
| 2 | 2026-12 | Soldier pahad me ghus gaya, camera galat | Check every scene's still: no body inside terrain, camera never inside objects. |
| 3 | 2026-12 | Crawl karta soldier ulta (upside down) dikha | Crawl pose = RY(PI) then RX(PI/2); check in still. |
| 4 | 2026-12 | Gemini/Flow AI clips par views nahi | Never use AI video clips; only our 3D factory. |
| 5 | 2026-12 | HeyGen 2D me "mazza nahi aa raha" | No flat 2D explainers. |
| 6 | 2026-12-09 | Jaswant video "flat aur galat" laga | Every scene must SHOW what its line SAYS; use camera movement + action (fire, smoke, tracers); vignette/grade on. |
| 7 | 2026-12-09 | (internal) Name signs screen ke bahar kat gaye | All signs inside 9:16 frame; stack vertically if 3+ signs. |
| 8 | 2026-12-09 | (internal) 193 MB video, GitHub 100 MB limit | make_video.sh caps bitrate (crf 23, maxrate 6M); check size < 90 MB before hosting. |
| 9 | 2026-12-09 | (internal) purani awaaz aa gayi (stale voice-out ref) | After fetch_voice, compare duration with previous video; if identical, refetch. |
| 10 | 2026-12-09 | "Font dono me bohot bara hai video me" (Jaswant + 1971) | Text sizes reduced: header 38px, HUD label 38px (64px box), captions 36px, 3D signs ×0.72 (SIGN_SCALE). Never go bigger than these; keep signs short (≤ 3 words per line). |
| 11 | 2026-12-09 | (internal) HUD label upar ke naam-board se takra raha tha | A scene that shows its own name/label signs gets NO top HUD label (omit `hud` in story.json). |
| 12 | 2026-12-09 | Screenshot: Kamlesh Kumari (mahila constable) aadmi jaisi dikhi; naam-board par label chadha | Women characters: `female: true` (long hair + bun), never a male figure; check gender of every named person in stills. |
| 13 | 2026-12-09 | (internal) Registan ki kahani (Longewala) me medal scene ke peeche baraf ke pahad | Medal scenes take `ground: desert/plains/snow` matching the story's terrain. Background must match the place. |
| 14 | 2026-12-09 | Telegram (Jaswant video): "Machine gun animation wrong" | Gun never floats: when seized it is carried between two soldiers at waist height (no tripod), when carried alone it rests on the shoulder (no tripod legs). Enemies wear blue-grey (foe palette) so they never look like our olive soldiers. Check every weapon-handling still. |
| 15 | 2026-12-09 | Telegram (MARCOS): "Animation wrong font bara hai" | Divers are real scuba divers (black wetsuit, tank, mask, fins) — never soldiers lying flat. All 3D boards SIGN_SCALE 0.6 (smaller), ≤ 3 words per line. CTA flag kept away from the top label. |
| 16 | 2026-12-09 | Telegram (Batra + Jaswant): "Bullet animation wrong" / "goli ka animation galat" | Tracers now point along the real 3D flight path (yaw + pitch), short and thin with a bright tip; muzzle flash is a small star burst, not a big yellow ball. Check one firing still from the side and one from behind. |
| 17 | 2026-12-10 | "Telegram pe full quality nahi aaya" | Telegram gets the HD posting file link (≤ 20 MB, 1080x1920), never only the 720p preview. |

#18 (2026-12-10) Worker asked owner for "OK" and did NOT post Rezang La at 08:07, though owner had said post on our own time. Owner: "sb finall post kwa do bina ok ke v". Rule: never wait for or ask for OK; post every scheduled video at its slot automatically (only Change/Skip hold). Fixed in AGENTS.md and both scheduled-task prompts.

#19 (2026-12-10) Instagram container ids (17-18 digits) came back as JSON numbers via Zapier's output filter and lost precision (wrong ids → "object does not exist"). Always pass output_hint "the full unmodified response body as-is (id must stay an exact string)" so ids stay strings.

#20 (2026-12-10, internal) make_video.sh runs 3 renders at once and all wrote the same _page.html, so a part sometimes crashed ("init is not defined"). Fixed: page file now has the process id in its name. If a part is still missing, just re-run make_video.sh.

#21 (2026-12-09 Telegram msg 54, Parliament video) "Car me wheel ka animation galt": wheels were flat discs lying on their side. Fixed: `wheel()` in templates.js stands upright and rolls with distance; use it for every vehicle. Vehicles must also stay inside the frame.

#22 (2026-12-11 Telegram msgs 137/138) "Hd quality ke sath normal video v bhej de" / "Dekhe ke liye baar link se download Krna parta hai": only links were sent, owner had to download each time. Rule: every finished video goes to both owner chats as a PLAYABLE Telegram video (HD file, <= 50 MB) via `tools/tg_send_video.sh items.json` (GitHub Action tg-inbox-run uploads the file with the bot token), with the HD link in the caption/next message. The Zapier telegram_send_video code action is broken (404, no token) and Telegram cannot fetch raw.githubusercontent URLs itself — do not use either.

#23 (2026-12-11, internal check) Hoshiar Singh: line "दुश्मन ने टैंकों के साथ पलटवार किया" showed OLIVE (Indian-looking) tanks and our soldiers running — visual said the opposite of the line. Fixed: `tank_advance` takes `foe: true` (blue-grey tanks + foe infantry) and `label`. Rule: whenever a line names the ENEMY doing something (attack, tanks, counter-attack), the scene must use foe colours; check every tank/vehicle still for whose side it is.

#24 (2026-12-11 12:10, internal) The direct `youtube_upload_video` tool has NO connection_id field: a second call meant for 2.0 went to MAIN again (duplicate fKzxM1H6E30, deleted). Rule: for channels other than main ALWAYS use `execute_zapier_write_action` {selected_api: YouTubeV4CLIAPI, action: upload_video, connection_id: <config.youtube[i].connection_id>, params:{...}} and check channelTitle in the result.

#25 (2026-12-11 21:10, internal) Zapier MCP Pro-trial DAILY CAP (250 calls/day, resets midnight UTC = 05:30 IST) hit mid-post: IG publish, 2 FB pages, YT and Telegram all failed. Rules: save Zapier calls (no repeated throttled YT retries every hour, poll IG status sparingly); when the cap hits, post gyan.field + YT main via vidIQ, record the rest in state.json zapier_pending, and send Telegram via tools/tg_send_video.sh with text-only items ({"chat_id","text"}; inbox.py now supports sendMessage).

#26 (2026-12-12, internal) CAPF AC v1 rendered with the interview scene still at "पुलिस थाना": story.json was edited but story.js/data.js were not rebuilt (build_story.py), so the render used the old scene. Rule: rerun tools/build_story.py after every story.json edit. Fixed: make_video.sh now runs build_story.py itself before rendering.
