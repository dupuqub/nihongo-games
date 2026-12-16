// Kanji sets by JLPT level, split into themed chapters.
// Each kanji: [kanji, reading in hiragana, meaning].
// The reading is the most common one for a beginner. Words that need extra
// kana (okurigana) show the full word in the meaning, e.g. 食 → た, "eat (食べる)".
// Official JLPT lists aren't published, so this follows the usual community N5 list.

window.KANJI_LEVELS = {
  N5: [
    { name: 'Numbers 1–10', kanji: [
      ['一','いち','one'],['二','に','two'],['三','さん','three'],['四','よん','four'],['五','ご','five'],
      ['六','ろく','six'],['七','なな','seven'],['八','はち','eight'],['九','きゅう','nine'],['十','じゅう','ten'],
    ]},
    { name: 'Big numbers & money', kanji: [
      ['百','ひゃく','hundred'],['千','せん','thousand'],['万','まん','ten thousand'],['円','えん','yen, circle'],
      ['半','はん','half'],['何','なに','what'],['金','かね','money, gold'],
    ]},
    { name: 'Days & time', kanji: [
      ['日','にち','day, sun'],['月','つき','moon, month'],['火','ひ','fire'],['水','みず','water'],['木','き','tree'],
      ['土','つち','soil, earth'],['年','ねん','year'],['時','じ','hour, o\'clock'],['分','ふん','minute'],['週','しゅう','week'],
    ]},
    { name: 'Before & after', kanji: [
      ['今','いま','now'],['午','ご','noon'],['前','まえ','before, front'],['後','あと','after, behind'],
      ['先','さき','ahead, previous'],['間','あいだ','between, interval'],['毎','まい','every'],
    ]},
    { name: 'People', kanji: [
      ['人','ひと','person'],['男','おとこ','man'],['女','おんな','woman'],['子','こ','child'],['父','ちち','father'],
      ['母','はは','mother'],['友','とも','friend'],['名','な','name'],['生','せい','life, student (学生)'],['学','がく','study, learning'],
    ]},
    { name: 'Body', kanji: [
      ['口','くち','mouth'],['目','め','eye'],['耳','みみ','ear'],['手','て','hand'],['足','あし','foot, leg'],
    ]},
    { name: 'Nature', kanji: [
      ['山','やま','mountain'],['川','かわ','river'],['天','てん','heaven, sky'],['気','き','spirit, air (天気)'],
      ['雨','あめ','rain'],['空','そら','sky'],['花','はな','flower'],['電','でん','electricity'],
    ]},
    { name: 'Directions', kanji: [
      ['上','うえ','up, above'],['下','した','down, below'],['中','なか','inside, middle'],['右','みぎ','right'],['左','ひだり','left'],
      ['東','ひがし','east'],['西','にし','west'],['南','みなみ','south'],['北','きた','north'],['外','そと','outside'],
    ]},
    { name: 'Describing things', kanji: [
      ['大','おお','big (大きい)'],['小','ちい','small (小さい)'],['高','たか','tall, expensive (高い)'],['長','なが','long (長い)'],
      ['新','あたら','new (新しい)'],['古','ふる','old (古い)'],['白','しろ','white'],['安','やす','cheap (安い)'],
      ['多','おお','many (多い)'],['少','すこ','a little (少し)'],
    ]},
    { name: 'Actions', kanji: [
      ['行','い','go (行く)'],['来','く','come (来る)'],['食','た','eat (食べる)'],['飲','の','drink (飲む)'],
      ['見','み','see (見る)'],['聞','き','hear, ask (聞く)'],['言','い','say (言う)'],['読','よ','read (読む)'],
      ['書','か','write (書く)'],['話','はな','speak (話す)'],['買','か','buy (買う)'],['休','やす','rest (休む)'],
      ['出','で','go out (出る)'],['入','はい','enter (入る)'],['立','た','stand (立つ)'],['会','あ','meet (会う)'],
    ]},
    { name: 'Places & things', kanji: [
      ['国','くに','country'],['校','こう','school (学校)'],['本','ほん','book, origin'],['車','くるま','car'],
      ['道','みち','road, way'],['店','みせ','shop'],['駅','えき','station'],['社','しゃ','company (会社)'],['語','ご','language (日本語)'],
    ]},
  ],
  N4: null, // coming next
  N3: null,
};
