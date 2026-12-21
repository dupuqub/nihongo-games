# Working on Nihongo games

Notes for any AI agent (or person) picking up this project. Read this first.

## What it is
Small browser games for learning Japanese, hosted free on GitHub Pages
(`https://dupuqub.github.io/nihongo-games/`). Plain HTML, CSS and JavaScript.
No build step, no framework, no server. Progress lives in `localStorage`.

## Layout
```
index.html          Handheld home screen: one cartridge per game (Mado last).
shared/style.css    Look shared by every game (colors, buttons, heat map, play layout).
shared/handheld.css + shared/handheld.js   The device shell (below).
shared/sound.js     Sound for every game: Sound.say(japanese) uses the phone voice; Sound.fx.right/soft/done/grow are tones. Sound.button() = header speaker button on every page: tap mutes, hold opens a volume slider (saved).
kana/index.html     Kana trainer (hiragana / katakana).
kanji/index.html    Kanji trainer (game logic).
kanji/data.js       Kanji by JLPT level → chapters → [kanji, reading, meaning]. Shared by both kanji games.
kanji-draw/         Drawing game: index.html, strokes.js (stroke data), vendor/hanzi-writer.min.js.
mado/               窓 Mado: index.html (game), words.js (lessons), art.js (all SVG art: room, views, buddies).
tools/build-strokes.py  Rebuilds kanji-draw/strokes.js after adding kanji to kanji/data.js.
manifest.webmanifest + icons/   Lets phones install the site as an app (home-screen icon).
LICENSE             PolyForm Noncommercial 1.0.0 (free to use/change, no selling).
```
Each game is one self-contained page. New games get their own folder and a card on `index.html`.

## How every game works (keep this pattern)
- **Three screens** in one page: `setup` → `play` → `end`. Toggle with the `hidden` attribute.
- **Setup**: pick what to train (script / level / chapters), answer type, and length
  (`One round` = every item once then a score; `Endless` = spaced repetition, never ends).
  Shows an "at a glance" heat map of everything in the current set.
- **Play**: only the big character, a thin progress bar, a one-line note and **4 answer buttons**.
  Nothing else. Fills the visible screen: character centered, buttons at the bottom.
  Keys 1–4 also answer. Right answer turns green; a wrong pick turns red.
  After answering, the note says if it was missed last time ("missed it last time, not now" / "missed again").
- **End**: score, "got right this time" (was wrong before), "missed", Play again,
  "Practice only the missed ones", heat map of the set.
- Wrong options come from the same pool and must never equal the correct answer
  (some kanji share readings, e.g. 火/日 → ひ).

## Saved data (per game, own `localStorage` key: `kana-trainer-v1`, `kanji-trainer-v1`)
Per character: `{ box 0–5, right, wrong, lastResult: 'right'|'wrong', lastSeen: ms }`.
Right answer → box +1 (max 5). Wrong → box 0. Settings and last round score are saved too.
Drawing uses its own key `kanji-draw-v1` (drawing is a separate skill). Don't rename keys or change the shape without migrating old data.

## Drawing game rules
- Prompt shows meaning + reading; you draw from memory. Hanzi Writer checks each stroke and its order.
- Right = finished with at most 1 wrong stroke and no Hint / Show me.
- Hint is press-and-hold: a quick tap is a very faint flash that fades at once (~150 ms); holding darkens it to full over 1.5 s; after a hold it stays briefly, then fades.
- "Faded guide" setting: Never / When cold (new or heat step 0–1) / Always.
- Stroke data and the library have their own licenses (see README); keep them in `kanji-draw/`.

## Mado (窓) rules — a different style on purpose
- No English in the game itself. Words are taught by picture + kana + the phone's Japanese voice.
  The voice reads a hidden `say` (kanji) only for words of 2+ kanji (時計); single kanji are misread alone (魚 → うお), so they stay kana. Kanji games speak a whole word (食べる), not a bare reading.
- A room with a window: the view is Tokyo (default, standard Japanese) or Osaka (Kansai words like おおきに, あかん, なんぼ).
  Words with a Kansai form have `osaka: {kana, romaji}` in words.js; progress is keyed by the Tokyo kana.
- The window shows **Japan's time (JST)** and the **real weather** of the chosen city (Open-Meteo, free, no key, cached 20 min,
  WMO code → clear/cloudy/rain/snow/fog/storm). Previews: `?time=night`, `?weather=rain`.
- Life outside (art.js, animated by CSS): drifting clouds, tiny local birds (Tokyo: crows, sparrows; Osaka: black kite, grey heron),
  rain/snow/fog/lightning. Only the tree and buddy layers are redrawn during play, so animations never restart.
- The buddy (kabutomushi, temari, hotaru) is only a skin and never changes. Add one in BUDDIES (art.js).
- **Progress is the tree** outside the window. It grows slowly: each word adds (box/5)², and boxes 4–5 need reviews days apart.
  Being away never shrinks it; it goes "quiet" (fewer, paler leaves) for up to 14 days, and wakes when you play.
- **One continuous flow, no lessons.** Each turn picks: a word missed 2 turns ago → (warm-up after >2 days away) →
  a new word when `pace` turns have passed and fewer than 4 words are shaky → a word met only in silence, replayed with
  the voice → otherwise the weakest word that's ready (spaced repetition).
- **Pace** (turns between new words, 4–12) adapts every 5 turns, aiming at ~85% right. Pictures per question: 2–4 by accuracy.
- **Gentle memory**: each word stores heard/silent (sound on/off), slow answers (>6 s), lastOk. A right answer moves a word up
  only if it was due and not slow. A miss drops it 2 boxes, never to zero, and brings it back soon. Never says "wrong".
- The 📓 notebook shows soft notes (tree, words met, pace, words met in silence, words ready, slow ones). No scores.
- Saved under `mado-v2` (first version's `mado-v1` is migrated on load).
- **Hiragana as seasoning** (plan, step by step, mixed into the same flow, never as lessons):
  1. done: the bubble lights each syllable (mora) in time with the voice (`lightSyllables`, ~180 ms per mora; small ゃゅょ join the kana before them).
  2. next: break a known word into tiles (り・ん・ご) and tap them in order.
  3. then: "which word starts with り?"
  4. then: read a kana word with no voice, pick the picture. Kana exercises appear rarely at first, more as words settle; per-kana memory.
- **Words (M1, ~130)** live in `mado/words.js` as themed clusters in teaching order (see the header comment for fields).
  Kinds: `art` (picture), `count` (code draws n apples), `pos` (code places an apple on/under/in/beside a box).
  Wrong options are always the same kind. Words without a painted picture fall back to their emoji.
  `mado/listen.html` = listen check: play every word with the phone voice and flag wrong ones. Plan: ~1000 words in milestones M1–M4.
- Ideas: things you learned appearing in the window (a cat on the roof after ねこ), seasons, real illustrations.

## Heat map rules (decided with the user — keep them)
- 5 steps, classes `l0`–`l4` in `shared/style.css`:
  dark red `#7f1d1d` (weakest) → red `#ef4444` → orange `#f97316` → yellow `#facc15` → green `#22c55e` (freshest).
- Strength = half accuracy + half box. Then it **loses one step per full day** since last seen,
  so after 4 days without practice it's at dark red. Unseen = faded.

## Working with the user
- He talks by voice and is usually doing something else (often gaming). Keep replies short and plain, no hype.
- Do what he asked, nothing extra. If a request is unclear (e.g. "too much space"), **measure / check first**,
  then change only that. Never change sizes or design he didn't ask about.
- Don't guess facts. If unsure, say so or look it up.
- Code must stay readable: short comments explaining *why*, clear names, no clever tricks.
- Test every change in a headless browser (Playwright) at phone sizes (e.g. iPhone 13, Pixel 7)
  and desktop before pushing: no console errors, a full round plays through.
- Commit with a clear message and push to `main`; Pages redeploys in 1–2 minutes.

## Ideas he mentioned (not built yet)
- Kanji N4 and N3 data (buttons exist, marked "soon"; add to `kanji/data.js`).
- A flick-keyboard game (Japanese phone keyboard feel: tap and drag for a/i/u/e/o, with dakuten/handakuten). Minimal.
- Kanji currently use one beginner reading each; multiple readings could come later.

## The handheld is the app (Joe, 2026-12-19)
- The handheld device is the whole application. Every tool is a cartridge of
  the device: kana, kanji, kanji-draw (Kanji Writer) and Mado — Mado is one
  little game of the device, not a separate site.
- Root `index.html` is the console home screen: cream shell, light analog
  pad with subtle D-pad cross, A red / B yellow / C teal / D blue diamond,
  navy SELECT/START, vertical (screen top, controls below) and horizontal
  (screen middle, controls at sides), matching the approved mockup.
  Cartridges are selectable by touch, analog pad and ABCD.
- `shared/handheld.css` + `shared/handheld.js` shell the home screen and
  each tool page: existing content is wrapped into the device screen
  untouched (logic/state/ids preserved). Controls: pad moves the focus
  ring, A/START confirms, B back, C/D cycle focus, SELECT = home.
  Keyboard: arrows, A B C D, Enter, Escape. New tools get the shell by
  linking both shared files (script last in body) and a cartridge card.
- Mado keeps its own shell (same design) and its pixel-art presentation;
  do not double-shell it.
- Device/app name and logo: **ポケット (Poketo, pocket)**, printed on the
  cream shell in both orientations, home title and manifest. Everything is
  Poketo (Joe, 2026-12-19). 遅咲き (osozaki, late blooming / late bloomer)
  is documented as the late-bloom concept/name candidate, not printed.

## Mado: the mockup is the product (Joe, 2026-12-19) — old ideas abandoned
- Abandon the old ideas. Mado evolved; Mado is something else now. The approved
  handheld mockups (90s pixel-art room, green pictogram character, crisp
  high-definition kana cards, cream handheld, light analog pad, A red / B yellow /
  C teal / D blue diamond, SELECT/START) ARE the project. Do not preserve or
  revive the picturebook painted presentation as a fallback identity; old
  art/theme code may remain in the repo unused, but the live experience is the
  mockup. Joe called the picturebook-in-a-shell version "horrível".
- Spirit of the thing: exploring the environment with the child, walking through
  the house, seeing things. Cards are there to help, but the environment is
  released as if born without names on things: unnamed world first, names arrive
  through encounter and cards. It does not need to be the house first, does not
  need to be anything fixed.
- Environments are regulatable; each scene has a purpose; scenes can have
  different sizes depending on purpose; everything mutable and administrable.
  Scene = purpose-sized place, not a fixed room template.

## Mado capítulo 2 (beginning arc, in progress)
- First time is a silent toy table: no written text, tap a buddy to bring it forward,
  tap again to confirm (`buddyDecided`); tap the table to put it back unsaved.
  Then the two windows, same way. The ceremony only makes clear that a choice is
  being made now — decided is not locked (Joe, 2026-12-19): settings offer all
  three buddies and both windows, changeable any time. A buddy saved before the
  ceremony counts as decided.
- Syllable cards appear under a new word in voice rhythm (tap one to hear that mora);
  voiced kana show their plain base small above (こ → ご): dakuten/handakuten arrive
  later in the arc as a transformation of a known card, not as a separate alphabet.
- Greetings are a ritual tied to Japan's real hour (おはよう/こんにちは/こんばんは/
  おやすみなさい late at night), shown in the bubble on the idle room.
- Hard-to-draw concepts are acted by a green gender-neutral pictogram person
  (`person()` in mado/index.html, bathroom-sign figure; other colors for other people):
  ごめん (bow), りんごをたべる (を), onomatopoeia (ぱちぱち etc.), twin cards をヲ・ぢヂ・づヅ.
- Katakana gaps close with drawable loanwords in the existing clusters (イルカ, オレンジ…).
  A kana does not need to start its carrier word; it can appear inside any word
  (みかん = mi-ka-n) — Joe's rule, applies to all kana. ユ resolved that way:
  メニュー (me-nyu-u, table cluster). Katakana basic is now 46/46.
- Done in this slice: zero-text selection ceremony (decided, not locked), syllable cards, greeting ritual,
  pictogram scenes (ごめん, を, onomatopoeia, twins), katakana levy, dakuten-as-transformation.
- Done next: handheld shell (vertical/horizontal, analog pad with D-pad cross,
  A B C D diamond wired to cards, SELECT=notebook, START=play/back, L/R rotate the
  room through 4 fixed angles; pixelated world art, crisp kana cards) and the
  kana-sequence curriculum (`KANA_SEQ`/`newWord`: next kana picks the next word,
  themes mixed, i+1), per-kana metrics (`state.kana`), card exercises in the flow
  for box-3+ words rotating build / starts-with / read-without-voice / confusable
  contrast. First words now arrive あめ → いぬ → うみ (あ・い・う), not by cluster.
- Next slice: scene-graph JSON + map nodes (room first), lateral-tool unlocks by
  mastery; pixel-art pictures for new words (emoji fallback until then, cards stay crisp).
- How to test: serve the repo root (`python3 -m http.server`), open `mado/` headless
  (Playwright) at phone (390×844) and desktop (1280×800). New profile: desk text is empty,
  3 toys; tap one (comes forward), tap the table (nothing saved in `mado-v2`), tap twice
  (buddy + `buddyDecided` saved), pick a window the same way, greeting bubble shows.
  Gear offers buddy/window swap (decided, not locked). Play: new word shows syllable cards under the picture
  (り・ん・ご, with こ small above ご). No page errors (font/weather network failures
  in a sandbox are not code errors). Existing `mado-v2` state must load unchanged.
- Adversarial review (2026-12-19, aggressive user + malicious user via UI/state):
  saved state is sanitized on load (`cleanState`/`cleanWord`) — unknown buddy/home,
  markup in `pace` (was notebook XSS), string `box` (NaN growth → tree stack overflow),
  non-array `recent` (flow crash) and array `words` (progress silently unsaved) all
  degrade to defaults. Play double-tap cannot start parallel flows (`inFlow` guard);
  a new word is saved when met, not only after answering; reset confirm ignores a
  frantic double-tap (<700 ms) and the armed state expires in 4 s. Chaos clicking,
  drag, rotate, reload mid-selection/confirmation, back/forward, quota exhaustion,
  weather-cache and `?time`/`?weather` markup: no stuck state.
- License audit (2026-12-19): Open-Meteo attribution (CC BY 4.0) now in settings +
  README; Google Fonts (Zen Maru Gothic, Klee One, Inter — SIL OFL) listed in README.
  Art provenance (answered by Joe, 2026-12-19): the picturebook art in `themes/` is
  AI-generated (by Astra, as far as he recalls), by various models — Anthropic,
  OpenAI, Meta, etc. — curated/selected for the project. Recorded in README; never
  claim human authorship. AI-generated art may have weak/no copyright protection in
  some jurisdictions, which is why provenance is stated plainly.
  Arphic stroke-data formalities: low risk, note only.

## Mado — full design (Joe, 2026-12-19; "receita perfeita", art direction approved, do not change the art)
- **Mado is the app/entry**, not one game among others. The room is the first scene;
  lateral tools unlock by mastery demonstrated inside Mado: first the initial cards,
  then the kana trainer ("a new game: kana symbols"), then kanji — only kanji from
  words already lived in Mado. Unlock by mastery, never by time/streak. Shared
  progress/metrics between Mado and the trainers; adaptive pace so fast learners
  arrive fast. No streaks/scores/leaderboards; errors gentle, never reset progress,
  but always show the right form and invite another try.
- **Deterministic director + scene graph JSON, no free text.** A state machine picks
  scenes from a written/reviewed JSON graph; input is tap/card only. Reasons:
  economic (zero cost per user, no server/API) and child safety (finite, auditable
  set of lines; generative AI can expose a child if it defects). Own JSON graph
  preferred over Ink/Yarn/RiveScript (no new language for agents, easy handoff).
- **Scene nodes on a travelable map** (open-world/dungeon-crawler feel): scenes lead
  to scenes; you stay in a scene and it adapts to what you learn and forget
  (memory across days). New scenes unlock as map nodes; growth = adding a node,
  not inflating one graph. Each node is a place (the room is first) with its own
  scene repertoire; lateral tools (kana, kanji) are nodes unlocked on the map.
- **Future free-text chatbot layer, not now:** one day talking with the chatbot in
  free text. The deterministic core is not disposable — it becomes the closed
  vocabulary, metrics, scenes and safe layer a later chatbot (rules/RiveScript or a
  contained model) answers inside of, within the known world. Build nothing now
  that blocks that layer; build none of it now.
- **Handheld UI:** the phone becomes a classic Japanese handheld, fullscreen,
  vertical (screen on top, controls below) and horizontal (screen in the middle,
  controls at the sides). Left: fixed round analog pad with a subtle D-pad cross
  (D-pad face, analog behavior; the region around it accepts the touch). Right:
  big A B C D buttons in a diamond, one per card. Bottom: SELECT and START.
  L/R rotate the diorama (below).
- **Art:** 90s handheld 2D pixel-art world, limited palette; kana text/cards in
  crisp hi-res, deliberate contrast with the pixelated world (art direction and
  legibility at once). Isometric diorama with 4 fixed angles, rotated by L/R.
  The little green gender-neutral pictogram person walks the 2D node world;
  other people other colors (color taught in-scene, not as a palette list).
  Mascot ceremony marks that a choice is being made now; menu can change it.
- **Curriculum:** kana sequence drives next-word choice (invisible curriculum),
  themes mixed (semantic sets presented together interfere; scenes/themes mixed
  do not), per-kana metrics, confusable kana contrasted directly (ぬ/め, る/ろ,
  シ/ツ, ソ/ン). Dakuten/handakuten later in chapter 1 as transformation.
  Evidence notes live with Joe (`mado-evidencias-pesquisa.md`): spaced retrieval
  and dual coding are the strong mechanisms; streak removal costs retention and
  the greeting ritual is the non-punitive reason to return.

## ART: BITMAP ONLY — use the mockup itself (Joe, 2026-12-19, urgent)
Joe's verdict on the CSS/SVG shell: horrible, nothing like the mockup.
**No SVG/vector/CSS-drawn art. No generating new art to redo what exists.**
The approved mockup images ARE the art: slice them into layers in `assets/`
(shell-h.jpg / shell-v.jpg = mockup with screen blacked; room-day.jpg =
crop of the mockup's screen, room-night = darkened/blue-shifted same crop;
pad-*.png / btn-*-*.png = button/analog sprites cropped from the mockup for
press scale/translate and analog tilt). Live content sits inside the screen
rectangle (percentages in shared/handheld.css + mado/index.html); controls
are transparent hotspots over the bitmap buttons. CSS is layout, hotspots,
and crisp kana text cards only. Verify visually with headless Chromium
screenshots against the mockup before reporting done — never syntax alone.

## Recovered images (2026-12-20)
The 14 Poketo bitmap layers (shell-h/v, room-day/night, pad-h/v, btn-a/b/c/d-h/v)
exist in the app only as base64 data URIs in `assets/bitmaps.css`, because the
agent push route is UTF-8-only (binary rejected, no git credentials). At Joe's
request they were extracted back out and stored in `recovered-images/` as
`<name>.b64` text files, byte-identical to the data URIs, with a README there
explaining the history and the decode command. If you gain a binary-capable
push route, commit the decoded image files into `recovered-images/` and remove
the `.b64` versions.
