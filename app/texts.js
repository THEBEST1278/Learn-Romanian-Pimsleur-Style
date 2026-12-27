// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Romanian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["deschis", null, "Open"],
    ["azi închis", null, "Closed today"],
    ["ieșire", null, "Exit"],
    ["toaletă", null, "Toilet"],
    ["farmacie", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Ioana introduces herself", kind: "An introduction", lines: [
    ["bună! mă numesc Ioana.", null, "Hello! My name is Ioana."],
    ["locuiesc în București.", null, "I live in Bucharest."],
    ["am treizeci de ani și sunt profesoară.", null, "I'm thirty, and I'm a teacher."],
    ["sunt căsătorită și am doi copii.", null, "I'm married and I have two children."],
    ["îmi place muzica.", null, "I like music."],
  ], questions: [
    ["How old is Ioana?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["bună! scuze, am întârziat.", null, "Hi! Sorry, I'm late."],
    ["plouă mult.", null, "It's raining a lot."],
    ["sunt în autobuz.", null, "I'm on the bus."],
    ["în zece minute sunt la cafenea.", null, "I'll be at the café in ten minutes."],
    ["mi-e foarte foame! pe curând!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["mergi la piață, te rog.", null, "Please go to the market."],
    ["avem nevoie de pâine, lapte și ouă.", null, "We need bread, milk and eggs."],
    ["și un kilogram de roșii.", null, "And a kilo of tomatoes."],
    ["nu cumpăra pește: e prea scump.", null, "Don't buy fish: it's too expensive."],
    ["mulțumesc! ne vedem diseară.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Brașov", kind: "A message", lines: [
    ["bună! acum sunt la Brașov.", null, "Hi! I'm in Brașov now."],
    ["e prima dată când sunt aici și e foarte frumos.", null, "This is my first time here, and it's very beautiful."],
    ["ieri am fost la muzeu.", null, "Yesterday I went to the museum."],
    ["mâncarea e foarte bună și e ieftină.", null, "The food is very good, and it's cheap."],
    ["mâine o să plouă, deci stau la hotel.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["mi-e dor de tine!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["bună, dragă! ce mai faci azi?", null, "Hello, my dear! How are you today?"],
    ["mama ta spune că ai febră.", null, "Your mum says you have a fever."],
    ["bea ceai și dormi mult.", null, "Drink tea and sleep a lot."],
    ["nu merge mâine la serviciu.", null, "Don't go to work tomorrow."],
    ["mă rog pentru tine.", null, "I'm praying for you."],
    ["însănătoșire grabnică! Dumnezeu să te binecuvânteze!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["într-o zi, Maria a mers la piață.", null, "One day Maria went to the market."],
    ["deodată a spus: \"unde e portofelul meu?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["era foarte îngrijorată.", null, "She was very worried."],
    ["un domn a spus: \"e portofelul dumneavoastră?\"", null, "A man said: “Is this your wallet?”"],
    ["\"da! mulțumesc!\" a spus Maria.", null, "“Yes! Thank you!” said Maria."],
    ["până la urmă era fericită. \"slavă Domnului!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Maria go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
