# Clive Owns This Flat

3D animated comedy shorts for their own TikTok account and YouTube channel. Owner: Kieron. Separate from FinShorts: never share its
Upload-Post profile, scripts or state.

## The show
Clive is a grey London cat in a red tie who believes he owns the flat and that Dave, his owner, is the tenant.
Everything is told by Clive, deadpan, in landlord language (rent, deposits, clauses, inspections). The joke is always the gap
between what he says and what we see. Dave is kind and tired. Jess is Dave's girlfriend.

## Rules
- Kieron approves every episode. Only Kieron's yes turns `"approved": false` into `true` in its `script.json`.
- Kieron said to start posting on 30 Dec 2026. The daily run posts the next approved episode; the repo variable `POSTING_ENABLED` = `false` stops it.
- This repo is public (free Actions): no keys, emails or private details in files or logs.
- Over 61 seconds (TikTok only pays for videos longer than a minute). One episode a day at most.
- Each episode has its own story and a last-line twist. No recycled plots.
- Original only: never borrow characters, looks, names, catchphrases or jokes from jamaicanbruno, bob.figures.it.out or anyone else.
- First line is 10 words or fewer and states the absurd situation. Short sentences. Nothing cruel to Clive.
- No swearing from anyone, in speech, captions or titles (Kieron, 30 Dec 2026).
- Every episode needs a different situation and a different outcome: YouTube won't pay for repeated ones. Never templated.
- Captions sound like Dave typed them. Exactly 5 hashtags. `yt_title` has no hashtags. Videos carry the AI label on both platforms.

## How it works
- `episodes/<id>/script.json`: lines (shot, who, text, gap, `fx`, `hush` = music stops, `say` = spoken differently), hook card, caption.
- `episodes/<id>/shots.js`: one function per shot id. An episode without it is written but not animated yet.
- `engine/stage.js`: reusable cast, props, rooms, camera. Add new props and rooms here.
- `engine/voices.py <id>`: records new or changed lines (free) into `episodes/<id>/voice/`; commit them. Add `"take": 2` to a line
  to re-record it. Kieron picked Clive's voice ("voice C": Chatterbox Turbo reading as `engine/voices/clive.flac`): don't change it.
- `engine/sound.py <id>`: mixes voices, music and effects, and sets the timing. `engine/render.js <id>`: the video, or
  `engine/render.js <id> stills 1,5,20` for check frames. Always look at stills of every shot before a full render.
- GitHub renders slowly (over 20 minutes), so push the finished `video.mp4` as the only file on a branch `renders/<id>` and the workflow posts that one.
- Workflow `episode`: run by hand to render; tick `post` to post it too; its daily run posts the next approved episode.

## Setup
`npm ci`, `pip install -r requirements.txt`, ffmpeg. To record voices as well: `requirements-voices.txt`.
Repo secret `UPLOAD_POST_API_KEY`; repo variables `UPLOAD_POST_USER` (this show's own profile), `PLATFORMS` (default `tiktok,youtube`; Instagram banned the account on 30 Dec 2026, so it's off) and optionally `POSTING_ENABLED`.
