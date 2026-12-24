// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Romanian, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "mulțumesc": { en: "thank you", parts: [["mulți", null, "many"], ["ani", null, "years"]], note: "From the wish la mulți ani, to many years: to thank someone was to wish them a long life." },
  "dumnezeu": { en: "God", parts: [["Domnul", null, "the Lord"], ["zeu", null, "a god"]], note: "Latin Domine Deus." },
  "biserica": { en: "the church", parts: [["biserică", null, "a church"], ["a", null, "the"]], note: "From Latin basilica, a great hall." },
  "săptămână": { en: "a week", parts: [["șapte", null, "seven"], ["mâine", null, "(Latin mane) morning"]], note: "Seven mornings." },
  "luni": { en: "Monday", parts: [["luna", null, "the moon"]], note: "The moon’s day, as in English." },
  "marți": { en: "Tuesday", parts: [["Marte", null, "Mars"]] },
  "miercuri": { en: "Wednesday", parts: [["Mercur", null, "Mercury"]] },
  "joi": { en: "Thursday", parts: [["Joi", null, "Jove, Jupiter (old)"]] },
  "vineri": { en: "Friday", parts: [["Venera", null, "Venus"]] },
  "duminică": { en: "Sunday", parts: [["Domnul", null, "the Lord"]], note: "The Lord’s day. The same word gave Spanish domingo." },
  "unsprezece": { en: "eleven", parts: [["un", null, "one"], ["spre", null, "toward"], ["zece", null, "ten"]], note: "One toward ten." },
  "doisprezece": { en: "twelve", parts: [["doi", null, "two"], ["spre", null, "toward"], ["zece", null, "ten"]] },
  "cincisprezece": { en: "fifteen", parts: [["cinci", null, "five"], ["spre", null, "toward"], ["zece", null, "ten"]] },
  "douăzeci": { en: "twenty", parts: [["două", null, "two"], ["zeci", null, "tens"]] },
  "treizeci": { en: "thirty", parts: [["trei", null, "three"], ["zeci", null, "tens"]] },
  "bucurești": { en: "Bucharest", parts: [["bucur", null, "joy (a man named Bucur)"], ["ești", null, "people of"]], note: "Joy is bucurie. The story goes that a shepherd named Bucur founded it." },
  "dumneavoastră": { en: "you, politely", parts: [["domnia", null, "lordship"], ["voastră", null, "your"]], note: "Your lordship." },
  "însănătoșire": { en: "getting well", parts: [["în", null, "into"], ["sănătos", null, "healthy"]] },
  "niciodată": { en: "never", parts: [["nici", null, "not even"], ["odată", null, "once"]] },
  "întotdeauna": { en: "always", parts: [["în", null, "in"], ["tot", null, "all"], ["una", null, "one"]] },
  "altceva": { en: "something else", parts: [["alt", null, "other"], ["ceva", null, "something"]] },
  "curând": { en: "soon", parts: [["curând", null, "(Latin currendo) running"]], note: "It comes running." },
  "bagajul": { en: "the luggage", parts: [["bagaj", null, "luggage"], ["ul", null, "the"]], note: "From French, like a thousand other modern words." },
  "trenul": { en: "the train", parts: [["tren", null, "a train"], ["ul", null, "the"]] },
  "magazinul": { en: "the shop", parts: [["magazin", null, "a shop"], ["ul", null, "the"]] },
  "mărțișor": { en: "the charm of the first of March", parts: [["marț", null, "March"], ["ișor", null, "little"]], note: "Little March." },
  "căsătorit": { en: "married", parts: [["casă", null, "a house"], ["torit", null, "(ending)"]], note: "Set up in a house." },
  "bunica": { en: "the grandmother", parts: [["bună", null, "good"], ["ică", null, "little, dear"]], note: "The good, dear one." },
  "farmacia": { en: "the pharmacy", parts: [["farmacie", null, "a pharmacy"], ["a", null, "the"]] },
  "prieten": { en: "a friend", parts: [["prieten", null, "(Slavic prijatel) a friend"]], note: "Romanian kept many warm words from its Slavic neighbours: prieten, friend; drag, dear; iubesc, I love." },
  "telefonul": { en: "the phone", parts: [["telefon", null, "a phone"], ["ul", null, "the"]] },
};

// Word families, for Words › Families.
window.ROOTS = [
  { root: "Latin at heart", en: "you know these from English", words: [["a vorbi", null, "to speak (verb)"], ["carne", null, "meat (carnivore)"], ["lapte", null, "milk (lactose)"], ["noapte", null, "a night (nocturnal)"], ["mână", null, "a hand (manual)"], ["apă", null, "water (aquatic)"], ["lună", null, "a moon (lunar)"]] },
  { root: "ct → pt", en: "Latin ct became pt", words: [["noapte", null, "a night (nocturnal)"], ["lapte", null, "milk (lactose)"], ["opt", null, "eight (octopus)"], ["drept", null, "straight, right (direct)"], ["piept", null, "a chest (pectoral)"]] },
  { root: "qu → p", en: "Latin qu became p", words: [["apă", null, "water (aqua)"], ["patru", null, "four (quarter)"], ["iapă", null, "a mare (equine)"]] },
  { root: "-ție", en: "English -tion", words: [["informație", null, "information"], ["situație", null, "a situation"], ["nație", null, "a nation"], ["atenție", null, "attention"], ["tradiție", null, "a tradition"]] },
  { root: "-tate", en: "English -ty", words: [["universitate", null, "a university"], ["libertate", null, "liberty"], ["calitate", null, "quality"], ["realitate", null, "reality"], ["sănătate", null, "health (sanity)"]] },
  { root: "-os", en: "English -ous", words: [["frumos", null, "beautiful"], ["serios", null, "serious"], ["curios", null, "curious"], ["nervos", null, "angry"], ["delicios", null, "delicious"]] },
  { root: "Slavic guests", en: "warm words from the neighbours", words: [["iubesc", null, "I love"], ["drag", null, "dear"], ["prieten", null, "a friend"], ["da", null, "yes"], ["noroc", null, "luck"], ["slavă", null, "glory"]] },
  { root: "Turkish guests", en: "from the kitchen and the market", words: [["cafea", null, "coffee"], ["ciorbă", null, "a sour soup"], ["sarmale", null, "cabbage rolls"], ["musaca", null, "moussaka"], ["chef", null, "a party mood"], ["geantă", null, "a handbag"]] },
  { root: "French guests", en: "modern life", words: [["bagaj", null, "luggage"], ["birou", null, "an office; a desk"], ["garaj", null, "a garage"], ["mersi", null, "thanks"], ["etaj", null, "a floor, a storey"], ["duș", null, "a shower"]] },
  { root: "bun", en: "good", words: [["bun", null, "good"], ["bună", null, "good; hi"], ["bunic", null, "a grandfather"], ["bunică", null, "a grandmother"], ["bunătate", null, "goodness"]] },
  { root: "casă", en: "a house", words: [["casă", null, "a house"], ["acasă", null, "at home"], ["căsătorit", null, "married"], ["căsuță", null, "a little house"]] },
  { root: "întreb", en: "to ask", words: [["întreb", null, "I ask"], ["întrebare", null, "a question"]] },
  { root: "mânca", en: "to eat", words: [["mănânc", null, "I eat"], ["mâncare", null, "food"], ["am mâncat", null, "I ate"]] },
  { root: "ne-, în-", en: "not; into", words: [["necunoscut", null, "unknown"], ["neplăcut", null, "unpleasant"], ["închis", null, "closed"], ["deschis", null, "open"]] },
  { root: "-el, -ică", en: "small and dear", words: [["băiat", null, "a boy"], ["băiețel", null, "a little boy"], ["frate", null, "a brother"], ["frățior", null, "a little brother"], ["pisică", null, "a cat"], ["pisicuță", null, "a kitten"]] },
  { root: "Careful!", en: "words that look like English but aren’t", words: [["librărie", null, "a bookshop, not a library"], ["nervos", null, "angry, not nervous"], ["magazin", null, "a shop, not a magazine"], ["actual", null, "current, not actual"], ["eventual", null, "possibly, not eventually"], ["sensibil", null, "sensitive, not sensible"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
