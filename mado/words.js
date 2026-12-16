// Lessons for 窓 (Mado). No English anywhere: each word is a kana word + a picture.
// A word may have an `osaka` form: it's used when the home is Osaka (Kansai speech).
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
    { kana: 'たいよう', romaji: 'taiyō', pic: '☀️' },
    { kana: 'つき', romaji: 'tsuki', pic: '🌙' },
    { kana: 'はな', romaji: 'hana', pic: '🌸' },
  ]},
  { id: 'desk', words: [
    { kana: 'ほん', romaji: 'hon', pic: '📖' },
    { kana: 'えんぴつ', romaji: 'enpitsu', pic: '✏️' },
    { kana: 'かさ', romaji: 'kasa', pic: '☂️' },
    { kana: 'かぎ', romaji: 'kagi', pic: '🔑' },
    { kana: 'とけい', romaji: 'tokei', pic: '⏰' },
  ]},
  { id: 'colors', words: [
    { kana: 'あか', romaji: 'aka', pic: '🟥' },
    { kana: 'あお', romaji: 'ao', pic: '🟦' },
    { kana: 'きいろ', romaji: 'kiiro', pic: '🟨' },
    { kana: 'しろ', romaji: 'shiro', pic: '⬜' },
    { kana: 'くろ', romaji: 'kuro', pic: '⬛' },
  ]},
  // Everyday words where Tokyo and Osaka speech differ.
  { id: 'talk', words: [
    { kana: 'ありがとう', romaji: 'arigatō', pic: '🙏', osaka: { kana: 'おおきに', romaji: 'ōkini' } },
    { kana: 'だめ', romaji: 'dame', pic: '🙅', osaka: { kana: 'あかん', romaji: 'akan' } },
    { kana: 'いくら？', romaji: 'ikura?', pic: '💴', osaka: { kana: 'なんぼ？', romaji: 'nanbo?' } },
    { kana: 'とても', romaji: 'totemo', pic: '💯', osaka: { kana: 'めっちゃ', romaji: 'meccha' } },
    { kana: 'こんにちは', romaji: 'konnichiwa', pic: '👋' },
  ]},
];
