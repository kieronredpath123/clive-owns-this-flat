# Clive Owns This Flat

3D animated comedy shorts for their own TikTok account and YouTube channel. Owner: Kieron. Separate from FinShorts: never share its
Upload-Post profile, scripts or state.

## The show
Clive is a grey London cat in a red tie who believes he owns the flat and that Dave, his owner, is the tenant.
Everything is told by Clive, deadpan, in landlord language (rent, deposits, clauses, inspections). The joke is always the gap
between what he says and what we see. Jess is Dave's girlfriend.

Saga (Kieron, 30 Dec 2026), from `008-reggie` on: Dave brings home Reggie from the shelter, a smooth, quick-witted ginger cat with an African American voice. Dave is petty and mean to them (broom, diet, lock on the fridge) and the two cats go on side quests to get even. Laughs come from Reggie's confidence and the schemes, never from his accent. Each episode has its own plan and ending, and the last line sets up the next. The show runs as series of 6 to 8 episodes, then the storyline changes (Kieron): series 1 = the flat (001, 008, 009, then the phone, the robot hoover, the real landlord, which ends with the cats outside); series 2 = the cats go into the catnip business against a cat gang, the gang captures Dave and the cats rescue him; series 3 = Dave sends them to a cattery, played as a prison break. Catnip stays plainly a herb for cats (nothing that looks like real drugs), and crime dramas are parodied as a genre only: no other show's names, music or characters. In conversations give the speaker `mouth:.95*talk('reggie')` so the lips move.

## Rules
- Kieron told us to start posting and choose the stories ourselves (30 Dec 2026). Since 1 Jan 2027 he no longer needs to see an episode first ("You do not need my permission just send it"): once it has passed the continuity check, set `"approved": true` and send him the file so he can watch it. If he objects to one, it doesn't go out.
- Two episodes a day since 1 Jan 2027 (Kieron): about 12:30 and 19:00 UK on both platforms. Two episodes share a `date`; the lower folder number goes out first.
- Kieron said to start posting on 30 Dec 2026. The daily run posts the next approved episode; the repo variable `POSTING_ENABLED` = `false` stops it.
- This repo is public (free Actions): no keys, emails or private details in files or logs.
- Over 61 seconds (TikTok only pays for videos longer than a minute). 
- Each episode has its own story and a last-line twist. No recycled plots.
- Original only: never borrow characters, looks, names, catchphrases or jokes from jamaicanbruno, bob.figures.it.out or anyone else.
- First line is 10 words or fewer and states the absurd situation. Short sentences. Nothing cruel to Clive.
- No swearing from anyone, in speech, captions or titles (Kieron, 30 Dec 2026).
- Every episode needs a different situation and a different outcome: YouTube won't pay for repeated ones. Never templated.
- Captions sound like Dave typed them. Exactly 5 hashtags. `yt_title` has no hashtags. Videos carry the AI label on both platforms.

## How it works
- Make episodes on Fable 5.2 (Kieron, 30 Dec: other models gave worse output and continuity slips). If a session is on another model, say so and switch before animating.
- Continuity check before an episode is shown to Kieron (his standing rule, 30 Dec, after a fridge door that opened back into the fridge). Render stills of every shot and look at each one for: doors, lids and drawers moving the way a real one does (hinge side, swinging out into the room); nothing passing through anything else; props staying where the last shot left them (what is held, what is on the floor, what is open or locked); the same room looking the same from every angle and in every episode; characters keeping their look (tie, bandana, colours) and their side of the frame across a cut; captions and notes matching the spoken words; and anything the story says happened being visible. Also check that everything is held by something (Kieron, 30 Dec, after a padlock that hung in front of the fridge with nothing holding it and a key standing on its edge): a lock hangs from a clasp, a thing on a surface lies flat on it and touches it, nothing floats or sinks in. Look at these at a larger size (`W=540 node engine/render.js <ep> stills ...`). Fix every slip, then look again.
- The look (Kieron chose it 30 Dec, from episode 2): glossy toy finish, big shiny eyes, pink rim light, rich colour. It is the default in `engine/stage.js`; keep new characters, props and rooms in it. Our own characters only: never copy another channel's.
- Every video has background sound from start to finish (Kieron, 30 Dec: it keeps viewers watching): `engine/sound.py` lays a room sound under the whole episode, even where the music stops for a joke. `rooms` in script.json maps shots to `flat` (default), `kitchen`, `bath`, `night`, `road` or `hoover` (the robot hoover's motor). Keep it well under the voices.
- `episodes/<id>/script.json`: `date` (the day it goes out; give every approved episode one, two episodes to a day), lines (shot, who, text, gap, `fx`, `hush` = music stops, `say` = spoken differently), hook card, caption.
- `episodes/<id>/shots.js`: one function per shot id. An episode without it is written but not animated yet.
- `engine/stage.js`: reusable cast, props, rooms, camera. Add new props and rooms here. From `014-the-airing-cupboard` on, the hall door has a cat flap (Dave fits it in that episode): set `hall.catflap.visible=true` in every hall shot. The tuna boxes stay stacked in the hall (`put(tuna,-1.5,0,-1.7)`). Series 2 sets: `yard` (back yard, bins, the catnip plant) and `airing` (the airing cupboard, `airing.grow(0..1)`); street cats are `St[0..2]`, payment is `fish` heads.
- `engine/voices.py <id>`: records new or changed lines (free) into `episodes/<id>/voice/`; commit them. Add `"take": 2` to a line
  to re-record it. Kieron picked Clive's voice ("voice C": Chatterbox Turbo reading as `engine/voices/clive.flac`): don't change it.
- `engine/sound.py <id>`: mixes voices, music and effects, and sets the timing. `engine/render.js <id>`: the video, or
  `engine/render.js <id> stills 1,5,20` for check frames. Always look at stills of every shot before a full render.
- GitHub renders slowly (over 20 minutes), so push the finished `video.mp4` as the only file on a branch `renders/<id>` and the workflow posts that one.
- Workflow `episode`: run by hand to render; tick `post` to post it too; its daily runs post the next approved episode: YouTube uploads at 09:20 UTC and goes public at 18:00, TikTok goes at about 18:00 UTC (times chosen 30 Dec 2026 from published studies and FinShorts' own numbers; review once Clive has two weeks of his own).

## Setup
`npm ci`, `pip install -r requirements.txt`, ffmpeg. To record voices as well: `requirements-voices.txt`.
Repo secret `UPLOAD_POST_API_KEY`; repo variables `UPLOAD_POST_USER` (this show's own profile), `PLATFORMS` (default `tiktok,youtube`; Instagram banned the account on 30 Dec 2026, so it's off) and optionally `POSTING_ENABLED`.
