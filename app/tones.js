// Romanian's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Romanian builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Romanian, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'ul', title: "The is an ending: ul", note: "A comes in front: un. The goes on the end: ul. English can’t do it, and neither can Italian or Spanish.",
      words: [W("un tren", "a train"), W("trenul", "the train"), W("un magazin", "a shop"), W("magazinul", "the shop"), W("un oraș", "a city"), W("orașul", "the city")] },
    { key: 'a', title: "The is an ending: a", note: "Feminine words end in ă, and the ă turns into a. A is o.",
      words: [W("o casă", "a house"), W("casa", "the house"), W("o fată", "a girl"), W("fata", "the girl"), W("o cameră", "a room"), W("camera", "the room")] },
    { key: 'le', title: "The, when it ends in e", note: "Masculine words in e take le, feminine ones a.",
      words: [W("un câine", "a dog"), W("câinele", "the dog"), W("un frate", "a brother"), W("fratele", "the brother"), W("o carte", "a book"), W("cartea", "the book")] },
    { key: 'many', title: "More than one", note: "Masculine words take a whispered i. Feminine words take e or i. Things that are masculine alone and feminine in company take uri or e.",
      words: [W("un an", "a year"), W("doi ani", "two years"), W("o casă", "a house"), W("două case", "two houses"), W("un tren", "a train"), W("două trenuri", "two trains")] },
    { key: 'inside', title: "Words that change inside", note: "When an ending comes, the middle of the word often moves with it. You learn these by ear.",
      words: [W("noapte", "a night"), W("nopți", "nights"), W("seară", "an evening"), W("seri", "evenings"), W("student", "a student"), W("studenți", "students")] },
    { key: 'who', title: "Who does it", note: "The ending of the verb says who, so I and you are usually left out.",
      words: [W("vorbesc", "I speak"), W("vorbești", "you speak"), W("vorbește", "he or she speaks"), W("vorbim", "we speak"), W("vorbiți", "you all speak; you speak, politely")] },
    { key: 'sa', title: "The little word să", note: "After want, can and must comes să, and then the verb with its own ending.",
      words: [W("vreau să merg", "I want to go"), W("vrei să mergi", "you want to go"), W("pot să plătesc", "I can pay"), W("trebuie să plec", "I must leave")] },
    { key: 'past', title: "Yesterday", note: "I have, you have, and one form of the verb for everyone. It is the only past you need for conversation.",
      words: [W("mănânc", "I eat"), W("am mâncat", "I ate"), W("ai mâncat", "you ate"), W("a mâncat", "he or she ate"), W("lucrez", "I work"), W("am lucrat", "I worked")] },
    { key: 'future', title: "Tomorrow", note: "Put o să in front of the verb.",
      words: [W("merg", "I go"), W("o să merg", "I’m going to go"), W("plouă", "it rains"), W("o să plouă", "it’s going to rain")] },
    { key: 'adj', title: "Words that describe", note: "They come after the thing, and match it.",
      words: [W("un om bun", "a good man"), W("o cafea bună", "a good coffee"), W("oameni buni", "good people"), W("un parc frumos", "a beautiful park"), W("o seară frumoasă", "a beautiful evening")] },
    { key: 'my', title: "My", note: "My comes after the thing with its the: the brother my. Four forms.",
      words: [W("fratele meu", "my brother"), W("sora mea", "my sister"), W("părinții mei", "my parents"), W("cărțile mele", "my books")] },
    { key: 'no', title: "Saying no", note: "Put nu in front. In front of am it often shrinks to n.",
      words: [W("știu", "I know"), W("nu știu", "I don’t know"), W("am timp", "I have time"), W("nu am timp", "I don’t have time"), W("n-am timp", "I don’t have time (quick)")] },
    { key: 'mie', title: "To me it is", note: "Hunger, thirst, cold and pleasure happen to you in Romanian.",
      words: [W("mi-e foame", "I’m hungry"), W("ți-e foame", "you’re hungry"), W("îmi place", "I like it"), W("îți place", "you like it")] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'aa-1', kind: 'aa', title: "a or ă", words: [W("casa", "the house"), W("casă", "a house")] },
    { key: 'aa-2', kind: 'aa', title: "a or ă", words: [W("masa", "the table"), W("masă", "a table")] },
    { key: 'aa-3', kind: 'aa', title: "a or ă", words: [W("var", "whitewash, lime"), W("văr", "a cousin")] },
    { key: 'ih-1', kind: 'ih', title: "â or i", words: [W("râd", "I laugh"), W("rid", "a wrinkle")] },
    { key: 'ih-2', kind: 'ih', title: "â or i", words: [W("vânt", "wind"), W("vin", "wine")] },
    { key: 'ih-3', kind: 'ih', title: "â or ă", words: [W("râu", "a river"), W("rău", "bad")] },
    { key: 'tail-1', kind: 'tail', title: "s or ș", words: [W("pas", "a step"), W("pași", "steps")] },
    { key: 'tail-2', kind: 'tail', title: "s or ș", words: [W("cos", "I sew"), W("coș", "a basket")] },
    { key: 'tail-3', kind: 'tail', title: "t or ț", words: [W("tare", "strong; loud"), W("țară", "a country")] },
    { key: 'tail-4', kind: 'tail', title: "t or ț", words: [W("rată", "an instalment"), W("rață", "a duck")] },
    { key: 'whisper-1', kind: 'whisper', title: "one or many", words: [W("pom", "a fruit tree"), W("pomi", "fruit trees")] },
    { key: 'whisper-2', kind: 'whisper', title: "one or many", words: [W("an", "a year"), W("ani", "years")] },
    { key: 'whisper-3', kind: 'whisper', title: "one or many", words: [W("lup", "a wolf"), W("lupi", "wolves")] },
    { key: 'ch-1', kind: 'ch', title: "ce or che", words: [W("ceai", "tea"), W("chei", "keys")] },
    { key: 'ch-2', kind: 'ch', title: "ge or ghe", words: [W("ger", "frost"), W("gheață", "ice")] },
  ];
  const KINDS = {"aa": "a or ă", "ih": "â and its neighbours", "tail": "s or ș, t or ț", "whisper": "with or without the whispered i", "ch": "ce or che"};

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
