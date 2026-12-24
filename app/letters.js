// Romanian sounds and spelling, for the Sounds tab. The alphabet has five extra letters (ă, â, î, ș, ț), c and g
// go soft before e and i, and a last i is often only whispered. Each card teaches a sound.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Romanian voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'new', title: "Sounds 1 · The five extra letters",
        items: [
          S("a-hook", 'vowel', "ă", "casă", "uh", "A with a bowl on top is a plain uh, like the a of about: casă, a house", ex("Sunt acasă.", "I'm at home.")),
          S("a-hat", 'vowel', "â, î", "pâine", "î", "One sound with two spellings: î at the start or end of a word, â inside it. Say oo, keep the tongue there, and pull the lips back into a smile", ex("În pâine.", "In the bread."), ["â", "î"]),
          S("sh", 'cons', "ș", "șase", "sh", "S with a tail is sh, as in ship", ex("Șase și șapte.", "Six and seven.")),
          S("ts", 'cons', "ț", "țară", "ts", "T with a tail is ts, as in pizza: țară, a country", ex("Trei bilete, mulțumesc.", "Three tickets, thanks.")),
        ],
      },
      {
        key: 'ci', title: "Sounds 2 · C and G",
        items: [
          S("ci", 'cons', "ci, ce", "ceai", "ch", "C in front of e or i is ch, as in church, just as in Italian", ex("Un ceai, vă rog.", "A tea, please."), ["ce", "ci"]),
          S("gi", 'cons', "gi, ge", "geacă", "j", "G in front of e or i is the j of jam", ex("Caut o geacă.", "I'm looking for a jacket."), ["ge", "gi"]),
          S("chi", 'cons', "chi, che", "cheie", "k", "An h keeps the c hard: chi is kee and che is keh, as in cheie, a key", ex("Unde e cheia?", "Where is the key?"), ["che", "chi"]),
          S("ghi", 'cons', "ghi, ghe", "ghid", "g", "The same with g: ghi is the gi of give", ex("Un ghid bun.", "A good guide."), ["ghe", "ghi"]),
          S("j", 'cons', "j", "jos", "zh", "J is the soft sound in the middle of measure", ex("Joc fotbal joi.", "I play football on Thursday.")),
        ],
      },
      {
        key: 'glide', title: "Sounds 3 · Vowels that slide",
        items: [
          S("ea", 'vowel', "ea", "seară", "yah", "E and a slide into one beat, yah: seara, in the evening. If the word is stressed at the end, it is the same: cafea", ex("Bună seara!", "Good evening!")),
          S("oa", 'vowel', "oa", "noapte", "wah", "O and a slide into wah: noapte, a night", ex("Noapte bună!", "Good night!")),
          S("e-ye", 'vowel', "e, el, ea", "este", "yeh", "In a few old little words the first e is yeh: este, is; el, he; ea, she; eu, I", ex("El e acasă.", "He is at home."), ["este", "el", "ea", "eu", "e"]),
          S("au", 'vowel', "au, ău", "sau", "ow", "Two vowels at the end are both said, quickly: sau, or, is sow, as in cow; rău, bad, is ruh with a little oo", ex("Cafea sau ceai?", "Coffee or tea?"), ["au", "ău"]),
        ],
      },
      {
        key: 'i', title: "Sounds 4 · The i that whispers",
        items: [
          S("i-soft", 'vowel', "-i", "ani", "ʸ", "At the end of a word, after a consonant, i is only a whisper: your tongue goes to ee, but no voice comes. It makes one thing many: an, a year; ani, years", ex("La mulți ani!", "Happy birthday!"), ["i"]),
          S("ci-end", 'cons', "-ci", "cinci", "ch", "After c the whisper is not heard at all, it only turns the c into ch: cinci is cheench", ex("Cinci nopți.", "Five nights."), ["ci"]),
          S("i-full", 'vowel', "-i", "vorbi", "ee", "When the stress is on it, the last i is a full ee: a vorbi, to speak", ex("Putem vorbi?", "Can we talk?"), ["i"]),
          S("ii", 'vowel', "-ii", "copii", "ee", "Two i at the end are one full ee: copii, children. Copiii, with three, are the children", ex("Am doi copii.", "I have two children."), ["ii"]),
        ],
      },
      {
        key: 'voice', title: "Sounds 5 · R and the tune",
        items: [
          S("r", 'cons', "r", "rar", "r", "R is a quick tap of the tongue, as in Spanish or Italian", ex("Mai rar, vă rog.", "More slowly, please.")),
          S("h", 'cons', "h", "hartă", "h", "H is always said, a little stronger than in English", ex("Aveți o hartă?", "Do you have a map?")),
          S("stress", 'spell', "´", "mama", "´", "The stress is not written, and it can fall on any beat, so learn each word by its tune. It is in capitals in the guide", ex("Mama e acasă.", "Mum is at home."), ["mama"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
