// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Romanian), en (meaning), gloss: [English, Romanian] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'ioane',
    title: "Frate Ioane",
    titleEn: "Brother John",
    artist: "Traditional · a children’s round",
    source: yt("Frate Ioane cantec copii"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques, Are you sleeping, Brother John? The easiest place to start.",
    sections: [
      { name: 'Song', lines: [
        { th: "Frate Ioane, frate Ioane", en: "Brother John, brother John", gloss: [["brother", "Frate"], ["John", "Ioane"]] },
        { th: "oare dormi tu? oare dormi tu?", en: "are you sleeping, I wonder? are you sleeping, I wonder?", gloss: [["I wonder", "oare"], ["sleeping", "dormi"], ["you", "tu"]] },
        { th: "sună clopoțelul, sună clopoțelul", en: "the little bell is ringing, the little bell is ringing", gloss: [["ringing", "sună"], ["the little bell", "clopoțelul"]] },
        { th: "ding, dang, dong", en: "ding, dang, dong", gloss: [["ding", "ding"], ["dang", "dang"], ["dong", "dong"]] },
      ] },
    ],
    words: [
      { id: 'song-sleep', en: "you sleep", th: "Dormi." },
      { id: 'song-bell', en: "the little bell", th: "Clopoțelul." },
      { id: 'song-ring', en: "it rings", th: "Sună." },
    ],
  },
  {
    id: 'podul',
    title: "Podul de piatră",
    titleEn: "The Stone Bridge",
    artist: "Traditional · a singing game",
    source: yt("Podul de piatră cântec pentru copii"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The Romanian London Bridge: the stone bridge fell down, the water came and took it, and we will build another, stronger and more beautiful.",
    sections: [
      { name: 'Song', lines: [
        { th: "podul de piatră s-a dărâmat", en: "the stone bridge has fallen down", gloss: [["bridge", "podul"], ["stone", "piatră"], ["fallen down", "dărâmat"]] },
        { th: "a venit apa și l-a luat", en: "the water came and took it", gloss: [["the water", "apa"], ["came", "venit"], ["and", "și"], ["took", "luat"]] },
        { th: "vom face altul pe râu, în jos", en: "we will make another down the river", gloss: [["we will", "vom"], ["make", "face"], ["another", "altul"], ["river", "râu"], ["down", "jos"]] },
        { th: "altul mai trainic și mai frumos", en: "another one, stronger and more beautiful", gloss: [["another one", "altul"], ["stronger", "trainic"], ["and", "și"], ["more", "mai"], ["beautiful", "frumos"]] },
      ] },
    ],
    words: [
      { id: 'song-bridge', en: "the bridge", th: "Podul." },
      { id: 'song-stone', en: "stone", th: "Piatră." },
      { id: 'song-river', en: "a river", th: "Un râu." },
    ],
  },
  {
    id: 'veste',
    title: "O, ce veste minunată",
    titleEn: "Oh, What Wonderful News",
    artist: "Traditional · a Christmas carol",
    source: yt("O ce veste minunată colind"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Carol singers go from door to door at Christmas, and this is the carol everyone joins in.",
    sections: [
      { name: 'Song', lines: [
        { th: "o, ce veste minunată", en: "oh, what wonderful news", gloss: [["oh", "o"], ["what", "ce"], ["news", "veste"], ["wonderful", "minunată"]] },
        { th: "în Viflaim se arată", en: "is shown in Bethlehem", gloss: [["in", "în"], ["Bethlehem", "Viflaim"], ["is shown", "arată"]] },
        { th: "astăzi a născut", en: "today she has borne", gloss: [["today", "astăzi"], ["borne", "născut"]] },
        { th: "cel făr de-nceput", en: "the One without beginning", gloss: [["the One", "cel"], ["without", "făr"], ["beginning", "nceput"]] },
        { th: "cum au spus prorocii", en: "as the prophets said", gloss: [["as", "cum"], ["the prophets", "prorocii"], ["said", "spus"]] },
      ] },
    ],
    words: [
      { id: 'song-news', en: "a piece of news", th: "O veste." },
      { id: 'song-wonderful', en: "wonderful", th: "Minunat." },
      { id: 'song-prophets', en: "the prophets", th: "Prorocii." },
    ],
  },
  {
    id: 'desteapta',
    title: "Deșteaptă-te, române!",
    titleEn: "Awaken, Romanian!",
    artist: "Andrei Mureșanu, 1848 · Anton Pann (attributed)",
    source: yt("Deșteaptă-te române imnul național"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The national anthem, born in the revolutions of 1848, forbidden for forty years, and sung in the streets again in December 1989.",
    sections: [
      { name: 'Song', lines: [
        { th: "deșteaptă-te, române, din somnul cel de moarte", en: "awaken, Romanian, from the sleep of death", gloss: [["awaken", "deșteaptă-te"], ["Romanian", "române"], ["from", "din"], ["the sleep", "somnul"], ["of", "de"], ["death", "moarte"]] },
        { th: "în care te-adânciră barbarii de tirani", en: "into which barbarous tyrants plunged you", gloss: [["into", "în"], ["which", "care"], ["plunged", "adânciră"], ["barbarous", "barbarii"], ["tyrants", "tirani"]] },
        { th: "acum ori niciodată, croiește-ți altă soartă", en: "now or never, carve yourself another fate", gloss: [["now", "acum"], ["or", "ori"], ["never", "niciodată"], ["carve", "croiește"], ["another", "altă"], ["fate", "soartă"]] },
        { th: "la care să se-nchine și cruzii tăi dușmani", en: "to which even your cruel enemies will bow", gloss: [["to", "la"], ["which", "care"], ["bow", "nchine"], ["even", "și"], ["cruel", "cruzii"], ["your", "tăi"], ["enemies", "dușmani"]] },
      ] },
    ],
    words: [
      { id: 'song-wake', en: "wake up!", th: "Deșteaptă-te!" },
      { id: 'song-now-never', en: "now or never", th: "Acum ori niciodată." },
      { id: 'song-fate', en: "fate", th: "Soartă." },
    ],
  },
  {
    id: 'psalm',
    title: "Domnul mă paște",
    titleEn: "The Lord Shepherds Me",
    artist: "Psalm 23 · the old Orthodox Bible",
    source: yt("Domnul mă paște și nimic nu-mi va lipsi"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Psalm 23:1 in the solemn old words sung in Romanian churches. A paște is to lead sheep to grass.",
    sections: [
      { name: 'Song', lines: [
        { th: "Domnul mă paște", en: "the Lord shepherds me", gloss: [["the Lord", "Domnul"], ["me", "mă"], ["shepherds", "paște"]] },
        { th: "și nimic nu-mi va lipsi", en: "and I shall lack nothing", gloss: [["and", "și"], ["nothing", "nimic"], ["shall", "va"], ["lack", "lipsi"]] },
      ] },
    ],
    words: [
      { id: 'song-lord', en: "the Lord", th: "Domnul." },
      { id: 'song-shepherd', en: "a shepherd", th: "Un păstor." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
