# Learnings (append one dated line per lesson; newest at bottom)
- 3D military operation shorts do ~2x the channel's typical views (vidIQ audit, Dec 2026). UP SI / exam explainers had weak retention.
- "kargil war" searches up ~109% (vidIQ, Dec 2026). A Jaswant "1 vs 300" style breakout elsewhere had 4.4 lakh views — but that "300 Chinese / 72 hours" story is a myth; never repeat myths, use verified facts.
- User rejected Gemini/Flow AI clips ("views nahi aate") and HeyGen 2D ("mazza nahi aa raha"). Use the own 3D factory only.
- User complaint 2026-12-09: Jaswant video looked "flat aur galat". Added vignette/grade/grain. Keep improving: more camera motion, action effects, scene must match the line being spoken.
- Soldiers must look alive (breathing, sway, walk cycles), never robotic; check crawling/fallen poses in stills.
- Text signs must stay inside the 9:16 frame: check stills before full render.
- No official emblems (Ashoka emblem), no real photos of people, no copyrighted images.
- 2026-12-09 vidIQ: 'param vir chakra' search <750/month (Shorts are feed-driven, so still OK for emotion); 'indian army' 5.8 lakh/month, 'army training' 3.9 lakh, 'indian defence' 2.5 lakh (+45%), 'para sf' 1 lakh, 'indian army training' +92%, 'join indian army' +97%. Hindi long-form outliers: operation history (Operation Rajiv 1174x, Operation Polo 42x), Cariappa story 45x, new-weapon/drone news.
- 2026-12-10: Gemini TTS (free) allows ~10 requests/day per project. Errors name gemini-3.8-flash-tts even if another model is asked. With 10 videos/day there is no spare: do not test or retry voices.
- 2026-12-10: TTS sometimes READS THE ENGLISH STYLE PREFIX ALOUD at the start (3 of 7 voices). After every fetch run understand_audio (model gemini-3.5-flash-lite) and cut the intro with ffmpeg -ss before build_story.py. It also proves the line timings.
- 2026-12-10: make_video.sh single-pass loudnorm gave -17 LUFS; now compressor + loudnorm (measured -15.9).

- 2026-12-10 STRATEGY v2: joining-guide ("kaise bane") and force-comparison reels get 5–100× the plays of old battle histories (gyan.field: Delhi Police 51.8K, BSF vs ITBP 8K vs Longewala 374). Special forces training is second best. Old battles only for anniversaries. See AGENTS.md "CONTENT STRATEGY v2".
- 2026-12-10: Zapier MCP has a 250 calls/day cap (Pro trial, resets 05:30 IST); hit at 19:14. One slot needs ~20 calls, so save them: wait ~60 s before the first IG status check instead of polling, and skip repeated YT catch-up attempts after a throttle.
- 2026-12-10 night review: no new performance pattern (no fresh data). Process lesson: the posting runs used all 250 Zapier calls by 19:14, so the 21:36 review had none. Reserve ~20 calls for it.
- 2026-12-11: Gemini TTS free quota hit after only 5 voices at ~07:00 IST (earlier runs' calls count in the same Pacific day; resets ~13:30 IST). Job A must generate the day's voices FIRST (right after the topic list), before rendering anything, and other runs must not spend TTS calls in the morning. The spoken English prefix happened on 4 of 5 voices: detect it by a ~1 s silence around 7.5–9.5 s and cut there.
- 2026-12-11: Owner wants playable video in Telegram, not just a link (msgs 137/138). tools/tg_send_video.sh does it via the GitHub Action.
- 2026-12-11 night review: second night with no numbers (Zapier cap at 21:10 again, after the 21:07 slot). No new content pattern can be claimed. Process fix: stop YT catch-up retries after 18:07 and keep >= 25 Zapier calls for the 21:36 review; let Job A pull 7-day stats right after the 05:30 reset as a fallback.
- 2026-12-11: vidIQ credits 59 left (31 spent on 11 Dec on b-roll/reel watching outside the autopilot); at ~2 credits/day avg till 9 Jan reset, keep autopilot vidIQ use to the night gyan.field call only.
