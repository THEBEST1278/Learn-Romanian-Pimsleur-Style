// The language this app teaches: Romanian. Everything the engine (app.js) needs to know about it is here.
//
// Romanian spelling is regular, but it never shows which beat is strong, so the pronunciation guide is a list:
// GUIDE below has every word of the course, and rules only step in for a word that is missing.
//   ă is uh, â and î are î (say oo with the lips of a smile), ș is sh, ț is ts, j is zh; c and g before e and i
//   are ch and j, ch and gh are k and g; ea is yah, oa is wah; ʸ is the whispered i at the end of a word.
//   The stressed syllable is in capitals: bună dimineața BOO-nuh dee-mee-NYAH-tsah.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  const GUIDE = {
    a: 'ah', abia: 'AH-byah', "acasă": 'ah-KAH-suh', aceea: 'ah-CHEH-yah', acesta: 'ah-CHES-tah', acolo: 'ah-KOH-loh',
    acord: 'ah-KORD', actual: 'ahk-too-AHL', acum: 'ah-KOOM', "adevărat": 'ah-deh-vuh-RAHT',
    aeroportul: 'ah-eh-roh-POR-tool', "afară": 'ah-FAH-ruh', ai: 'ahy', aici: 'ah-EECH', ajuns: 'ah-ZHOONS',
    ajut: 'ah-ZHOOT', "ajutați": 'ah-zhoo-TAHTSʸ', ajutor: 'ah-zhoo-TOR', "ajută": 'AH-zhoo-tuh',
    alergic: 'ah-LER-jeek', "alergică": 'ah-LER-jee-kuh', alex: 'AH-leks', alo: 'ah-LOH', alt: 'ahlt',
    altceva: 'ahlt-cheh-VAH', altul: 'AHL-tool', "altă": 'AHL-tuh', am: 'ahm', america: 'ah-MEH-ree-kah',
    american: 'ah-meh-ree-KAHN', "americancă": 'ah-meh-ree-KAHN-kuh', amin: 'ah-MEEN', an: 'ahn', andrei: 'ahn-DRAY',
    ani: 'ahnʸ', anul: 'AH-nool', apa: 'AH-pah', apoi: 'ah-POY', aprindem: 'ah-PREEN-dem', aproape: 'ah-PRWAH-peh',
    "apă": 'AH-puh', ar: 'ahr', "arată": 'ah-RAH-tuh', are: 'AH-reh', asta: 'AHS-tah', "astăzi": 'AHS-tuhzʸ',
    "atenție": 'ah-TEN-tsee-yeh', "aterizăm": 'ah-teh-ree-ZUHM', atunci: 'ah-TOONCH', "atât": 'ah-TÎT', au: 'ow',
    aud: 'ah-OOD', autobuzul: 'ow-toh-BOO-zool', auzi: 'ah-OOZʸ', avem: 'ah-VEM', "aveți": 'ah-VETSʸ',
    avionul: 'ah-vee-OH-nool', avut: 'ah-VOOT', azi: 'ahzʸ', "aș": 'ahsh', "așa": 'ah-SHAH', "aștept": 'ahsh-TEPT',
    "ați": 'ahtsʸ', bagaj: 'bah-GAHZH', bagajul: 'bah-GAH-zhool', banca: 'BAHN-kah', "bancă": 'BAHN-kuh',
    bani: 'bahnʸ', barbarii: 'bahr-BAH-ree', bate: 'BAH-teh', baterie: 'bah-teh-REE-yeh', beau: 'byow',
    bere: 'BEH-reh', biblia: 'BEE-blee-ah', biblioteca: 'bee-blee-oh-TEH-kah', bilet: 'bee-LET',
    bilete: 'bee-LEH-teh', bine: 'BEE-neh', "binecuvânteze": 'bee-neh-koo-vîn-TEH-zeh', birou: 'bee-ROH',
    biserica: 'bee-SEH-ree-kah', "biserică": 'bee-SEH-ree-kuh', bocanci: 'boh-KAHNCH', bolnav: 'bol-NAHV',
    "bolnavă": 'bol-NAH-vuh', bonul: 'BOH-nool', "brașov": 'brah-SHOV', "brânză": 'BRÎN-zuh', bucur: 'BOO-koor',
    "bucurești": 'boo-koo-RESHTʸ', bun: 'boon', buni: 'boonʸ', bunic: 'boo-NEEK', bunica: 'boo-NEE-kah',
    "bunică": 'boo-NEE-kuh', "bună": 'BOO-nuh', "bunătate": 'boo-nuh-TAH-teh', "băiat": 'buh-YAHT',
    "băiețel": 'buh-yeh-TSEL', "băut": 'buh-OOT', ca: 'kah', cabana: 'kah-BAH-nah', "cabană": 'kah-BAH-nuh',
    cadou: 'kah-DOH', cafea: 'kah-FYAH', cafeaua: 'kah-FYAH-wah', cafele: 'kah-FEH-leh',
    cafeneaua: 'kah-feh-NYAH-wah', cald: 'kahld', "caldă": 'KAHL-duh', calitate: 'kah-lee-TAH-teh',
    camera: 'KAH-meh-rah', "cameră": 'KAH-meh-ruh', capul: 'KAH-pool', cardul: 'KAHR-dool', care: 'KAH-reh',
    carne: 'KAHR-neh', carte: 'KAHR-teh', cartea: 'KAHR-tyah', casa: 'KAH-sah', case: 'KAH-seh', cash: 'kesh',
    castelul: 'kahs-TEH-lool', "casă": 'KAH-suh', caut: 'KAH-oot', ce: 'cheh', ceai: 'chahy', ceasul: 'CHAH-sool',
    cel: 'chel', centru: 'CHEN-troo', ceva: 'cheh-VAH', "cheamă": 'KYAH-muh', chef: 'kef', chei: 'kay',
    cheia: 'KEH-yah', cheie: 'KEH-yeh', "chemați": 'keh-MAHTSʸ', cinci: 'cheench',
    cincisprezece: 'CHEEN-spreh-zeh-cheh', cine: 'CHEE-neh', "cină": 'CHEE-nuh', ciocnim: 'chok-NEEM',
    "ciorbă": 'CHOR-buh', citesc: 'chee-TESK', "clipă": 'KLEE-puh', "clopoțelul": 'kloh-poh-TSEH-lool',
    cluj: 'kloozh', "colț": 'kolts', "contează": 'kon-TYAH-zuh', copii: 'koh-PEE', cos: 'kos', "costă": 'KOS-tuh',
    covrig: 'koh-VREEG', "coș": 'kosh', cred: 'kred', crezi: 'krezʸ', "croiește-ți": 'kroh-YESH-tetsʸ',
    cruzii: 'KROO-zee', "crăciun": 'kruh-CHOON', cu: 'koo', cum: 'koom', "cumpărat": 'koom-puh-RAHT',
    "curată": 'koo-RAH-tuh', curent: 'koo-RENT', curios: 'koo-ree-OS', "curând": 'koo-RÎND', "câine": 'KÎY-neh',
    "câinele": 'KÎY-neh-leh', "când": 'kînd', "cât": 'kît', "câte": 'KÎ-teh', "câți": 'kîtsʸ', "că": 'kuh',
    "cărțile": 'KUHR-tsee-leh', "căsuță": 'kuh-SOO-tsuh', "căsătorit": 'kuh-suh-toh-REET',
    "căsătorită": 'kuh-suh-toh-REE-tuh', da: 'dah', "dacă": 'DAH-kuh', dang: 'dahng', dar: 'dahr', "dați": 'dahtsʸ',
    de: 'deh', "de-nceput": 'den-cheh-POOT', deci: 'dech', deja: 'deh-ZHAH', dejun: 'deh-ZHOON',
    delicios: 'deh-lee-CHOS', "deodată": 'dyoh-DAH-tuh', departe: 'deh-PAHR-teh', "deschideți": 'des-KEE-detsʸ',
    deschis: 'des-KEES', desigur: 'deh-SEE-goor', devreme: 'deh-VREH-meh', "deșteaptă-te": 'desh-TYAHP-tuh-teh',
    "dimineața": 'dee-mee-NYAH-tsah', din: 'deen', ding: 'deeng', "diseară": 'dee-SYAH-ruh',
    "distracție": 'dees-TRAHK-tsee-yeh', doamne: 'DWAHM-neh', doar: 'dwahr', doare: 'DWAH-reh', doctor: 'DOK-tor',
    doi: 'doy', doisprezece: 'DOY-spreh-zeh-cheh', domnia: 'dom-NEE-yah', domnul: 'DOM-nool',
    domnului: 'DOM-noo-looy', dong: 'dong', dor: 'dor', "doriți": 'doh-REETSʸ', dorm: 'dorm', dormi: 'dormʸ',
    dormit: 'dor-MEET', "două": 'DOH-uh', "douăzeci": 'doh-uh-ZECH', dracula: 'DRAH-koo-lah', drag: 'drahg',
    dreapta: 'DRYAHP-tah', drept: 'drept', dreptate: 'drep-TAH-teh', drum: 'droom', duc: 'dook', duhul: 'DOO-hool',
    "duminică": 'doo-MEE-nee-kuh', "dumneavoastră": 'doom-nyah-VWAHS-truh', dumnezeu: 'doom-neh-ZEHW',
    "după": 'DOO-puh', "după-amiaza": 'DOO-puh ah-MYAH-zah', "dus-întors": 'doos-în-TORS', "duș": 'doosh',
    "dușmani": 'doosh-MAHNʸ', "dușul": 'DOO-shool', "dărâmat": 'duh-rî-MAHT', e: 'yeh', ea: 'yah', el: 'yel',
    "eliberăm": 'eh-lee-beh-RUHM', "emoții": 'eh-MOH-tsee', "engleză": 'en-GLEH-zuh', era: 'yeh-RAH',
    eram: 'yeh-RAHM', este: 'YES-teh', etaj: 'eh-TAHZH', eu: 'yehw', eventual: 'eh-ven-too-AHL', exact: 'eg-ZAHKT',
    "ești": 'yeshtʸ', fac: 'fahk', face: 'FAH-cheh', "faceți": 'FAH-chetsʸ', faci: 'fahch', familia: 'fah-MEE-lee-ah',
    farmacia: 'far-mah-CHEE-yah', farmacie: 'far-mah-CHEE-yeh', fata: 'FAH-tah', "fată": 'FAH-tuh',
    "febră": 'FEH-bruh', "felicitări": 'feh-lee-chee-TUHRʸ', fericit: 'feh-ree-CHEET', "fericită": 'feh-ree-CHEE-tuh',
    fie: 'FEE-yeh', fiecare: 'fyeh-KAH-reh', fiica: 'FEE-kah', "fiică": 'FEE-kuh', film: 'feelm', fiul: 'FEE-ool',
    flori: 'florʸ', foame: 'FWAH-meh', foarte: 'FWAHR-teh', fost: 'fost', fotbal: 'fot-BAHL', frate: 'FRAH-teh',
    fratele: 'FRAH-teh-leh', frig: 'freeg', "frumoasă": 'froo-MWAH-suh', frumos: 'froo-MOS', "frățior": 'fruh-TSYOR',
    "fumează": 'foo-MYAH-zuh', furat: 'foo-RAHT', "făcut": 'fuh-KOOT', "făr": 'fuhr', "fără": 'FUH-ruh',
    gara: 'GAH-rah', garaj: 'gah-RAHZH', geaca: 'JAH-kah', "geacă": 'JAH-kuh', "geantă": 'JAHN-tuh', ger: 'jer',
    "gheață": 'GYAH-tsuh', ghid: 'geed', "grabnică": 'GRAHB-nee-kuh', grade: 'GRAH-deh', gratis: 'GRAH-tees',
    grea: 'gryah', "greșeală": 'greh-SHYAH-luh', griji: 'greezhʸ', "grijă": 'GREE-zhuh', "găsit": 'guh-SEET',
    "gătesc": 'guh-TESK', "hartă": 'HAHR-tuh', hristos: 'hrees-TOS', "hrăniți": 'hruh-NEETSʸ', "iapă": 'YAH-puh',
    iarna: 'YAHR-nah', iau: 'yow', "ică": 'EE-kuh', idee: 'ee-DEH-yeh', ieftin: 'YEF-teen', ieri: 'yerʸ',
    inclus: 'een-KLOOS', "informație": 'een-for-MAH-tsee-yeh', interesant: 'een-teh-reh-SAHNT', intru: 'EEN-troo',
    "intră": 'EEN-truh', ioana: 'YWAH-nah', ioane: 'YWAH-neh', isus: 'ee-SOOS', iubesc: 'yoo-BESK',
    "iubește": 'yoo-BESH-teh', "ișor": 'ee-SHOR', joc: 'zhok', joi: 'zhoy', jos: 'zhos',
    "jumătate": 'zhoo-muh-TAH-teh', "l-a": 'lah', la: 'lah', lapte: 'LAHP-teh', "lasă": 'LAH-suh',
    legume: 'leh-GOO-meh', lei: 'lay', leu: 'lehw', liber: 'LEE-ber', libertate: 'lee-ber-TAH-teh',
    "liberă": 'LEE-beh-ruh', "librărie": 'lee-bruh-REE-yeh', linia: 'LEE-nee-ah', linie: 'LEE-nyeh',
    "liniște": 'LEE-neesh-teh', lipsi: 'leep-SEE', locuiesc: 'loh-koo-YESK', "locuiești": 'loh-koo-YESHTʸ',
    luat: 'loo-AHT', lucrat: 'loo-KRAHT', lucrez: 'loo-KREZ', lui: 'looy', "lumânare": 'loo-mî-NAH-reh',
    luna: 'LOO-nah', luni: 'loonʸ', "lună": 'LOO-nuh', lup: 'loop', lupi: 'loopʸ', "lângă": 'LÎN-guh', "m-am": 'mahm',
    magazin: 'mah-gah-ZEEN', magazinul: 'mah-gah-ZEE-nool', mai: 'mahy', mama: 'MAH-mah', mare: 'MAH-reh',
    marte: 'MAHR-teh', "marț": 'mahrts', "marți": 'mahrtsʸ', masa: 'MAH-sah', "masă": 'MAH-suh',
    "maxi-taxi": 'MAHK-see TAHK-see', "mașina": 'mah-SHEE-nah', mea: 'myah', mei: 'may', mele: 'MEH-leh',
    meniul: 'meh-NEE-ool', mercur: 'mer-KOOR', merg: 'merg', merge: 'MER-jeh', mergem: 'MER-jem', mergi: 'merj',
    mers: 'mers', mersi: 'mer-SEE', mesaj: 'meh-SAHZH', metroul: 'meh-TROH-ool', meu: 'mehw', "mi-am": 'myahm',
    "mi-au": 'myow', "mi-e": 'myeh', mic: 'meek', micul: 'MEE-kool', "mică": 'MEE-kuh', mie: 'MEE-yeh',
    miercuri: 'MYER-koorʸ', mine: 'MEE-neh', "minerală": 'mee-neh-RAH-luh', minunat: 'mee-noo-NAHT',
    "minunată": 'mee-noo-NAH-tuh', minus: 'MEE-noos', minute: 'mee-NOO-teh', moarte: 'MWAHR-teh', "morți": 'mortsʸ',
    mult: 'moolt', "mulți": 'mooltsʸ', "mulțumesc": 'mool-tsoo-MESK', munte: 'MOON-teh', musaca: 'moo-sah-KAH',
    muzeul: 'moo-ZEH-ool', muzica: 'MOO-zee-kah', "mâine": 'MÎY-neh', "mâncare": 'mîn-KAH-reh',
    "mâncarea": 'mîn-KAH-ryah', "mâncat": 'mîn-KAHT', "mâncăm": 'mîn-KUHM', "mână": 'MÎ-nuh', "mă": 'muh',
    "mămăligă": 'muh-muh-LEE-guh', "mănânc": 'muh-NÎNK', "mănăstire": 'muh-nuhs-TEE-reh',
    "mănăstirea": 'muh-nuhs-TEE-ryah', "mărime": 'muh-REE-meh', "mărțișor": 'muhr-tsee-SHOR', "n-am": 'nahm',
    "nație": 'NAH-tsee-yeh', nceput: 'en-cheh-POOT', ne: 'neh', necunoscut: 'neh-koo-nos-KOOT',
    "neplăcut": 'neh-pluh-KOOT', nervos: 'ner-VOS', nevoie: 'neh-VOH-yeh', ni: 'nee', nici: 'neech',
    nicio: 'NEE-choh', "niciodată": 'nee-choh-DAH-tuh', nimic: 'nee-MEEK', ninge: 'NEEN-jeh', "ningă": 'NEEN-guh',
    "niște": 'NEESH-teh', noapte: 'NWAHP-teh', noi: 'noy', "nopți": 'noptsʸ', noroc: 'noh-ROK', nota: 'NOH-tah',
    nou: 'noh', "nouă": 'NOH-uh', nu: 'noo', "nu-i": 'nooy', "nu-mi": 'noomʸ', "nu-ți": 'nootsʸ', nuci: 'nooch',
    nume: 'NOO-meh', numesc: 'noo-MESK', "număr": 'NOO-muhr', "numărul": 'NOO-muh-rool', "născut": 'nuhs-KOOT',
    o: 'oh', oameni: 'WAH-menʸ', oare: 'WAH-reh', obosit: 'oh-boh-SEET', "obosită": 'oh-boh-SEE-tuh',
    ocupi: 'oh-KOOPʸ', "odată": 'oh-DAH-tuh', "odihnești": 'oh-deeh-NESHTʸ', om: 'om', opt: 'opt', ora: 'OH-rah',
    "oraș": 'oh-RAHSH', "orașul": 'oh-RAH-shool', ore: 'OH-reh', ori: 'orʸ', "oră": 'OH-ruh', "ouă": 'OH-wuh',
    pa: 'pah', pachet: 'pah-KET', pahar: 'pah-HAHR', parc: 'pahrk', parcul: 'PAHR-kool', pare: 'PAH-reh',
    parola: 'pah-ROH-lah', pas: 'pahs', patru: 'PAH-troo', "pașaportul": 'pah-shah-POR-tool', "pași": 'pahshʸ',
    "paște": 'PAHSH-teh', pe: 'peh', "pe-o": 'pyoh', pentru: 'PEN-troo', petrecerea: 'peh-TREH-cheh-ryah',
    "pește": 'PESH-teh', "piatră": 'PYAH-truh', "piața": 'PYAH-tsah', "piață": 'PYAH-tsuh', piept: 'pyept',
    pierdut: 'pyer-DOOT', "pisicuță": 'pee-see-KOO-tsuh', "pisică": 'pee-SEE-kuh', place: 'PLAH-cheh',
    "plată": 'PLAH-tuh', "pleacă": 'PLYAH-kuh', plec: 'plek', plecat: 'pleh-KAHT', "plecări": 'pleh-KUHRʸ',
    plictisesc: 'pleek-tee-SESK', plictisitor: 'pleek-tee-see-TOR', plimb: 'pleemb', "plouă": 'PLOH-uh',
    "plăcere": 'pluh-CHEH-reh', "plăcută": 'pluh-KOO-tuh', "plătesc": 'pluh-TESK', poarta: 'PWAHR-tah',
    poate: 'PWAH-teh', podul: 'POH-dool', "poftiți": 'pof-TEETSʸ', "poftă": 'POF-tuh', "poliția": 'poh-LEE-tsee-ah',
    pom: 'pom', pomi: 'pomʸ', portofelul: 'por-toh-FEH-lool', pot: 'pot', povestea: 'poh-VES-tyah', "poți": 'potsʸ',
    prea: 'pryah', "preferată": 'preh-feh-RAH-tuh', prieten: 'pree-YEH-ten', prietena: 'pree-YEH-teh-nah',
    prietenul: 'pree-YEH-teh-nool', probez: 'proh-BEZ', "problemă": 'proh-BLEH-muh',
    "profesoară": 'proh-feh-SWAH-ruh', profesor: 'proh-FEH-sor', prorocii: 'proh-ROH-chee', prosop: 'proh-SOP',
    pui: 'pooy', "pungă": 'POON-guh', putem: 'poo-TEM', "puteți": 'poo-TETSʸ', "puțin": 'poo-TSEEN',
    "pâine": 'PÎY-neh', "pâinea": 'PÎY-nyah', "până": 'PÎ-nuh', "păcat": 'puh-KAHT', "pădure": 'puh-DOO-reh',
    "pădurea": 'puh-DOO-ryah', "părere": 'puh-REH-reh', "părinții": 'puh-REEN-tsee', "păstor": 'puhs-TOR',
    rar: 'rahr', "rată": 'RAH-tuh', "rață": 'RAH-tsuh', realitate: 'reh-ah-lee-TAH-teh', repeta: 'reh-peh-TAH',
    "repeți": 'reh-PETSʸ', restaurant: 'res-tow-RAHNT', revedere: 'reh-veh-DEH-reh', rezervare: 'reh-zer-VAH-reh',
    rid: 'reed', rog: 'rog', "româna": 'roh-MÎ-nah', "române": 'roh-MÎ-neh', "românește": 'roh-mî-NESH-teh',
    "românia": 'roh-mî-NEE-yah', "română": 'roh-MÎ-nuh', "roșii": 'ROH-shee', "râd": 'rîd', "râs": 'rîs',
    "râu": 'rîw', "rătăcit": 'ruh-tuh-CHEET', "rău": 'ruhw', "s-a": 'sah', salut: 'sah-LOOT', sarmale: 'sahr-MAH-leh',
    sat: 'saht', satul: 'SAH-tool', sau: 'sow', schimb: 'skeemb', "scrie-mi": 'SKREE-yeh-mee', scriu: 'SKREE-oo',
    scump: 'skoomp', scuze: 'SKOO-zeh', se: 'seh', "se-nchine": 'sen-KEE-neh', seara: 'SYAH-rah', "seară": 'SYAH-ruh',
    sensibil: 'sen-SEE-beel', separat: 'seh-pah-RAHT', seri: 'serʸ', serios: 'seh-ree-OS', serviciu: 'ser-VEE-choo',
    serviciul: 'ser-VEE-chool', servus: 'SER-voos', sete: 'SEH-teh', sfert: 'sfert', "sfârșit": 'sfîr-SHEET',
    sibiu: 'see-BEEW', "situație": 'see-too-AH-tsee-yeh', "slavă": 'SLAH-vuh', slujba: 'SLOOZH-bah',
    soare: 'SWAH-reh', "soartă": 'SWAHR-tuh', somnul: 'SOM-nool', sora: 'SOH-rah', "soția": 'soh-TSEE-yah',
    "soțul": 'SOH-tsool', sper: 'sper', spital: 'spee-TAHL', spitalul: 'spee-TAH-lool', spre: 'spreh',
    spune: 'SPOO-neh', spus: 'spoos', stat: 'staht', stau: 'stow', "stația": 'STAH-tsee-ah',
    stomacul: 'stoh-MAH-kool', strada: 'STRAH-dah', stresat: 'streh-SAHT', "stresată": 'streh-SAH-tuh',
    stricat: 'stree-KAHT', student: 'stoo-DENT', "studentă": 'stoo-DEN-tuh', "studenți": 'stoo-DENTSʸ',
    "stânga": 'STÎN-gah', sun: 'soon', sunt: 'soont', suntem: 'SOON-tem', "sunteți": 'SOON-tetsʸ', "sună": 'SOO-nuh',
    "sună-mă": 'SOO-nuh-muh', super: 'SOO-per', "supă": 'SOO-puh', "supărați": 'soo-puh-RAHTSʸ', "sută": 'SOO-tuh',
    "sâmbătă": 'SÎM-buh-tuh', "să": 'suh', "să-mi": 'suhmʸ', "sănătate": 'suh-nuh-TAH-teh', "sănătos": 'suh-nuh-TOS',
    "săptămâna": 'suhp-tuh-MÎ-nah', "săptămâni": 'suhp-tuh-MÎNʸ', "săptămână": 'suhp-tuh-MÎ-nuh',
    "săturat": 'suh-too-RAHT', ta: 'tah', tare: 'TAH-reh', "tatăl": 'TAH-tuhl', taxi: 'TAHK-see', te: 'teh',
    "te-adânciră": 'tyah-dîn-CHEE-ruh', telefon: 'teh-leh-FON', telefonul: 'teh-leh-FOH-nool', timp: 'teemp',
    timpul: 'TEEM-pool', tine: 'TEE-neh', tirani: 'tee-RAHNʸ', toaleta: 'twah-LEH-tah', torit: 'toh-REET',
    tort: 'tort', tot: 'tot', totul: 'TOH-tool', "tradiție": 'trah-DEE-tsee-yeh', trainic: 'TRAHY-neek',
    traseul: 'trah-SEH-ool', trebui: 'treh-BOOY', trebuie: 'TREH-boo-yeh', trecut: 'treh-KOOT',
    "trecută": 'treh-KOO-tuh', trei: 'tray', treizeci: 'tray-ZECH', tren: 'tren', trenul: 'TREH-nool',
    trenuri: 'TREH-noorʸ', trist: 'treest', "tristă": 'TREES-tuh', tu: 'too', "târziu": 'tîr-ZEEW', "tăi": 'tuhy',
    "tău": 'tuhw', uit: 'ooyt', uita: 'ooy-TAH', uite: 'OOY-teh', ul: 'ool', un: 'oon', una: 'OO-nah',
    unde: 'OON-deh', universitate: 'oo-nee-ver-see-TAH-teh', unsprezece: 'OON-spreh-zeh-cheh', unu: 'OO-noo',
    "unșpe": 'OONSH-peh', "urmă": 'OOR-muh', "următoare": 'oor-muh-TWAH-reh', urs: 'oors', ursul: 'OOR-sool',
    "urși": 'oorshʸ', "v-am": 'vahm', va: 'vah', "vacanță": 'vah-KAHN-tsuh', vai: 'vahy', valiza: 'vah-LEE-zah',
    var: 'vahr', vara: 'VAH-rah', veche: 'VEH-keh', vedem: 'veh-DEM', vegetarian: 'veh-jeh-tah-ree-AHN',
    "vegetariană": 'veh-jeh-tah-ree-AH-nuh', venera: 'VEH-neh-rah', venit: 'veh-NEET', veste: 'VES-teh',
    viflaim: 'vee-flah-EEM', vii: 'vee', viitoare: 'vee-ee-TWAH-reh', vin: 'veen', vineri: 'VEE-nerʸ',
    vizitez: 'vee-zee-TEZ', vlad: 'vlahd', "voastră": 'VWAHS-truh', vom: 'vom', vorbesc: 'vor-BESK',
    "vorbește": 'vor-BESH-teh', "vorbești": 'vor-BESHTʸ', vorbi: 'vor-BEE', vorbim: 'vor-BEEM',
    "vorbiți": 'vor-BEETSʸ', vrea: 'vryah', vreau: 'vryow', vrei: 'vray', vreme: 'VREH-meh', vremea: 'VREH-myah',
    "vreți": 'vretsʸ', "vânt": 'vînt', "vântul": 'VÎN-tool', "vă": 'vuh', "văr": 'vuhr', "văzut": 'vuh-ZOOT',
    weekend: 'WEE-kend', wifi: 'WAHY-fahy', "zahăr": 'ZAH-huhr', zece: 'ZEH-cheh', zeci: 'zech', zero: 'ZEH-roh',
    zeu: 'zehw', zi: 'zee', zile: 'ZEE-leh', ziua: 'ZEE-wah', "îl": 'îl', "îmi": 'îmʸ', "împreună": 'îm-preh-OO-nuh',
    "în": 'în', "înainte": 'î-nah-EEN-teh', "începe": 'în-CHEH-peh', "încerc": 'în-CHERK', "închis": 'în-KEES',
    "încă": 'ÎN-kuh', "încălecat": 'în-kuh-leh-KAHT', "înot": 'î-NOT', "înseamnă": 'în-SYAHM-nuh',
    "însănătoșire": 'în-suh-nuh-toh-SHEE-reh', "întotdeauna": 'în-tot-DYOW-nah', "întreb": 'în-TREB',
    "întrebare": 'în-treh-BAH-reh', "întuneric": 'în-TOO-neh-reek', "întâi": 'în-TÎY', "întâmplat": 'în-tîm-PLAHT',
    "întârziat": 'în-tîr-ZYAHT', "întârziere": 'în-tîr-ZEE-yeh-reh', "înveți": 'în-VETSʸ', "înviat": 'în-vee-AHT',
    "învăț": 'în-VUHTS', "învățat": 'în-vuh-TSAHT', "înțeleg": 'în-tseh-LEG', "înțelegi": 'în-tseh-LEJ',
    "îți": 'îtsʸ', "șa": 'shah', "șapte": 'SHAHP-teh', "șase": 'SHAH-seh', "școala": 'SHKWAH-lah', "și": 'shee',
    "știu": 'shteew', "știut": 'shtee-OOT', "știți": 'shteetsʸ', "țară": 'TSAH-ruh', "țepeș": 'tseh-PESH',
    "ți-e": 'tsyeh', "ție": 'TSEE-yeh',
  };
  const V = { a: 'ah', e: 'eh', i: 'ee', o: 'oh', u: 'oo', 'ă': 'uh', 'â': 'î', 'î': 'î' };
  function guess(w) {
    const s = w.replace(/ch(?=[ei])/g, 'k').replace(/gh(?=[ei])/g, '¤').replace(/c(?=[ei])/g, '§').replace(/g(?=[ei])/g, '£').replace(/x/g, 'ks').replace(/c/g, 'k');
    const syl = s.match(/[^aeiouăâî]*[aeiouăâî](?:[^aeiouăâî]+$|[^aeiouăâî](?=[^aeiouăâî]))?/g) || [s];
    const strong = syl.length - (/[^aeiouăâî]$/.test(w) ? 1 : 2);
    return syl.map((x, i) => {
      const t = x.replace(/j/g, 'zh').replace(/[aeiouăâî]/g, c => V[c]).replace(/ș/g, 'sh').replace(/ț/g, 'ts').replace(/§/g, 'ch').replace(/£/g, 'j').replace(/¤/g, 'g');
      return syl.length > 1 && i === strong ? upper(t) : lower(t);
    }).join('-');
  }
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    const w = lower(wd);
    if (GUIDE[w]) return GUIDE[w];
    return w.split('-').filter(Boolean).map(p => GUIDE[p] || guess(p)).join('-');
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/ro.py reads this list too.
  const NAMES = ['cluj', 'brașov', 'sibiu', 'bucurești', 'românia', 'america', 'alex', 'andrei', 'ioana', 'dumnezeu', 'dumnezeu', 'domnului', 'doamne', 'isus', 'hristos', 'biblia', 'paște', 'crăciun', 'mărțișor', 'dracula', 'vlad', 'țepeș', 'ioane', 'viflaim', 'domnul', 'bucur', 'marte', 'mercur', 'venera'];
  const LET = 'A-Za-zĂÂÎȘȚăâîșț';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'ro',
    bcp47: 'ro-RO',
    name: 'Romanian',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Emil and Alina, until native
    // recordings replace them).
    speakers: { male: 'Andrei', female: 'Ioana' },
    testPhrase: 'Bună! Ce mai faci?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-romanian-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['ng']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Romanian sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZĂÂÎȘȚ]/.test(w) && !NAMES.includes(bare) && !/^[A-ZĂÂÎȘȚ]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Forms that change (sunt obosit | sunt obosită), and the learner's own name ({Andrei|Ioana}):
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
