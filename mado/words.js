// Lessons for 窓 (Mado). No English anywhere: each word is a kana word + a picture.
// A word may have an `osaka` form: it's used when the home is Osaka (Kansai speech).
// `say` is a hidden version for the voice only (never shown), written in kanji so the voice uses the
// word's real pitch accent. Only for words of 2+ kanji (時計, 鉛筆): a single kanji alone can be read
// the wrong way by the phone's voice (魚 came out as うお instead of さかな), so those stay in kana.
// Lessons unlock in order; each needs the one before it.

window.MADO_LESSONS = [
  { id: 'food', words: [
    { kana: 'りんご', romaji: 'ringo', pic: '🍎' },
    { kana: 'みかん', romaji: 'mikan', pic: '🍊' },
    { kana: 'バナナ', romaji: 'banana', pic: '🍌' },
    { kana: 'パン', romaji: 'pan', pic: '🍞' },
    { kana: 'おにぎり', romaji: 'onigiri', pic: '🍙' },
  ]},
  { id: 'animals', words: [
    { kana: 'いぬ', romaji: 'inu', pic: '🐕' },
    { kana: 'ねこ', romaji: 'neko', pic: '🐈' },
    { kana: 'とり', romaji: 'tori', pic: '🐦' },
    { kana: 'さかな', romaji: 'sakana', pic: '🐟' },
    { kana: 'かめ', romaji: 'kame', pic: '🐢' },
  ]},
  { id: 'window', words: [
    { kana: 'あめ', romaji: 'ame', pic: '🌧️' },
    { kana: 'ゆき', romaji: 'yuki', pic: '❄️' },
    { kana: 'たいよう', say: '太陽', romaji: 'taiyō', pic: '☀️' },
    { kana: 'つき', romaji: 'tsuki', pic: '🌙' },
    { kana: 'はな', romaji: 'hana', pic: '🌸' },
  ]},
  { id: 'desk', words: [
    { kana: 'ほん', romaji: 'hon', pic: '📖' },
    { kana: 'えんぴつ', say: '鉛筆', romaji: 'enpitsu', pic: '✏️' },
    { kana: 'かさ', romaji: 'kasa', pic: '☂️' },
    { kana: 'かぎ', romaji: 'kagi', pic: '🔑' },
    { kana: 'とけい', say: '時計', romaji: 'tokei', pic: '⏰' },
  ]},
  { id: 'colors', words: [
    { kana: 'あか', romaji: 'aka', pic: '🟥' },
    { kana: 'あお', romaji: 'ao', pic: '🟦' },
    { kana: 'きいろ', say: '黄色', romaji: 'kiiro', pic: '🟨' },
    { kana: 'しろ', romaji: 'shiro', pic: '⬜' },
    { kana: 'くろ', romaji: 'kuro', pic: '⬛' },
  ]},
  // Everyday words where Tokyo and Osaka speech differ.
  { id: 'talk', words: [
    { kana: 'ありがとう', romaji: 'arigatō', pic: '🙏', osaka: { kana: 'おおきに', romaji: 'ōkini' } },
    { kana: 'だめ', say: '駄目', romaji: 'dame', pic: '🙅', osaka: { kana: 'あかん', romaji: 'akan' } },
    { kana: 'いくら？', romaji: 'ikura?', pic: '💴', osaka: { kana: 'なんぼ？', romaji: 'nanbo?' } },
    { kana: 'とても', romaji: 'totemo', pic: '💯', osaka: { kana: 'めっちゃ', romaji: 'meccha' } },
    { kana: 'こんにちは', romaji: 'konnichiwa', pic: '👋' },
  ]},
];
