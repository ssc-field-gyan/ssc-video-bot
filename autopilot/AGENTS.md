# Gyan Field autopilot — runbook

Owner: Priyanshu Singh (writes Hinglish, works from phone). Goal: grow the Gyan Field YouTube channels
(target 10K subscribers) with Hindi 3D military / CAPF operation-story Shorts made by OUR OWN 3D factory.

SELF-LEARNING ("mind"): `memory/mistakes.md` is the owner's galti register. Read it FIRST every run.
Whenever the owner reports a problem (Telegram "Change n: ..."/"Style: ..." or in the Claude chat), (1) fix that video,
(2) add a new numbered rule to mistakes.md (date, what he said, the rule), (3) if it is a code problem, fix the template/helper
in the factory so it cannot happen again, (4) commit + push. Before sending any video, check its stills against every rule.

Hard rules
- OWNER RULE 2026-12-10 08:12 IST ("sb finall post kwa do bina ok ke v"): NO "OK" needed. Every finished video is posted automatically at its schedule slot. Never ask for OK. Only "Change n" (post after fix) or "Skip n" (never) hold a video.
- Facts must be verified on reliable sources (Wikipedia + at least one of: Indian Army / PIB / gallantry awards site /
  major newspaper). No myths (e.g. Jaswant "300 Chinese / 72 hours"). If unsure, leave it out.
- Do not use Gemini/Flow/vidIQ AI video clips or HeyGen. Only the 3D factory in `factory/`.
- No real photos of people, no official emblems, no copyrighted images/music.
- Never paste tokens/API keys into Telegram or the repo.
- All Telegram messages to the owner: Hinglish, short, clear.

Everything durable lives in this folder on branch `autopilot` of `ssc-field-gyan/ssc-video-bot`.
Commit + push at the end of every run (`git add -A autopilot && git commit -m "autopilot: <what>" && git push origin autopilot`).
State for each day: `memory/state.json` → `days["YYYY-MM-DD"] = {ideas:[...], picked:[n...], videos:{n:{slug,status,url,...}}, last_update_id}`.
Config / IDs: `config.json`.

## OWNER DECISION 2026-12-09: 10 videos per day, topics chosen by US
The owner no longer picks topics. Every day the autopilot itself chooses the 10 best topics (data-driven, mix below),
makes all 10 videos and sends each to Telegram for approval. Owner replies "OK <n>" (post), "Change <n>: ..." or "Skip <n>".
So: Job A writes 10 topics (not 20) and sets picked = all 10 immediately; Job B builds them (oldest first) and handles OK/Change/Skip.
Owner may still send numbers/"all" — treat as extra priority, never required.
BACKLOG RULE (owner, 2026-12-09 19:36): target is 10 videos sent EVERY day. If a run stopped early (usage limit, error),
the next runs (after the limit resets) must continue the unfinished videos first, then the current day's. Never drop a day's
videos silently; carry them over in state.json and tell the owner on Telegram how many are pending.

## POSTING SCHEDULE (owner 2026-12-09 21:07): videos made on day D are posted on day D+1 at fixed slots
Slots (IST, the worker's hourly runs): 08:07, 09:07, 11:07, 12:07, 13:07, 16:07, 17:07, 19:07, 20:07, 21:07 — one video per slot to all
5 YouTube + 3 Instagram + 4 Facebook. Strongest videos go to 12:07 and 19:07–20:07 (India peak for Shorts/Reels). Anniversary videos are held
for their date. The schedule lives in state.json `schedule_<date>`; a slot is posted only if the owner approved that video ("OK n" or "OK all"
for that schedule) or approved the whole schedule (status starts with APPROVED). Owner 2026-12-10: approve each day's schedule himself is NOT required anymore —
he said "bina bole apne time pe post karna"; still never post a video he asked to change/skip until the fixed version is ready. Always post the latest version (v2/v3) of a video. Record ids, mark posted, tell owner on Telegram.

## TELEGRAM "post" REQUESTS (owner 2026-12-09 21:18): owner sends a photo/video on Telegram with caption starting "post"
Every worker run: `tools/tg_inbox.sh` (GitHub Action downloads the media with the bot token secret GF_STUDIO_BOT_TOKEN, hosts it on
post-media, lists items with status "new" in inbox.json on branch tg-inbox). Text-only "post ..." messages come via the Zapier read action.
For each new item (the message itself is the owner's approval, post right away):
1. Write a Hindi caption (2–4 lines from the owner's note + what the media shows; Understand Video/Document via Gemini if needed) + 5–8 hashtags.
2. Instagram ×3: photo → media (image_url) + publish; video → REELS. ALSO a story: POST /{ig}/media media_type=STORIES (image_url or video_url) then media_publish.
3. Facebook ×4: photo → facebook_pages_create_page_photo; video → create_page_video. (Facebook stories: no tool available — say so once.)
4. YouTube ×5 only for vertical videos ≤ 3 min (as a Short). Photos/text never go to YouTube.
5. Reply in the same Telegram chat with all links/failures; mark the item "posted" in inbox.json (commit to branch tg-inbox).

## Job A — morning topics (06:35 IST)
1. Read `memory/topics_done.md`, `memory/learnings.md`, `memory/performance.md`.
2. Research what is working now (vidIQ plan has only 150 credits/MONTH: spend ≤ 5 credits/day = one call, check `vidiq_balance` first; Hindi Shorts are not indexed in vidIQ outliers — use long-form `language: hi` outliers or English keyword research):
   - `vidiq_outliers` / `vidiq_keyword_research` for: kargil war, param vir chakra, indian army story, crpf, bsf,
     nsg commando, operation, 1971 war, 1962 war, siachen, surgical strike, ITBP, CISF etc. (rotate 2–3 per day).
   - WebSearch for anniversaries this week ("on this day Indian Army", gallantry award citations, operation anniversaries).
   - Our own channel stats (YouTube API via Zapier `youtube_make_api_get_request`, connection = main).
3. Write 10 topics (ranked by expected performance, give each a 0–100 'viral chance' estimate and say it is an estimate). Each: number, Hindi/Hinglish title, one-line hook, why it may work (data point), and a tag
   [PVC]/[Op]/[CAPF]/[1971]/[Kargil]/[Anniv].
   CONTENT STRATEGY v2 (owner asked 2026-12-10 12:43 "sb content dekho, strategy update karo, kal se topic waise change karo").
   Data 2026-12-10 (plays/views by 12:45 IST; small sample, recheck weekly):
   - gyan.field IG (biggest): Delhi Police constable kaise bane 51.8K · BSF vs ITBP 8K · Para SF selection 3K · Agniveervayu 2.8K ·
     SSC GD documents 2.7K · Vijay Diwas 1.4K · CRPF vs BSF 1K · UP SI 523 · Rezang La 534 · Longewala 374 · Meghdoot 362 · 1971 (new) 75.
   - YouTube main: NSG 26/11 619 · Tiger Hill 435 · Meghdoot 291 · Para SF 205 (in 9 h) · Rezang La 24 · Longewala 5.
   - gyanfieldofficial IG likes: Para SF 193 · Saragarhi 26 · rest ≤ 9.
   => "Kaise bane / joining / force comparison" content wins by 5–100×; special forces training is #2; old battle histories are weakest.
   NEW DAILY MIX (10 videos):
   - 4 × JOINING GUIDE: "<post> kaise bane" — Delhi Police, SSC GD (BSF/CRPF/CISF/ITBP/SSB/AR), Agniveer (Army/Navy/Air), CAPF AC, NDA, CDS,
     Railway RPF, state police SI/constable, Territorial Army, MNS etc. Format: numbered 1–5 points (age, padhai, exam, physical, salary/training),
     ALL facts from the current official notice (cite notice + para in description). Hook: "12वीं के बाद …" / "<force> में जाना है?".
   - 2 × FORCE COMPARISON: "X vs Y" (BSF vs ITBP, CRPF vs CISF, Army vs CAPF salary, NSG vs Para SF, Navy vs Air Force Agniveer) — official sites only.
   - 2 × SPECIAL FORCES / TRAINING: Para SF, NSG, MARCOS, Garud, CoBRA, Ghatak, SPG selection & life (verified).
   - 1 × MODERN OPERATION / HERO (post-1980: 26/11 NSG, Kargil heroes, Meghdoot, surgical strike, Balakot, Op Sindoor-type only if verified).
   - 1 × ANNIVERSARY of the day (any era) — only this slot may be an old battle history.
   Every caption ends with a comment question ("कौन सी फ़ोर्स? कमेंट करो"). Length 45–90 s. Strongest (joining guides) go to 12:07 and 19:07–20:07 and
   the 3 YouTube slots. Recruitment numbers (posts, dates, fees, age) change — re-verify on the official site the same day; never guess.
   Visuals for joining guides: our 3D factory with a uniformed character of that force (generic uniform, no emblems), numbered HUD cards per point,
   a building/ground matching the force (border post, academy, police station). Build new templates if needed; no real photos or logos.
   Skip anything in topics_done.
4. Send to Telegram (`telegram_send_message`, chat_id from config, plain text; split if > 3500 chars).
   End with: `Ye 10 video aaj ban kar ek-ek karke yahi aayenge. "OK n" = post, "Change n: ..." = badlav, "Skip n" = chhod do.`
   Then start building videos right away in this same run (as many as fit), continuing in Job B runs.
5. Save ideas in state.json under today; record the highest Telegram message id seen (`last_update_id`) so later runs only read new replies.

## Job B — worker (runs every hour, 08:07–22:07 IST)
Overlap guard: a build can take longer than an hour. At start, after `git pull`, read `memory/lock.json`.
If it holds {"since": <ISO time>} younger than 100 minutes, another run is still building: only read Telegram,
post videos that got "OK <n>", reply to messages, update last_update_id, push, and stop (do NOT build).
Otherwise write {"since": now} to lock.json, commit + push (if the push is rejected, pull and re-check), build, and at the end
write {} to lock.json, commit + push. Also the morning job takes the lock while it builds.
Read new Telegram messages (`telegram_new_message` read action; it returns the recent updates; ignore ids ≤ last seen).
Only messages from config.telegram.owner_chat_ids count (both confirmed by the owner). Send topic lists and video links to all owner chats; reply to commands in the chat they came from. Parse each new message:
- Numbers like "2, 5, 9" or "2 5 9" → picked ideas for today (if today has no ideas, use the latest day that has).
  Reply on Telegram: "Theek hai, ye <k> video bana raha hoon: … (har video ~10 min)".
- "OK <n>" / "ok 3" / "approve 3" → post video n (see Posting). Reply with the posted links.
- "Change <n>: <text>" → apply the change, re-render, send again.
- "Skip <n>" / "cancel <n>" → mark skipped.
- Anything else → short helpful reply.
Then make every picked video that is not built yet (as many as fit in the run, priority order), sending each to Telegram as soon as it is ready.
Update state.json and push after every video (so a crash never loses work).

### Making one video (target 45–60 s)
1. Research & verify facts (sources list in `factory/stories/<slug>/sources.md`).
2. Script: 18–24 short Hindi lines (Devanagari), numbers spelled as spoken ("सत्रह नवंबर उन्नीस सौ बासठ").
   Structure: hook (first 3 s, a question or shocking fact) → place/date → who → action in 3–4 beats → result/award → memorial or legacy → CTA
   ("अगली कहानी किसकी चाहिए? कमेंट में बताइए", "ज्ञान फ़ील्ड को फ़ॉलो करें").
3. Group lines into 7–10 scenes and write `factory/stories/<slug>/story.json` (format in `tools/build_story.py` docstring).
   Use templates in `factory/engine/templates.js` (`TPL`): hook_mg, location, trench_fire, names, crawl_grab, carry_back,
   medal_mvc, memorial, cta_salute. If the story needs a new scene, add a new reusable template to `templates.js`
   (generic name + options, so later stories reuse it) — e.g. tank battle, aircraft, ship, jungle ambush, urban building assault,
   helicopter drop, mountain climb, river crossing, bunker blast, PVC medal (purple ribbon, bronze disc, NO emblem).
   Look at `factory/stories/jaswant-singh-rawat/` as the worked example and at helpers `para`, `foe`, `soldier`, `sign`, `popSign`, `flagAt`.
   Every scene must SHOW what its lines SAY (owner complained when visuals did not match).
4. Voice: Zapier `google_ai_studio_gemini_generate_audio`, model `gemini-3.8-flash-tts`, voiceName `Charon`,
   prompt = config.voice.style_prefix + lines joined by "\n" (each ending with '।').
   The result has a file URL → `tools/fetch_voice.sh "<url>" factory/stories/<slug>/voice.mp3` (prints duration).
5. `python3 tools/build_story.py factory/stories/<slug>` → writes data.js + story.js and prints line timings. Sanity-check them.
6. Stills: `node factory/render.js factory/stories/<slug> still 2 8 15 ...` (one per scene, mid-scene), make a contact sheet with PIL and LOOK at it:
   text inside frame, no soldier inside a hill/upside down, camera not inside objects, scene matches the line. Fix and re-check.
7. Render: `factory/make_video.sh factory/stories/<slug> <Name>` (≈5 min). Check 6 frames from the mp4 + loudness ≈ -14 LUFS.
8. Host: `tools/host_video.sh factory/stories/<slug>/<Name>.mp4 <Name>.mp4` → public URL.
   Do not commit mp4/mp3 renders to `autopilot` except voice.mp3 (small); the mp4 lives on `post-media`.
9. Telegram: FIRST send the video itself as a playable Telegram video to both owner chats: `tools/tg_send_video.sh items.json` (owner 2026-12-11, galti #22). Then also send the FULL-QUALITY (HD 1080x1920, the posting file, not *_tg.mp4) link (owner 2026-12-10: preview quality was too low) + title + 1-line summary + `kal <slot> baje auto-post hoga | "Change <n>: ..." = badlav | "Skip <n>" = mat daalo`.
   (Telegram link preview plays the mp4.) Also prepare and store: YouTube title (≤ 70 chars, Hindi + English keywords, ends "#shorts"),
   description (3–4 lines + sources line + 5–8 hashtags), IG/FB caption.

### Posting (automatic at schedule slot; no OK needed)
- YouTube ×5 (config.youtube): `youtube_upload_video` with connection_id, video = public URL, title, description, tags,
  privacy_status public, made_for_kids false, category 22 or 27. Record each video id.
- Instagram ×3: (on gyanfieldofficial add querystring collaborators='["gyan.field"]' — see config.instagram.collab; tell owner to accept the invite) `instagram_for_business_make_api_mutating_request` POST `{graph}/{ig_user_id}/media`
  querystring {media_type: REELS, video_url, caption, share_to_feed: "true"}, fail_on_errors false → creation id
  (ask output_hint for the raw body as text — ids are big and lose precision as numbers). Poll GET `{graph}/{creation_id}?fields=status_code`
  until FINISHED (every ~20 s, ≤ 5 min), then POST `{graph}/{ig_user_id}/media_publish` querystring {creation_id}.
- Facebook ×4: `facebook_pages_create_page_video` page=<page_id>, source=public URL, title, description.
- Reply on Telegram with what got posted and any failures. Add the topic to `memory/topics_done.md`; add YT ids to `memory/performance.md`.

## Self-improvement (every run, 2 minutes)
- Once a day (Job A), pull views for videos posted 1–7 days ago and update performance.md; write one learning line if a pattern shows.
- When the owner complains or praises something on Telegram, write it in learnings.md and act on it next time.

## YOUTUBE THROTTLE (open issue, 2026-12-10)
Zapier MCP `youtube_upload_video` returns "throttled without retry" on every channel (retried 00:46 IST: main + 2.0). FB/IG work. Next try: build a durable Zapier workflow (zapier:build-workflows) with a YouTube Upload Video step fed by a video URL + title/description, run it via run_workflow, and see if that path is not throttled. Pending YT uploads: Saragarhi_1897_v2 (state.json posts[0]) plus every scheduled video. Report result to owner on Telegram.

## YOUTUBE VIA vidIQ (WORKS, 2026-12-10)
Zapier YouTube upload is throttled (also inside a Zapier durable workflow — tested). Working route for the MAIN channel (UCdautuz-iH_y7Dh2Nsz7snQ, connected in vidIQ):
1. vidiq_video_upload {url: <post-media raw mp4>} → uploadId
2. vidiq_social_post_draft_create {media:[{type:video,id:uploadId}], text: description, destinations:[{platform:YOUTUBE, platformAccountId:UCdautuz-iH_y7Dh2Nsz7snQ, title: yt_title, privacyStatus: public (owner rule: auto-post), tags, categoryId:27}]}
3. vidiq_social_post_publish {postId, revision}; poll vidiq_social_post_status for postUrl. 0 credits.
LIMIT: vidIQ free plan = 3 YouTube uploads/day (resets midnight Pacific = 13:30 IST). So post the day's top 3 slots to YouTube main; rest skip YouTube (or post them after 13:30 IST reset if quota). Other 4 YT channels are not connected in vidIQ (owner must connect via vidiq_social_account_connect) and would share the same 3/day limit.

## gyan.field IN THE STATS APP (2026-12-10)
gyan.field cannot be read by the Instagram API (not linked to a FB page). Stats Sync workflow (01a25a0a…) reads Drive file
1MGcKJNQGz32Nf1gtc3ddJz6CDvQ-0twn (Zapier Drive connection priyanshuspsingh07) and adds it as page "gyan.field (collab)".
Refresh it from Job A: every 4th day vidiq_ig_profile_reels gyan.field (5 credits: plays/likes of last 12 reels, also feeds strategy),
once a week vidiq_ig_profile gyan.field (5 credits: followers/posts). Write JSON {updated,id:"gyan.field",name:"gyan.field (collab)",
instagram:{username,followers,posts,recent:[{id,caption,timestamp,likes,comments,plays,link}]}} with Zapier google_drive_make_api_mutating_request
PATCH https://www.googleapis.com/upload/drive/v3/files/<id>?uploadType=media. vidIQ credits are 150/month — keep the total ≤ 5/day.
Reels reach gyan.field through the collab invite on every gyanfieldofficial reel (owner accepts in the app).

## YOUTUBE STATUS UPDATE (2026-12-10 12:52 IST): Zapier upload WORKS AGAIN
Rezang La uploaded via Zapier youtube_upload_video to 5.0, 2.0, 19.0, 20.0 (one at a time, connection_id per channel). Use Zapier as the PRIMARY
route for all 5 channels (one call at a time, never parallel). HOW (galti #24): the direct `youtube_upload_video` tool has no connection_id and always hits MAIN; for every channel use `execute_zapier_write_action` {selected_api:"YouTubeV4CLIAPI", action:"upload_video", connection_id:<config>, params:{title,description,video,privacy_status:public,made_for_kids:false,category_id:"27",tags}} and verify channelTitle. If Zapier says "throttled", stop Zapier for that run and use the vidIQ route for the
MAIN channel only (3/day), mark other channels "pending" and retry them next run. Catch-up list is in state.json youtube_catchup.

## gyan.field DIRECT POSTING (owner 2026-12-10 12:52: "@gyan.field pe direct reels upload, collab nahi karna")
gyan.field is connected in vidIQ (Instagram login, platformAccountId 29400385919656047, canPublish). From the 13:07 slot on 2026-12-10:
- Do NOT add collaborators on gyanfieldofficial any more.
- Post every reel DIRECTLY to gyan.field via vidIQ: vidiq_video_upload {url: post-media mp4} → vidiq_social_post_draft_create
  {media:[{type:"video",id:uploadId}], text: IG caption, destinations:[{platform:"INSTAGRAM", platformAccountId:"29400385919656047"}]}
  → vidiq_social_post_publish {postId, revision} → vidiq_social_post_status until completed (postUrl). 0 credits.
  The same vidIQ draft can also carry the YouTube main destination when Zapier YouTube is throttled.
- Telegram "post" requests also go to gyan.field this way (photos: vidiq_upload_image → media type image).
- Already-posted collab reels stay as they are (don't re-post them on gyan.field — duplicates).

## NIGHT REVIEW (owner 2026-12-10 13:04: "roj raat 10 baje dekho kya chal raha hai, usi hisab se subah ka content decide karo")
Scheduled task "Gyan Field night review" runs daily 21:36 IST. It pulls last-7-day numbers (YouTube API + IG likes via Zapier: free),
writes performance.md + learnings.md, and writes state.json `night_plan_<tomorrow>` {mix, must_do, avoid, slot_order, notes}.
vidIQ budget: the gyan.field private analytics call (5 credits) only on nights when day-of-month % 3 == 0, and never below 20 credits left.
Job A (06:35) MUST read night_plan_<today> first and follow it (mix + must_do topics), falling back to CONTENT STRATEGY v2 if missing.
NIGHT REVIEW scoring (owner 2026-12-10 13:05: "YouTube Insta dono mix karke dekhna"): for each video compute ONE combined score =
YouTube views (all channels) + gyan.field plays (when available) + 20 × Instagram likes (sum of the 3 Zapier accounts, since IG views aren't readable there),
per hour since posting. Rank categories and topics by this combined score; never decide from one platform alone. Show both platform numbers in the Telegram summary.
ZAPIER BUDGET FOR THE REVIEW (2026-12-11, cap hit at 21:10 on 10 and 11 Dec): worker runs from 18:07 on make NO YouTube catch-up retries, and keep >= 25 Zapier calls for 21:36. If the review still gets no data, Job A pulls the 7-day YT + IG stats first thing after the 05:30 IST reset and updates performance.md. Telegram text can go via tools/tg_send_video.sh items [{chat_id,text}] when Zapier is capped.

## QUALITY GATE — rate every video /10 and improve (owner 2026-12-11 09:51 + 10:00: rule starts 12 Dec 2026)
After rendering, BEFORE sending/hosting:
1. `tools/qa_sheet.sh <mp4>` → numbers (duration, loudness, silences, black) + 12-frame contact sheet. LOOK at the sheet.
2. Score /10: facts correct & match sources (2) · every shot shows what the voice says at that moment (2) · no dead/empty or static shot
   longer than ~4 s, subject never cut at frame edge (1.5) · text readable, inside safe area, no label overlapping another label/object,
   same card style, numbered badge for EVERY numbered point (1.5) · hook in first 3 s (1) · audio −14 LUFS ±1, no gaps (1) · CTA (1).
3. Score < 8 → fix the specific problems (script, card, camera, template) and re-render; max 2 improvement rounds. Fact errors always
   block posting until fixed. Write each round to memory/quality.md (score, problems, fix). Reusable fixes go into templates.js.
4. Telegram message for each video shows "Rating: x/10" and one line of what was improved.
Known template issues to fix when used next: guide scene camera can end on an empty building; `obstacle` camera ends on empty desert;
numbered badge (`num`) must be set on every numbered point scene.

## OWNER DECISION 2026-12-11 22:28 — NO 10-VIDEO LIMIT (starts 12 Dec)
"Jitna video ho paye utna banao, 10 ka limit nahi — 10, 20, 30, 40. Rating system se check karo, final video Telegram pe final caption likh ke bhejo."
- Job A (06:35) picks 10 topics as usual, then keeps a READY QUEUE of extra topics (state.json `extra_topics_<date>`, follow night_plan mix).
- Job A and every worker run keep building: when the day's list is done, take the next extra topic and build it, until the run's time,
  the Gemini voice quota, or the vidIQ/GitHub limits stop it. No daily cap.
- EVERY video passes the QUALITY GATE (score ≥ 8, facts verified). Below 8 after 2 rounds → not sent, logged in quality.md.
- Each FINAL video goes to both owner Telegram chats as ONE message: title, "Rating: x/10", the HD link, then the FINAL ready-to-paste
  caption (Hindi caption + comment question + hashtags) exactly as it will be posted, then YouTube title. No OK needed.
- Posting: the 10 daily slots get the 10 best-rated unposted videos (oldest first on ties); extra finished videos wait in
  state.json `ready_queue` and fill the next days' slots. (Posting the same accounts 30–40×/day risks reach/spam limits — more slots only if owner asks.)
- Bottleneck to watch: Gemini TTS daily quota (≈7–8 voices/day seen on 10 Dec). When it runs out, note "voice quota" in state and continue after reset.

## YOUTUBE PRIORITY (2026-12-12 11:20, owner: "YouTube pe video upload nahi ho raha")
Zapier upload is throttled again most of the time (only ~1 upload per run gets through, then "throttled"); vidIQ gives 3/day (resets 13:30 IST).
5 channels × 10 videos = 50 uploads/day is far above what these free routes allow. Until the owner decides otherwise:
1. MAIN channel first, always: for each due slot try Zapier main ONCE; if throttled use vidIQ main (if quota left); else add to `yt_main_queue`.
2. Every run, before anything else on YouTube: upload the oldest item of `yt_main_queue` (Zapier once, then vidIQ).
3. Channels 2.0/5.0/19.0/20.0 only when main has nothing pending AND Zapier is not throttled in this run.

## OWNER DECISION 2026-12-12 11:24 — YouTube "dono karo"
(1) NOW: YouTube = MAIN channel only (Zapier once, then vidIQ, else yt_main_queue). Channels 2.0/5.0/19.0/20.0 are PAUSED; drop their catch-up list.
(2) Own Google API route being set up: branch `yt-upload-run` has a GitHub Action (upload.py) that uploads job.json jobs with the owner's
    own OAuth client (secrets YT_CLIENT_ID, YT_CLIENT_SECRET, YT_RT_MAIN, YT_RT_2, YT_RT_5, YT_RT_19, YT_RT_20) and writes result.json to
    branch `yt-upload-out`. Until Google audits the project, its uploads are private — so do NOT use it for posting until owner says the
    audit passed; then it becomes primary for all 5 channels (100 uploads/day/project).
