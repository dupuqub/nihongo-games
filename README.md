# Nihongo games

Small games for learning Japanese. Static site for GitHub Pages; progress is saved in localStorage.

- `kana/` – katakana/hiragana trainer with spaced repetition.
- `kanji/` – JLPT kanji trainer (N5 for now), by chapter. Data in `kanji/data.js`.
- `kanji-draw/` – draw kanji from memory, checked stroke by stroke.
- `mado/` – 窓: learn words like a child, with no English. A buddy on your windowsill (Tokyo or Osaka) names things and grows as you learn.
- `shared/style.css` – look shared by every game.

Working on it with an AI agent? Start with `AGENTS.md`.

## License

PolyForm Noncommercial 1.0.0: free to use, copy and change, but not for commercial purposes. See LICENSE.

## Third-party parts

- `kanji-draw/vendor/hanzi-writer.min.js` – [Hanzi Writer](https://github.com/chanind/hanzi-writer) 3.7.3, MIT License (`kanji-draw/vendor/LICENSE-hanzi-writer.txt`).
- `kanji-draw/strokes.js` – stroke data from [animCJK](https://github.com/parsimonhi/animCJK), derived from Arphic fonts, under the Arphic Public License (`kanji-draw/LICENSE-strokes.txt`). Not covered by this repo's PolyForm license.
- Weather in Mado: [Weather data by Open-Meteo.com](https://open-meteo.com/), CC BY 4.0.
- Fonts from Google Fonts, SIL Open Font License: Zen Maru Gothic and Klee One (Mado), Inter (shared pages).
- Picturebook artwork (`themes/`): AI-generated, by various models (Anthropic, OpenAI, Meta, etc.), curated and selected for this project. It is not human-authored; AI-generated art may have weak or no copyright protection in some jurisdictions, which is why its provenance is stated plainly here.
