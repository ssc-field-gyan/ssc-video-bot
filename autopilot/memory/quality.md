# Quality log — every video rated /10 before it is sent (owner 2026-12-11: "har editing ko 10 me rating do, fir improve karo")
| date | video | score | main problems | fixed in |
|---|---|---|---|---|
| 2026-12-11 | UP_Police_Constable_2026 | 7/10 → v2 8/10 | number badges only for 1–2 (3–5 missing); race card overlapped header line; (the "empty building" frames were only the 0.6 s scene transition — correction) | v2: 2D badge on every numbered scene, race card lowered |
| 2026-12-11 | Garud_Commando | 6.5/10 → v2 7.5/10 | FACT: card + voice said 52 weeks, sources say 72-week basic training; memorial 9 s nearly static, name label covered the flag; obstacle scene camera ends on empty desert | v2: 72 weeks (voice + card), tribute camera orbit + flag moved |
| 2026-12-11 | NDA_Kaise_Bane_2027 | 7.5/10 → v2 8/10 | badge 3 missing (exam scene) | v2 badge |
| 2026-12-11 | SSC_GD_Kaun_Si_Force | 8/10 | ranks 1–4 shown, numbers add up (25,487 incl. SSF 23); "2" badge half off-screen at one moment (3D badge) | engine now draws badges in 2D for future videos |
| 2026-12-11 | CRPF_Constable_Kaise_Bane | 7/10 → v2 8/10 | badges 2–4 missing; race card overlapped header line | v2 badges + card lowered |
| 2026-12-11 | CISF_vs_CRPF | 7.5/10 | facts OK (1969/1939, posts, level-3); two 'guide' scenes look alike; fine | not re-rendered |
| 2026-12-11 | CoBRA_Commando | 7/10 | facts OK (2008, 201–210 bn, women 2021); lone "1" badge with no list; long similar jungle shots | story fixed (badge removed) for any re-render |
| 2026-12-11 | Manoj_Pandey_Khalubar_1999 | 7.5/10 | strong visuals; explosion blobs cover the frame for ~1 s | not re-rendered |
| 2026-12-11 | Hoshiar_Singh_Basantar_1971 | 7.5/10 | facts OK (3 Grenadiers, Jarpal, 15–17 Dec, 85 enemy); good battle shots | not re-rendered |
Engine fixes 2026-12-11: number badge now 2D at a fixed spot for EVERY template (o.num); run_test card lowered; tribute camera orbit. QA lesson: a frame grabbed during the 0.6 s scene transition can look empty — probe ±1 s before calling it a dead shot.
- 2026-12-11 NDA_vs_Agniveer: 8/10 (45.2 s, -15.0 LUFS, no silences/black). Facts UPSC 3/2027 + PIB. Minor: flag cut at left edge in CTA, border scene uses snow mountains. No re-render.
| 2026-12-12 | BSF_Constable_Kaise_Bane | 8/10 | 50.6 s, -14.8 LUFS, 0 silences/black; facts SSC GD 2026 notice; badges 1–5 OK; guide card disappears ~1 s early at scene 2 end (flag-only frame) | not re-rendered |
| 2026-12-12 | Agniveer_Army_GD_Kaise_Bane | 8/10 | 45.1 s, -14.0 LUFS, 0 silences/black; facts Agniveer RY-2027 notification; card pops ~1 s after scene start (empty frame at scene start), otherwise clean | not re-rendered |
| 2026-12-12 | CISF_Constable_Kaise_Bane | 8/10 | 55.0 s, -15.0 LUFS, 0 silences/black; facts SSC GD 2026 notice; sheet 'empty' frame was the 0.6 s transition (probed) | not re-rendered |
| 2026-12-12 | Agniveer_vs_SSC_GD | 7/10 (stills) → 8/10 | 46.9 s, -14.3 LUFS; first draft was 7 identical vs_split shots (static) → swapped 3 to exam_hall/guide cards before render | fixed pre-render |
| 2026-12-12 | ITBP_vs_SSB | 7/10 (stills) → 8/10 | 44.3 s, -15.0 LUFS; draft had 5 static vs_split shots → 2 swapped to exam_hall/guide before render; contact-sheet 'empty' frames were transitions (probed) | fixed pre-render |
| 2026-12-12 | CAPF_Assistant_Commandant_Kaise_Bane | 7/10 → v2 | 46.3 s, -14.8 LUFS; interview (UPSC) shown at 'पुलिस थाना' — story.js was stale (galti #26); else clean | v2: rebuilt story (academy), re-render |
| 2026-12-12 | Agniveer_4_Saal_Baad | 7/10 (stills) → 8/10 | 40.7 s (short), -15.0 LUFS; draft had 7 identical guide/ground shots → varied places + lineup before render; render tail broke when make_video.sh was edited mid-run (muxed by hand) | fixed pre-render |
| 2026-12-12 | Ghatak_Commando | 8/10 | 38.7 s (short), -14.6 LUFS; shoot_range showed black NSG kit → added o.kit to template, olive here; good motion | fixed pre-render |
| 2026-12-12 | SPG_Commando_Kaise_Bante | 8/10 | 40.0 s (short), -14.2 LUFS; pre-render: 'police station' backdrop for the 1988 Act removed, car_gate convoy for PM-protection line; sheet 'empty' frame = transition (probed) | fixed pre-render |
| 2026-12-12 | Sanjay_Kumar_PVC_Kargil_1999 | 8/10 | 54.2 s, -15.3 LUFS (0.3 below band); hook line fixed to citation ('picked up the UMG the enemy left', not 'snatched'); hand-to-hand line shown as enemy charge (snow_assault) — loose but OK; MG pickup via crawl_grab | fixed pre-render |
| 2026-12-12 | Assam_Rifles_Rifleman_Kaise_Bane (extra) | 8/10 | 54.7 s, -14.7 LUFS; same proven SSC GD template, jungle place | - |
| 2026-12-12 | SSB_Constable_Kaise_Bane (extra) | 7.5/10 → v2 | 59.0 s, -14.7 LUFS; scene 2 one static guide shot ~9.7 s | v2: split into border card + motto salute scene |
| 2026-12-12 | CAPF_Assistant_Commandant_Kaise_Bane_v2 | 8/10 | interview now at academy; rest unchanged | sent |
| 2026-12-12 | SSB_Constable_Kaise_Bane_v2 (extra) | 8/10 | split static scene works; sent |
| 2026-12-12 | ITBP_Constable_Kaise_Bane (extra) | 8/10 | 65.6 s, -14.6 LUFS, 0 silences/black; facts SSC GD 2026 notice (1,293 ITBP posts same as itbp-vs-ssb) + Wikipedia; minor: guide camera ends ~1 s on empty fence (known template issue), 1,293 card shot ~7 s | not re-rendered |
| 2026-12-12 | Territorial_Army_Officer_Kaise_Bane (extra) | 8/10 | 54.3 s, -14.2 LUFS, 0 silences/black; facts TA officer notice 2026 + ASB 2024 + indiatv (exam split conflicted → only subjects named); minor: 'serving forces can't apply' line shown on civilian guide shot, two ~9 s guide shots | not re-rendered |
| 2026-12-12 | RPF_Constable_Kaise_Bane (extra) | 8/10 | 51.9 s, -15.0 LUFS, 0 silences/black; facts RRB CEN 02/2024 official notice; pre-render: station board 'पुलिस थाना' → 'रेलवे स्टेशन' (new guide o.placeSign); minor: ~1 s camera on police car in scene 1 | fixed pre-render |
| 2026-12-12 | Agniveervayu_Kaise_Bane (extra #16) | 7.5/10 (stills) → 8/10 | 58.8 s, -14.6 LUFS, 0 silences/black; facts IAF Agniveervayu 01/2027 advert (age 17½–21; 02/2027 pages say 22 → caption says check notice); pre-render: static jet-on-stand scene → academy lineup, height line shows boy+girl; training_run got o.civil (sports-kit candidates); minor: 'adaptability+medical' line on push-up card | fixed pre-render |
