// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Romanian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["Bună dimineața! Cum te cheamă?", "Good morning! What's your name?"], ["Bună seara! Ce mai faci?", "Good evening! How are you?"], ["Mulțumesc mult! Ne vedem!", "Thank you very much! See you later!"], ["Noapte bună, la revedere!", "Good night, goodbye!"]),
  S("getting-by", ["Înțelegi?", "Do you understand?"], ["Scuze, nu știu.", "Sorry, I don't know."], ["Vorbesc puțin engleză.", "I speak a little English."], ["Cum se spune asta în engleză?", "How do you say that in English?"]),
  S("numbers", ["Doi și trei.", "Two and three."], ["Zece, unsprezece, doisprezece.", "Ten, eleven, twelve."], ["Douăzeci și treizeci.", "Twenty and thirty."], ["Șapte, opt, nouă.", "Seven, eight, nine."]),
  S("money", ["Costă cincisprezece lei.", "It costs fifteen lei."], ["Nu e scump.", "It isn't expensive."], ["Bonul, vă rog.", "The receipt, please."], ["Pot să plătesc aici?", "Can I pay here?"]),
  S("want-have-can", ["Aș vrea un ceai.", "I'd like a tea."], ["Ai o întrebare?", "Do you have a question?"], ["Nu am nevoie de ajutor.", "I don't need help."], ["Trebuie să merg acasă.", "I have to go home."]),
  S("question-words", ["Unde e apa?", "Where is the water?"], ["De ce nu?", "Why not?"], ["Cine e Alex?", "Who is Alex?"], ["Unde mergi mâine?", "Where are you going tomorrow?"]),
  S("cafe", ["Două cafele, vă rog.", "Two coffees, please."], ["Ceai fără lapte, vă rog.", "Tea without milk, please."], ["Un pahar cu lapte.", "A glass of milk."], ["O bere și un covrig.", "A beer and a pretzel."]),
  S("food", ["Ți-e sete?", "Are you thirsty?"], ["Pâinea e bună.", "The bread is good."], ["Nu mănânc carne.", "I don't eat meat."], ["Pește cu mămăligă, vă rog.", "Fish with polenta, please."]),
  S("shopping", ["Geaca e prea mică.", "The jacket is too small."], ["Magazinul e închis.", "The shop is closed."], ["Caut un magazin.", "I'm looking for a shop."], ["Magazinul e deschis?", "Is the shop open?"]),
  S("directions", ["Toaleta e la stânga.", "The toilet is on the left."], ["Gara nu e departe.", "The station isn't far away."], ["Unde e biserica?", "Where is the church?"], ["Tot înainte și apoi la dreapta.", "Straight ahead and then on the right."]),
  S("transport", ["Autobuzul are întârziere.", "The bus is late."], ["Când pleacă autobuzul?", "When does the bus leave?"], ["Merg cu metroul.", "I'm going by metro."], ["Unde e stația următoare?", "Where is the next stop?"]),
  S("airport", ["Pașaportul meu nu a ajuns.", "My passport hasn't arrived."], ["Unde e valiza mea?", "Where is my suitcase?"], ["Ești aici în vacanță?", "Are you here on holiday?"], ["Sunt aici o săptămână.", "I'm here for a week."]),
  S("hotel", ["Cheia nu merge.", "The key doesn't work."], ["Camera e mică.", "The room is small."], ["Aveți o rezervare?", "Do you have a reservation?"], ["Micul dejun e la opt.", "Breakfast is at eight."]),
  S("about-you", ["Ești din America?", "Are you from America?"], ["Locuiesc în Cluj.", "I live in Cluj."], ["Unde locuiesc părinții tăi?", "Where do your parents live?"], ["Înveți engleză.", "You're learning English."]),
  S("family", ["Fratele meu are doi copii.", "My brother has two children."], ["Sora mea e căsătorită.", "My sister is married."], ["Mama mea e profesoară.", "My mother is a teacher."], ["Unde e soția mea?", "Where is my wife?"]),
  S("free-time", ["Îți place muzica?", "Do you like music?"], ["Nu-mi place să gătesc.", "I don't like to cook."], ["În weekend citesc.", "At the weekend I read."], ["Mergem la film?", "Shall we go to a film?"]),
  S("days", ["Astăzi e vineri.", "Today is Friday."], ["Ieri a fost joi.", "Yesterday was Thursday."], ["Duminică am timp.", "On Sunday I have time."], ["Mâine e sâmbătă.", "Tomorrow is Saturday."]),
  S("telling-time", ["E ora opt.", "It's eight o'clock."], ["Șapte și jumătate.", "Half past seven."], ["Seara, la ora șapte.", "In the evening at seven o'clock."], ["Ai întârziat.", "You're late."]),
  S("weather", ["Astăzi e frig.", "Today it's cold."], ["Iarna ninge.", "In winter it snows."], ["Vara nu e frig.", "In summer it isn't cold."], ["Nu e soare.", "It isn't sunny."]),
  S("nature", ["Cabana e lângă pădure.", "The cabin is next to the forest."], ["Mănăstirea e frumoasă.", "The monastery is beautiful."], ["Unde e ursul?", "Where is the bear?"], ["Satul e departe.", "The village is far away."]),
  S("feelings", ["Ești bine?", "Are you well?"], ["Nu sunt bine.", "I'm not well."], ["Mi-e dor de familia mea.", "I miss my family."], ["Totul e bine?", "Is everything fine?"]),
  S("health", ["Te doare capul?", "Does your head hurt?"], ["Am nevoie de un spital.", "I need a hospital."], ["Fiul meu are febră.", "My son has a fever."], ["Unde te doare?", "Where does it hurt?"]),
  S("phone", ["Te sun mâine.", "I'll call you tomorrow."], ["Scrie-mi numărul tău.", "Write me your number."], ["Alex nu e aici.", "Alex isn't here."], ["Mă auzi?", "Can you hear me?"]),
  S("holidays", ["Crăciun fericit și un an nou fericit!", "Merry Christmas and a happy New Year!"], ["Un cadou pentru mama mea.", "A present for my mother."], ["Când e petrecerea?", "When is the party?"], ["Felicitări, și mult noroc!", "Congratulations, and good luck!"]),
  S("faith", ["Duminică merg la biserică.", "On Sunday I'm going to church."], ["Dumnezeu te iubește.", "God loves you."], ["Citesc Biblia.", "I read the Bible."], ["Crezi în Dumnezeu?", "Do you believe in God?"]),
  S("reactions", ["Da, exact!", "Yes, exactly!"], ["Poate mâine.", "Maybe tomorrow."], ["Serios? Ce păcat!", "Really? What a pity!"], ["Cred că nu.", "I don't think so."]),
  S("places", ["Muzeul e în centru.", "The museum is in the centre."], ["Merg la bancă.", "I'm going to the bank."], ["Școala e aproape.", "The school is nearby."], ["Nu sunt acasă.", "I'm not at home."]),
  S("problems", ["Telefonul e stricat.", "The phone is broken."], ["Am pierdut autobuzul.", "I missed the bus."], ["Mi-am pierdut cheia.", "I've lost my key."], ["Nu e o problemă.", "It's not a problem."]),
  S("opinions", ["Îți place?", "Do you like it?"], ["Cred că e scump.", "I think it's expensive."], ["Orașul e frumos.", "The city is beautiful."], ["Nu e interesant.", "It isn't interesting."]),
  S("past-1", ["Am băut ceai.", "I drank tea."], ["Am cumpărat o geacă.", "I bought a jacket."], ["Ai dormit bine?", "Did you sleep well?"], ["Ce ai mâncat?", "What did you eat?"]),
  S("past-2", ["Ieri am fost acasă.", "I was at home yesterday."], ["Anul trecut am fost la Cluj.", "Last year I went to Cluj."], ["Unde a fost Alex?", "Where was Alex?"], ["Nu am avut bani.", "I didn't have money."]),
  S("future", ["Vin mâine.", "I'll come tomorrow."], ["La anul o să învăț română.", "Next year I'm going to learn Romanian."], ["În curând ne vedem.", "Soon we'll see each other."], ["Mâine o să ningă.", "It's going to snow tomorrow."]),
  S("infinitives", ["Trebuie să dorm.", "I have to sleep."], ["Poți să vorbești română?", "Can you speak Romanian?"], ["Vreau să mănânc acum.", "I want to eat now."], ["Ar trebui să vii.", "You should come."]),
  S("connectors", ["Cafea sau ceai.", "Coffee or tea."], ["E frig, dar frumos.", "It's cold but beautiful."], ["Sunt acasă pentru că plouă.", "I'm at home because it's raining."], ["Dacă ninge, mergem la munte.", "If it snows, we go to the mountains."]),
  S("story", ["Mai întâi am băut cafea.", "First I drank coffee."], ["Deodată era întuneric.", "Suddenly it was dark."], ["Până la urmă am ajuns acasă.", "In the end I got home."], ["A fost odată un urs.", "There was once a bear."]),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
