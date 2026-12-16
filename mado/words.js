// Lessons for 窓 (Mado). No English anywhere: each word is a kana word + a picture.
// A word may have an `osaka` form: it's used when the home is Osaka (Kansai speech).
// `say` is a hidden version for the voice only (never shown): written in kanji, the phone's voice
// knows which word it is and uses its real pitch accent, e.g. 雨 (rain) vs 飴 (candy) for あめ.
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
    { kana: 'いぬ', say: '犬', romaji: 'inu', pic: '🐕' },
    { kana: 'ねこ', say: '猫', romaji: 'neko', pic: '🐈' },
    { kana: 'とり', say: '鳥', romaji: 'tori', pic: '🐦' },
    { kana: 'さかな', say: '魚', romaji: 'sakana', pic: '🐟' },
    { kana: 'かめ', say: '亀', romaji: 'kame', pic: '🐢' },
  ]},
  { id: 'window', words: [
    { kana: 'あめ', say: '雨', romaji: 'ame', pic: '🌧️' },
    { kana: 'ゆき', say: '雪', romaji: 'yuki', pic: '❄️' },
    { kana: 'たいよう', say: '太陽', romaji: 'taiyō', pic: '☀️' },
    { kana: 'つき', say: '月', romaji: 'tsuki', pic: '🌙' },
    { kana: 'はな', say: '花', romaji: 'hana', pic: '🌸' },
  ]},
  { id: 'desk', words: [
    { kana: 'ほん', say: '本', romaji: 'hon', pic: '📖' },
    { kana: 'えんぴつ', say: '鉛筆', romaji: 'enpitsu', pic: '✏️' },
    { kana: 'かさ', say: '傘', romaji: 'kasa', pic: '☂️' },
    { kana: 'かぎ', say: '鍵', romaji: 'kagi', pic: '🔑' },
    { kana: 'とけい', say: '時計', romaji: 'tokei', pic: '⏰' },
  ]},
  { id: 'colors', words: [
    { kana: 'あか', say: '赤', romaji: 'aka', pic: '🟥' },
    { kana: 'あお', say: '青', romaji: 'ao', pic: '🟦' },
    { kana: 'きいろ', say: '黄色', romaji: 'kiiro', pic: '🟨' },
    { kana: 'しろ', say: '白', romaji: 'shiro', pic: '⬜' },
    { kana: 'くろ', say: '黒', romaji: 'kuro', pic: '⬛' },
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
