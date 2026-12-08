'use strict';

/* Testi e contenuti del gioco. */
const TR = {
 "cs": {
  "← Menu": "← Menu",
  "Punti": "Body",
  "Livello": "Úroveň",
  "Pausa": "Pauza",
  "Mostra la traduzione sulle parole": "Zobrazit překlad u slov",
  "Gioca": "Hrát",
  "Le parole ti aspettano.": "Slova na tebe počkají.",
  "Riprendi": "Pokračovat",
  "Termina partita": "Ukončit hru",
  "punti": "body",
  "livello": "úroveň",
  "Gioca ancora": "Hrát znovu",
  "Cambia impostazioni": "Změnit nastavení",
  "Livello {n}": "Úroveň {n}",
  "Nuovo record!": "Nový rekord!",
  "Partita finita": "Konec hry",
  "Record con queste impostazioni: {n}": "Rekord s tímto nastavením: {n}",
  "Finisce in consonante ed è una persona o un animale: maschile animato.": "Končí na souhlásku a je to osoba nebo zvíře: mužský životný.",
  "Finisce in consonante ed è una cosa: maschile inanimato.": "Končí na souhlásku a je to věc: mužský neživotný.",
  "Finisce in consonante: tipico del maschile.": "Končí na souhlásku: typické pro mužský rod.",
  "Maschile nonostante la desinenza: da memorizzare.": "Mužský rod navzdory koncovce: je třeba si to zapamatovat.",
  "Finisce in -a: tipico del femminile.": "Končí na -a: typické pro ženský rod.",
  "Finisce in -e/-ě: spesso femminile.": "Končí na -e/-ě: často ženský rod.",
  "Le parole in -ost sono femminili.": "Slova na -ost jsou ženského rodu.",
  "Femminile anche se finisce in consonante: da memorizzare.": "Ženský rod, i když končí na souhlásku: je třeba si to zapamatovat.",
  "Le parole in -um sono neutre.": "Slova na -um jsou středního rodu.",
  "Finisce in -o: tipico del neutro.": "Končí na -o: typické pro střední rod.",
  "Finisce in -í: tipico del neutro.": "Končí na -í: typické pro střední rod.",
  "Le parole in -iště sono neutre.": "Slova na -iště jsou středního rodu.",
  "Neutro in -e/-ě: da memorizzare, molte parole così sono femminili.": "Střední rod na -e/-ě: je třeba si to zapamatovat, mnoho takových slov je ženského rodu.",
  "Neutro: da memorizzare.": "Střední rod: je třeba si to zapamatovat.",
  "Maschile anche se finisce in -a: indica un uomo.": "Mužský rod, i když končí na -a: označuje muže.",
  "Maschile anche se finisce in -e: indica un uomo.": "Mužský rod, i když končí na -e: označuje muže.",
  "Maschile animato: in ceco la farfalla è un \"lui\".": "Mužský životný: motýl je v češtině „on“.",
  "Maschile animato: in ceco la zanzara è un \"lui\".": "Mužský životný: komár je v češtině „on“.",
  "Neutro, come pondělí, nonostante la -ý finale.": "Střední rod jako pondělí, navzdory koncovému -ý.",
  "Neutro e indeclinabile, a differenza di káva.": "Střední rod a nesklonné, na rozdíl od slova káva.",
  "Neutro al singolare: to dítě. Il plurale děti si declina come femminile.": "V jednotném čísle střední rod: to dítě. Množné číslo děti se skloňuje jako ženský rod.",
  "Neutro anche se indica una ragazza.": "Střední rod, i když označuje dívku.",
  "Neutro: i nomi di cuccioli in -e/-ě sono neutri.": "Střední rod: názvy mláďat na -e/-ě jsou středního rodu.",
  "Neutro: si declina come kuře.": "Střední rod: skloňuje se jako kuře.",
  "Neutro di origine greca in -ma: to téma, to drama.": "Střední rod řeckého původu na -ma: to téma, to drama.",
  "Femminile in ceco: ta tramvaj, a differenza dell'italiano.": "V češtině ženský rod: ta tramvaj, na rozdíl od italštiny.",
  "Femminile in ceco: ta garáž, a differenza dell'italiano.": "V češtině ženský rod: ta garáž, na rozdíl od italštiny.",
  "Femminile in ceco: ta pláž.": "V češtině ženský rod: ta pláž.",
  "Femminile in ceco: ta sůl (il sale è femminile).": "V češtině ženský rod: ta sůl.",
  "Maschile inanimato: ten kámen (vzor kámen/stroj).": "Mužský neživotný: ten kámen (vzor kámen/stroj).",
  "Maschile inanimato: ten loket (il gomito è maschile in ceco).": "Mužský neživotný: ten loket.",
  "Maschile animato: tutti gli animali sono grammaticalmente animati.": "Mužský životný: zvířata mužského rodu jsou mluvnicky životná.",
  "Neutro in -e: to moře, to pole, to srdce, to vejce.": "Střední rod na -e: to moře, to pole, to srdce, to vejce.",
  "Neutro indeclinabile: to menu, to taxi, to kafe.": "Střední rod nesklonný: to menu, to taxi, to kafe.",
  "Al maschile l'aggettivo finisce in -ý.": "V mužském rodě končí přídavné jméno na -ý.",
  "Al femminile l'aggettivo finisce in -á.": "V ženském rodě končí přídavné jméno na -á.",
  "Al neutro l'aggettivo finisce in -é.": "Ve středním rodě končí přídavné jméno na -é.",
  "Collega l'aggettivo al suo nome": "Spoj přídavné jméno s jeho podstatným jménem",
  "Per ogni nome cadono tre aggettivi: uno maschile, uno femminile e uno neutro. Tocca il nome e poi l'aggettivo giusto, oppure trascina dall'uno all'altro: hezká radost, nové auto. La coppia giusta sparisce, anche quando le parole sono già a terra. Le parole che toccano terra restano lì, una sopra l'altra: se la pila arriva in cima, la partita finisce. Una coppia sbagliata non fa perdere, ma le parole restano lì.": "Ke každému podstatnému jménu padají tři přídavná jména: jedno mužského, jedno ženského a jedno středního rodu. Ťukni na podstatné jméno a pak na správné přídavné jméno, nebo táhni od jednoho k druhému: hezká radost, nové auto. Správná dvojice zmizí, i když slova už leží na zemi. Slova, která dopadnou na zem, tam zůstanou jedno na druhém: když hromada dosáhne až nahoru, hra končí. Kvůli špatné dvojici neprohraješ, ale slova zůstanou, kde jsou.",
  "Difficoltà": "Obtížnost",
  "Facile: conta solo il genere": "Lehká: počítá se jen rod",
  "Medio: più parole, più veloci": "Střední: víc slov a rychleji",
  "Difficile: conta anche il significato": "Těžká: počítá se i význam",
  "Al livello difficile la coppia deve anche avere senso: smutná smrt va bene, hezká smrt no.": "V těžké úrovni musí dvojice dávat i smysl: smutná smrt ano, hezká smrt ne.",
  "coppie": "dvojice",
  "Tocca un aggettivo e poi un nome, oppure trascina dall'uno all'altro. P mette in pausa.": "Ťukni na přídavné jméno a pak na podstatné jméno, nebo táhni od jednoho k druhému. P je pauza.",
  "Tocca un aggettivo e poi un nome, oppure trascina dall'uno all'altro.": "Ťukni na přídavné jméno a pak na podstatné jméno, nebo táhni od jednoho k druhému.",
  "Collega un aggettivo con un nome.": "Spoj přídavné jméno s podstatným jménem.",
  "No: {a} è {g}, si dice {c}.": "Ne: {a} je {g}, říká se {c}.",
  "No: {a} è {g}.": "Ne: {a} je {g}.",
  "maschile": "mužského rodu",
  "femminile": "ženského rodu",
  "neutro": "středního rodu",
  "La forma è giusta, ma «{p}» non ha senso.": "Tvar je správně, ale „{p}“ nedává smysl.",
  "La pila è arrivata in alto.": "Hromada dosáhla až nahoru.",
  "Variante": "Varianta",
  "Parole: rettangoli in pila": "Slova: obdélníky na sobě",
  "Forme: cadono con la gravità": "Tvary: padají s gravitací",
  "Le parole cadono dritte e si mettono in pila una sopra l'altra.": "Slova padají rovně a skládají se jedno na druhé.",
  "Cadono triangoli, cerchi, rombi, quadrati e rettangoli: rotolano, si girano e in fondo si ammucchiano come capita.": "Padají trojúhelníky, kruhy, kosočtverce, čtverce a obdélníky: koulejí se, převracejí a dole se nahromadí, jak to zrovna vyjde.",
  "Incastri: esagoni e triangoli": "Skládačka: šestiúhelníky a trojúhelníky",
  "Cadono esagoni e triangoli (un esagono è fatto di sei triangoli): appena toccano qualcosa, una calamita li fa scattare al loro posto. Una striscia piena da una parete all'altra, o un triangolo più grande, sparisce. Ogni tanto cadono anche quadrati e cerchi: non si incastrano, si tolgono solo con le coppie.": "Padají šestiúhelníky a trojúhelníky (šestiúhelník se skládá ze šesti trojúhelníků): jakmile se něčeho dotknou, magnet je zacvakne na místo. Plný pruh od stěny ke stěně nebo větší trojúhelník zmizí. Občas padají i čtverce a kruhy: nikam nezapadnou, zmizí jen ve dvojici.",
  "Triangolo pieno: sparisce!": "Celý trojúhelník: mizí!",
  "Striscia piena: sparisce!": "Plný pruh: mizí!"
 },
 "uk": {
  "← Menu": "← Меню",
  "Punti": "Бали",
  "Livello": "Рівень",
  "Pausa": "Пауза",
  "Mostra la traduzione sulle parole": "Показувати переклад на словах",
  "Gioca": "Грати",
  "Le parole ti aspettano.": "Слова на тебе чекають.",
  "Riprendi": "Продовжити",
  "Termina partita": "Завершити гру",
  "punti": "бали",
  "livello": "рівень",
  "Gioca ancora": "Грати ще",
  "Cambia impostazioni": "Змінити налаштування",
  "Livello {n}": "Рівень {n}",
  "Nuovo record!": "Новий рекорд!",
  "Partita finita": "Гру завершено",
  "Record con queste impostazioni: {n}": "Рекорд із цими налаштуваннями: {n}",
  "Finisce in consonante ed è una persona o un animale: maschile animato.": "Закінчується на приголосний і означає людину або тварину: чоловічий рід, істота.",
  "Finisce in consonante ed è una cosa: maschile inanimato.": "Закінчується на приголосний і означає річ: чоловічий рід, неістота.",
  "Finisce in consonante: tipico del maschile.": "Закінчується на приголосний: типово для чоловічого роду.",
  "Maschile nonostante la desinenza: da memorizzare.": "Чоловічий рід попри закінчення: це треба запам’ятати.",
  "Finisce in -a: tipico del femminile.": "Закінчується на -a: типово для жіночого роду.",
  "Finisce in -e/-ě: spesso femminile.": "Закінчується на -e/-ě: часто жіночий рід.",
  "Le parole in -ost sono femminili.": "Слова на -ost жіночого роду.",
  "Femminile anche se finisce in consonante: da memorizzare.": "Жіночий рід, хоча закінчується на приголосний: це треба запам’ятати.",
  "Le parole in -um sono neutre.": "Слова на -um середнього роду.",
  "Finisce in -o: tipico del neutro.": "Закінчується на -o: типово для середнього роду.",
  "Finisce in -í: tipico del neutro.": "Закінчується на -í: типово для середнього роду.",
  "Le parole in -iště sono neutre.": "Слова на -iště середнього роду.",
  "Neutro in -e/-ě: da memorizzare, molte parole così sono femminili.": "Середній рід на -e/-ě: це треба запам’ятати, бо багато таких слів жіночого роду.",
  "Neutro: da memorizzare.": "Середній рід: це треба запам’ятати.",
  "Maschile anche se finisce in -a: indica un uomo.": "Чоловічий рід, хоча закінчується на -a: означає чоловіка.",
  "Maschile anche se finisce in -e: indica un uomo.": "Чоловічий рід, хоча закінчується на -e: означає чоловіка.",
  "Maschile animato: in ceco la farfalla è un \"lui\".": "Чоловічий рід, істота: motýl у чеській, як і метелик в українській, це «він».",
  "Maschile animato: in ceco la zanzara è un \"lui\".": "Чоловічий рід, істота: komár у чеській, як і комар в українській, це «він».",
  "Neutro, come pondělí, nonostante la -ý finale.": "Середній рід, як pondělí, попри кінцеве -ý.",
  "Neutro e indeclinabile, a differenza di káva.": "Середній рід і не відмінюється, на відміну від káva.",
  "Neutro al singolare: to dítě. Il plurale děti si declina come femminile.": "В однині середній рід: to dítě. Множина děti відмінюється як жіночий рід.",
  "Neutro anche se indica una ragazza.": "Середній рід, хоча означає дівчину.",
  "Neutro: i nomi di cuccioli in -e/-ě sono neutri.": "Середній рід: назви малят на -e/-ě середнього роду.",
  "Neutro: si declina come kuře.": "Середній рід: відмінюється як kuře.",
  "Neutro di origine greca in -ma: to téma, to drama.": "Середній рід грецького походження на -ma: to téma, to drama.",
  "Femminile in ceco: ta tramvaj, a differenza dell'italiano.": "У чеській мові жіночий рід: ta tramvaj.",
  "Femminile in ceco: ta garáž, a differenza dell'italiano.": "У чеській мові жіночий рід: ta garáž.",
  "Femminile in ceco: ta pláž.": "У чеській мові жіночий рід: ta pláž.",
  "Femminile in ceco: ta sůl (il sale è femminile).": "У чеській мові жіночий рід: ta sůl (сіль).",
  "Maschile inanimato: ten kámen (vzor kámen/stroj).": "Чоловічий неістота: ten kámen (камінь).",
  "Maschile inanimato: ten loket (il gomito è maschile in ceco).": "Чоловічий неістота: ten loket (лікоть).",
  "Maschile animato: tutti gli animali sono grammaticalmente animati.": "Чоловічий істота: тварини чоловічого роду граматично є істотами.",
  "Neutro in -e: to moře, to pole, to srdce, to vejce.": "Середній рід на -e: to moře, to pole, to srdce, to vejce.",
  "Neutro indeclinabile: to menu, to taxi, to kafe.": "Середній рід невідмінюваний: to menu, to taxi, to kafe.",
  "Al maschile l'aggettivo finisce in -ý.": "У чоловічому роді прикметник закінчується на -ý.",
  "Al femminile l'aggettivo finisce in -á.": "У жіночому роді прикметник закінчується на -á.",
  "Al neutro l'aggettivo finisce in -é.": "У середньому роді прикметник закінчується на -é.",
  "Collega l'aggettivo al suo nome": "З’єднай прикметник з його іменником",
  "Per ogni nome cadono tre aggettivi: uno maschile, uno femminile e uno neutro. Tocca il nome e poi l'aggettivo giusto, oppure trascina dall'uno all'altro: hezká radost, nové auto. La coppia giusta sparisce, anche quando le parole sono già a terra. Le parole che toccano terra restano lì, una sopra l'altra: se la pila arriva in cima, la partita finisce. Una coppia sbagliata non fa perdere, ma le parole restano lì.": "До кожного іменника падають три прикметники: один чоловічого, один жіночого й один середнього роду. Торкнися іменника, а потім правильного прикметника, або протягни від одного до іншого: hezká radost, nové auto. Правильна пара зникає, навіть коли слова вже лежать на землі. Слова, що впали на землю, лишаються там одне на одному: коли купа дійде до самого верху, гра закінчується. Через неправильну пару ти не програєш, але слова лишаються на місці.",
  "Difficoltà": "Складність",
  "Facile: conta solo il genere": "Легкий: важить лише рід",
  "Medio: più parole, più veloci": "Середній: більше слів і швидше",
  "Difficile: conta anche il significato": "Складний: важить і значення",
  "Al livello difficile la coppia deve anche avere senso: smutná smrt va bene, hezká smrt no.": "На складному рівні пара має ще й мати сенс: smutná smrt підходить, hezká smrt ні.",
  "coppie": "пари",
  "Tocca un aggettivo e poi un nome, oppure trascina dall'uno all'altro. P mette in pausa.": "Торкнися прикметника, а потім іменника, або протягни від одного до іншого. P ставить на паузу.",
  "Tocca un aggettivo e poi un nome, oppure trascina dall'uno all'altro.": "Торкнися прикметника, а потім іменника, або протягни від одного до іншого.",
  "Collega un aggettivo con un nome.": "З’єднай прикметник з іменником.",
  "No: {a} è {g}, si dice {c}.": "Ні: {a} має {g}, кажуть {c}.",
  "No: {a} è {g}.": "Ні: {a} має {g}.",
  "maschile": "чоловічий рід",
  "femminile": "жіночий рід",
  "neutro": "середній рід",
  "La forma è giusta, ma «{p}» non ha senso.": "Форма правильна, але «{p}» не має сенсу.",
  "La pila è arrivata in alto.": "Купа дійшла до верху.",
  "Variante": "Варіант",
  "Parole: rettangoli in pila": "Слова: прямокутники стосом",
  "Forme: cadono con la gravità": "Фігури: падають із гравітацією",
  "Le parole cadono dritte e si mettono in pila una sopra l'altra.": "Слова падають рівно й складаються одне на одне.",
  "Cadono triangoli, cerchi, rombi, quadrati e rettangoli: rotolano, si girano e in fondo si ammucchiano come capita.": "Падають трикутники, круги, ромби, квадрати й прямокутники: вони котяться, перевертаються й унизу збираються в купу як прийдеться.",
  "Incastri: esagoni e triangoli": "Пазл: шестикутники й трикутники",
  "Cadono esagoni e triangoli (un esagono è fatto di sei triangoli): appena toccano qualcosa, una calamita li fa scattare al loro posto. Una striscia piena da una parete all'altra, o un triangolo più grande, sparisce. Ogni tanto cadono anche quadrati e cerchi: non si incastrano, si tolgono solo con le coppie.": "Падають шестикутники й трикутники (шестикутник складається з шести трикутників): щойно вони чогось торкнуться, магніт клацає їх на місце. Повна смуга від стіни до стіни або більший трикутник зникає. Іноді падають і квадрати та кола: вони нікуди не вписуються, зникають лише в парі.",
  "Triangolo pieno: sparisce!": "Цілий трикутник: зникає!",
  "Striscia piena: sparisce!": "Повна смуга: зникає!"
 }
};

/* Aggettivi duri: radice (+ ý, á, é), italiano, ucraino, tipi di nomi con cui la coppia ha senso.
   Tipi: P persone, A animali, F cibo e bevande, T oggetti, L luoghi, N natura e tempo atmosferico,
   D giorni e stagioni, E cose astratte, B cose brutte (malattia, morte). Il senso conta solo al livello difficile. */
const ADJ = [
  ['nov', 'nuovo', 'новий', 'PTLDE'],
  ['star', 'vecchio', 'старий', 'PATLNFE'],
  ['velk', 'grande', 'великий', 'PATLNFEBD'],
  ['mal', 'piccolo', 'малий', 'PATLNFE'],
  ['hezk', 'carino', 'гарний', 'PATLNDEF'],
  ['krásn', 'bello', 'красивий', 'PATLNDEF'],
  ['dobr', 'buono', 'добрий', 'PAFTLDE'],
  ['oblíben', 'preferito', 'улюблений', 'PAFTLDE'],
  ['smutn', 'triste', 'сумний', 'PADEB'],
  ['vesel', 'allegro', 'веселий', 'PADE'],
  ['zl', 'cattivo', 'злий', 'PAB'],
  ['tepl', 'caldo', 'теплий', 'FTNDL'],
  ['studen', 'freddo', 'холодний', 'FTNDL'],
  ['čerstv', 'fresco', 'свіжий', 'FN'],
  ['sladk', 'dolce', 'солодкий', 'FPAE'],
  ['drah', 'caro', 'дорогий', 'TFL'],
  ['čist', 'pulito', 'чистий', 'TLF'],
  ['zelen', 'verde', 'зелений', 'TNFL'],
  ['červen', 'rosso', 'червоний', 'TNFL'],
  ['těžk', 'pesante, difficile', 'важкий', 'TEBD'],
  ['dlouh', 'lungo', 'довгий', 'DTLEB'],
  ['tich', 'silenzioso', 'тихий', 'PALDE'],
  ['nemocn', 'malato', 'хворий', 'PA'],
  ['hladov', 'affamato', 'голодний', 'PA'],
  ['šťastn', 'felice', 'щасливий', 'PADE']
];

/* I nomi del gioco divisi per tipo. Genere e traduzioni vengono da WORDS. */
const KINDS = {
  P: 'muž kluk otec syn bratr dědeček táta kamarád učitel student lékař kuchař soused král herec kolega hrdina turista žena matka sestra dívka babička teta dcera učitelka studentka prodavačka herečka dítě děvče',
  A: 'pes kocour kůň pták medvěd vlk lev slon had motýl pavouk kočka kráva ryba myš kotě štěně kuře zvíře hříbě',
  F: 'chléb sýr čaj oběd pomeranč citron banán meloun koláč rohlík knedlík káva voda polévka hruška jahoda okurka paprika mrkev brambora pivo víno mléko maso jablko jídlo rajče vejce',
  T: 'stůl telefon počítač klíč batoh kufr deštník nůž talíř hrnek sešit svetr kabát kniha bota vidlička lampa taška tužka židle košile sukně lžíce láhev postel skříň okno auto kolo křeslo zrcadlo tričko letadlo loď tramvaj vlak autobus mýdlo',
  L: 'dům byt hrad most hotel obchod park les pokoj ostrov škola kavárna koupelna zahrada banka pošta ulice kuchyně nemocnice restaurace kancelář pláž město kino divadlo muzeum nádraží náměstí letiště hřiště řeka hora moře údolí',
  N: 'déšť sníh vítr strom květ kámen růže slunce nebe světlo',
  D: 'den týden měsíc rok večer pátek sobota středa neděle zima noc jaro léto ráno pondělí odpoledne',
  E: 'radost štěstí píseň báseň odpověď práce život svět zdraví pocit paměť',
  B: 'smrt nemoc bolest zlost starost past tíseň'
};

/* Elenco parole: parola|italiano|ucraino|nota facoltativa */
const WORDS = {
  ma: `muž|uomo|чоловік
kluk|ragazzo|хлопець
chlapec|ragazzo, bambino|хлопчик
otec|padre|батько
syn|figlio|син
bratr|fratello|брат
strýc|zio|дядько
dědeček|nonno|дідусь
tatínek|papà|татко
děda|nonno|дід|Maschile anche se finisce in -a: indica un uomo.
táta|papà|тато|Maschile anche se finisce in -a: indica un uomo.
kolega|collega (uomo)|колега|Maschile anche se finisce in -a: indica un uomo.
policista|poliziotto|поліцейський|Maschile anche se finisce in -a: indica un uomo.
turista|turista (uomo)|турист|Maschile anche se finisce in -a: indica un uomo.
soudce|giudice|суддя|Maschile anche se finisce in -e: indica un uomo.
průvodce|guida (uomo)|гід|Maschile anche se finisce in -e: indica un uomo.
kamarád|amico|друг
přítel|amico, fidanzato|друг, коханий
učitel|insegnante|учитель
student|studente|студент
lékař|medico|лікар
doktor|dottore|доктор
prodavač|commesso|продавець
řidič|autista|водій
kuchař|cuoco|кухар
číšník|cameriere|офіціант
soused|vicino di casa|сусід
host|ospite|гість
král|re|король
Čech|ceco|чех
Ital|italiano|італієць
pes|cane|пес
kocour|gatto (maschio)|кіт
kůň|cavallo|кінь
pták|uccello|птах
medvěd|orso|ведмідь
vlk|lupo|вовк
lev|leone|лев
býk|toro|бик
zajíc|lepre|заєць
ježek|riccio|їжак
slon|elefante|слон
had|serpente|змія
motýl|farfalla|метелик|Maschile animato: in ceco la farfalla è un "lui".
brouk|scarabeo|жук
komár|zanzara|комар|Maschile animato: in ceco la zanzara è un "lui".
předseda|presidente, capo|голова|Maschile anche se finisce in -a: indica un uomo.
starosta|sindaco|мер|Maschile anche se finisce in -a: indica un uomo.
hrdina|eroe|герой|Maschile anche se finisce in -a: indica un uomo.
fotbalista|calciatore|футболіст|Maschile anche se finisce in -a: indica un uomo.
houslista|violinista|скрипаль|Maschile anche se finisce in -a: indica un uomo.
hokejista|giocatore di hockey|хокеїст|Maschile anche se finisce in -a: indica un uomo.
zástupce|rappresentante, vice|заступник, представник|Maschile anche se finisce in -e: indica un uomo.
výrobce|produttore, fabbricante|виробник|Maschile anche se finisce in -e: indica un uomo.
ochránce|protettore, difensore|захисник|Maschile anche se finisce in -e: indica un uomo.
zrádce|traditore|зрадник|Maschile anche se finisce in -e: indica un uomo.
vládce|sovrano, governante|правитель|Maschile anche se finisce in -e: indica un uomo.
rádce|consigliere|радник|Maschile anche se finisce in -e: indica un uomo.
správce|amministratore, custode|керівник, управитель|Maschile anche se finisce in -e: indica un uomo.
kníže|principe, duca|князь|Maschile anche se finisce in -e: indica un uomo.
hrabě|conte|граф|Maschile anche se finisce in -e: indica un uomo.
papež|papa|папа римський
panovník|monarca, sovrano|монарх
čáp|cicogna|лелека|Maschile animato: tutti gli animali sono grammaticalmente animati.
kapr|carpa|короп|Maschile animato: tutti gli animali sono grammaticalmente animati.
pstruh|trota|форель|Maschile animato: tutti gli animali sono grammaticalmente animati.
losos|salmone|лосось|Maschile animato: tutti gli animali sono grammaticalmente animati.
červ|verme|черв'як|Maschile animato: tutti gli animali sono grammaticalmente animati.
pavouk|ragno|павук|Maschile animato: tutti gli animali sono grammaticalmente animati.
čmelák|bombo|джміль|Maschile animato: tutti gli animali sono grammaticalmente animati.
krtek|talpa|кріт|Maschile animato: tutti gli animali sono grammaticalmente animati.
hlemýžď|chiocciola|равлик|Maschile animato: tutti gli animali sono grammaticalmente animati.
beran|montone|баран|Maschile animato: tutti gli animali sono grammaticalmente animati.
kozel|caprone|цап|Maschile animato: tutti gli animali sono grammaticalmente animati.
kanec|cinghiale|вепр|Maschile animato: tutti gli animali sono grammaticalmente animati.
kohout|gallo|півень|Maschile animato: tutti gli animali sono grammaticalmente animati.
kačer|anatra maschio, germano|качур|Maschile animato: tutti gli animali sono grammaticalmente animati.
houser|oca maschio|гусак|Maschile animato: tutti gli animali sono grammaticalmente animati.
hřebec|stallone|жеребець|Maschile animato: tutti gli animali sono grammaticalmente animati.
herec|attore|актор
zpěvák|cantante (uomo)|співак
malíř|pittore|художник
spisovatel|scrittore|письменник
právník|avvocato|юрист
novinář|giornalista|журналіст
zákazník|cliente|клієнт`,

  mi: `dům|casa|дім
stůl|tavolo|стіл
byt|appartamento|квартира
hrad|castello|замок, фортеця
zámek|castello, serratura|замок
most|ponte|міст
vlak|treno|потяг
autobus|autobus|автобус
telefon|telefono|телефон
počítač|computer|комп’ютер
klíč|chiave|ключ
chléb|pane|хліб
sýr|formaggio|сир
čaj|tè|чай
déšť|pioggia|дощ
sníh|neve|сніг
vítr|vento|вітер
les|bosco|ліс
park|parco|парк
obchod|negozio|магазин
film|film|фільм
jazyk|lingua|мова, язик
den|giorno|день
týden|settimana|тиждень
měsíc|mese|місяць
rok|anno|рік
večer|sera|вечір
oběd|pranzo|обід
pátek|venerdì|п’ятниця
batoh|zaino|рюкзак
kufr|valigia|валіза
deštník|ombrello|парасолька
papír|carta|папір
dopis|lettera|лист
pokoj|stanza|кімната
koberec|tappeto|килим
nůž|coltello|ніж
talíř|piatto|тарілка
hrnek|tazza|чашка, кухоль
sešit|quaderno|зошит
ubrus|tovaglia|скатертина
svetr|maglione|светр
kabát|cappotto|пальто
stroj|macchina, apparecchio|машина, апарат
pomeranč|arancia|апельсин
citron|limone|лимон
banán|banana|банан
meloun|anguria|кавун
ostrov|isola|острів
strom|albero|дерево
květ|fiore|квітка
hřeben|pettine|гребінець
tunel|tunnel, galleria|тунель
hotel|albergo, hotel|готель
pytel|sacco|мішок
kotel|caldaia|котел
kámen|pietra, sasso|камінь|Maschile inanimato: ten kámen (vzor kámen/stroj).
kořen|radice|корінь
plamen|fiamma|полум'я
pramen|fonte, sorgente|джерело
loket|gomito|лікоть|Maschile inanimato: ten loket (il gomito è maschile in ceco).
ocet|aceto|оцет
výlet|gita, escursione|екскурсія
chřest|asparago|спаржа
strop|soffitto|стеля
kroj|costume tradizionale|традиційний стрій
závoj|velo|вуаль
stín|ombra|тінь
břeh|riva, sponda|берег
svět|mondo|світ
život|vita|життя
vzduch|aria|повітря
zákon|legge|закон
pocit|sensazione, sentimento|відчуття
důvod|motivo, ragione|причина
případ|caso|випадок
výsledek|risultato|результат
úkol|compito, esercizio|завдання
lístek|biglietto, fogliolina|квиток, листочок
koláč|torta, focaccia dolce|пиріг, пиріжок
rohlík|panino a mezzaluna|рогалик
knedlík|gnocco boemo|кнедлик
párek|wurstel|сосиска
hrnec|pentola|каструля
balkon|balcone|балкон
schod|gradino|сходинка
plot|recinzione, steccato|паркан`,

  f: `žena|donna|жінка
matka|madre|мати
sestra|sorella|сестра
dívka|ragazza|дівчина
holka|ragazza|дівчина
babička|nonna|бабуся
teta|zia|тітка
dcera|figlia|донька
kočka|gatta|кішка
kráva|mucca|корова
ryba|pesce|риба
kniha|libro|книга
škola|scuola|школа
káva|caffè|кава
voda|acqua|вода
polévka|minestra|суп
zelenina|verdura|овочі
hruška|pera|груша
jahoda|fragola|полуниця
okurka|cetriolo|огірок
paprika|peperone|перець
bota|scarpa|черевик
vidlička|forchetta|виделка
lampa|lampada|лампа
taška|borsa|сумка
tužka|matita|олівець
sobota|sabato|субота
středa|mercoledì|середа
řeka|fiume|річка
hora|montagna|гора
ruka|mano|рука
noha|gamba|нога
hlava|testa|голова
rodina|famiglia|сім’я
kavárna|caffetteria|кав’ярня
koupelna|bagno|ванна кімната
zahrada|giardino|сад
lednička|frigorifero|холодильник
banka|banca|банк
pošta|ufficio postale|пошта
jízdenka|biglietto|квиток
zima|inverno|зима
židle|sedia|стілець
tabule|lavagna|дошка
ulice|via|вулиця
kuchyně|cucina|кухня
cibule|cipolla|цибуля
nemocnice|ospedale|лікарня
lekce|lezione|урок
stanice|stazione, fermata|станція, зупинка
košile|camicia|сорочка
sukně|gonna|спідниця
lžíce|cucchiaio|ложка
země|terra, paese|земля, країна
růže|rosa|троянда
neděle|domenica|неділя
práce|lavoro|робота
restaurace|ristorante|ресторан
ložnice|camera da letto|спальня
kost|osso|кістка
radost|gioia|радість
místnost|stanza|кімната
noc|notte|ніч
pomoc|aiuto|допомога
věc|cosa|річ
řeč|lingua, discorso|мова, промова
myš|topo|миша
sůl|sale|сіль
tvář|viso, guancia|обличчя, щока
mrkev|carota|морква
krev|sangue|кров
láhev|bottiglia|пляшка
postel|letto|ліжко
píseň|canzone|пісня
skříň|armadio|шафа
zeď|muro|стіна
loď|nave|корабель
kolej|binario|колія
garáž|garage|гараж
tramvaj|tram|трамвай
kancelář|ufficio|офіс
pláž|spiaggia|пляж|Femminile in ceco: ta pláž.
čtvrť|quartiere|квартал, район
obec|comune, municipalità|громада, муніципалітет
moc|potere, forza|влада, сила
nemoc|malattia|хвороба
chuť|gusto, voglia, appetito|смак, апетит
smrt|morte|смерть
paměť|memoria|пам'ять
trať|binario, tratta ferroviaria|залізнична колія
síť|rete|мережа
rtuť|mercurio|ртуть
koupel|bagno (immersione)|ванна, купання
báseň|poesia|вірш
dáseň|gengiva|ясна
tíseň|angoscia, ansia|тривога, тиск
odpověď|risposta|відповідь
zpověď|confessione|сповідь
závěť|testamento|заповіт
cerkev|chiesa ortodossa|церква
pánev|padella, bacino|пательня
broskev|pesca (frutto)|персик
nit|filo per cucire|нитка
hrst|manciata, pugno|жменя
lest|astuzia, inganno|хитрість
čest|onore|честь
mast|pomata, unguento|мазь
past|trappola|пастка
zlost|rabbia|злість
starost|preoccupazione, cura|турбота
bolest|dolore|біль
rychlost|velocità|швидкість
minulost|passato|минуле
budoucnost|futuro|майбутнє
možnost|possibilità|можливість
společnost|società, compagnia|суспільство, компанія
příležitost|opportunità, occasione|можливість
vlastnost|caratteristica, proprietà|властивість
zkušenost|esperienza|досвід
odpovědnost|responsabilità|відповідальність
brambora|patata|картоплина
kolegyně|collega donna|колежанка
učitelka|insegnante donna|вчителька
studentka|studentessa|студентка
lékařka|dottoressa|лікарка
prodavačka|commessa|продавчиня
řidička|autista donna|водійка
kuchařka|cuoca, ricettario|кухарка
číšnice|cameriera|офіціантка
sousedka|vicina di casa|сусідка
herečka|attrice|акторка
zpěvačka|cantante donna|співачка
malířka|pittrice|художниця
spisovatelka|scrittrice|письменниця`,

  n: `okno|finestra|вікно
město|città|місто
auto|auto|автомобіль
kolo|bicicletta|велосипед
pivo|birra|пиво
víno|vino|вино
mléko|latte|молоко
maso|carne|м’ясо
jablko|mela|яблуко
jídlo|cibo|їжа
jaro|primavera|весна
léto|estate|літо
ráno|mattina|ранок
kino|cinema|кінотеатр
divadlo|teatro|театр
rádio|radio|радіо
metro|metropolitana|метро
křeslo|poltrona|крісло
zrcadlo|specchio|дзеркало
jméno|nome|ім’я
slovo|parola|слово
číslo|numero|число, номер
tělo|corpo|тіло
oko|occhio|око
ucho|orecchio|вухо
koleno|ginocchio|коліно
rameno|spalla|плече
břicho|pancia|живіт
dřevo|legno|деревина
zlato|oro|золото
sklo|vetro|скло
tričko|maglietta|футболка
pero|penna, piuma|ручка, перо
muzeum|museo|музей
centrum|centro|центр
nádraží|stazione ferroviaria|вокзал
náměstí|piazza|площа
pondělí|lunedì|понеділок
nádobí|stoviglie|посуд
oblečení|vestiti|одяг
zdraví|salute|здоров’я
štěstí|fortuna, felicità|щастя
počasí|tempo atmosferico|погода
cvičení|esercizio|вправа
úterý|martedì|вівторок|Neutro, come pondělí, nonostante la -ý finale.
moře|mare|море
slunce|sole|сонце
srdce|cuore|серце
pole|campo|поле
vejce|uovo|яйце
letiště|aeroporto|аеропорт
hřiště|campo da gioco|спортмайданчик
parkoviště|parcheggio|парковка
odpoledne|pomeriggio|пообіддя
nebe|cielo|небо
kafe|caffè (colloquiale)|кава (розмовне)|Neutro e indeclinabile, a differenza di káva.
dítě|bambino|дитина|Neutro al singolare: to dítě. Il plurale děti si declina come femminile.
děvče|ragazza|дівчина|Neutro anche se indica una ragazza.
kuře|pollo, pulcino|курча|Neutro: i nomi di cuccioli in -e/-ě sono neutri.
kotě|gattino|кошеня|Neutro: i nomi di cuccioli in -e/-ě sono neutri.
štěně|cucciolo di cane|цуценя|Neutro: i nomi di cuccioli in -e/-ě sono neutri.
tele|vitello|теля|Neutro: i nomi di cuccioli in -e/-ě sono neutri.
rajče|pomodoro|помідор|Neutro: si declina come kuře.
zvíře|animale|тварина|Neutro: si declina come kuře.
téma|tema, argomento|тема|Neutro di origine greca in -ma: to téma, to drama.
drama|dramma|драма|Neutro di origine greca in -ma: to téma, to drama.
klima|clima|клімат|Neutro di origine greca in -ma: to téma, to drama.
schodiště|scalinata, rampa di scale|сходи|Le parole in -iště sono neutre.
staveniště|cantiere edile|будівельний майданчик|Le parole in -iště sono neutre.
pracoviště|luogo di lavoro|робоче місце|Le parole in -iště sono neutre.
ohniště|focolare, punto fuoco|вогнище|Le parole in -iště sono neutre.
údolí|valle|долина
pobřeží|costa, litorale|узбережжя
století|secolo|століття
břemeno|fardello, peso|тягар
semeno|seme|насіння
hříbě|puledro|лоша|Neutro: i nomi di cuccioli in -e/-ě sono neutri.
kůzle|capretto|козеня|Neutro: i nomi di cuccioli in -e/-ě sono neutri.
medvídě|orsetto|ведмежа|Neutro: i nomi di cuccioli in -e/-ě sono neutri.
sele|maialino|порося|Neutro: i nomi di cuccioli in -e/-ě sono neutri.
koště|scopa|віник|Neutro: si declina come kuře.
poupě|bocciolo|бутон|Neutro: si declina come kuře.
doupě|tana, covo|лігво|Neutro: si declina come kuře.
menu|menu|меню|Neutro indeclinabile: to menu, to taxi, to kafe.
taxi|taxi|таксі|Neutro indeclinabile: to menu, to taxi, to kafe.
tabu|tabù|табу|Neutro indeclinabile: to menu, to taxi, to kafe.
gymnázium|liceo, ginnasio|гімназія|Le parole in -um sono neutre.
datum|data (del calendario)|дата|Le parole in -um sono neutre.
akvárium|acquario|акваріум|Le parole in -um sono neutre.
jubileum|giubileo, anniversario|ювілей|Le parole in -um sono neutre.
lano|corda|мотузка
bláto|fango|грязь
stříbro|argento|срібло
železo|ferro|залізо
světlo|luce|світло
mýdlo|sapone|мило
letadlo|aereo|літак`
};

/* English */
TR.en = {
  "← Menu": "← Menu",
  "Punti": "Points",
  "Livello": "Level",
  "Pausa": "Pause",
  "Mostra la traduzione sulle parole": "Show the translation on the words",
  "Gioca": "Play",
  "Le parole ti aspettano.": "The words are waiting for you.",
  "Riprendi": "Resume",
  "Termina partita": "End game",
  "punti": "points",
  "livello": "level",
  "Gioca ancora": "Play again",
  "Cambia impostazioni": "Change settings",
  "Livello {n}": "Level {n}",
  "Nuovo record!": "New record!",
  "Partita finita": "Game over",
  "Record con queste impostazioni: {n}": "Best with these settings: {n}",
  "Finisce in consonante ed è una persona o un animale: maschile animato.": "Ends in a consonant and is a person or an animal: masculine animate.",
  "Finisce in consonante ed è una cosa: maschile inanimato.": "Ends in a consonant and is a thing: masculine inanimate.",
  "Finisce in consonante: tipico del maschile.": "Ends in a consonant: typical of the masculine.",
  "Maschile nonostante la desinenza: da memorizzare.": "Masculine despite the ending: learn it by heart.",
  "Finisce in -a: tipico del femminile.": "Ends in -a: typical of the feminine.",
  "Finisce in -e/-ě: spesso femminile.": "Ends in -e/-ě: often feminine.",
  "Le parole in -ost sono femminili.": "Words ending in -ost are feminine.",
  "Femminile anche se finisce in consonante: da memorizzare.": "Feminine even though it ends in a consonant: learn it by heart.",
  "Le parole in -um sono neutre.": "Words ending in -um are neuter.",
  "Finisce in -o: tipico del neutro.": "Ends in -o: typical of the neuter.",
  "Finisce in -í: tipico del neutro.": "Ends in -í: typical of the neuter.",
  "Le parole in -iště sono neutre.": "Words ending in -iště are neuter.",
  "Neutro in -e/-ě: da memorizzare, molte parole così sono femminili.": "Neuter in -e/-ě: learn it by heart, many words like this are feminine.",
  "Neutro: da memorizzare.": "Neuter: learn it by heart.",
  "Maschile anche se finisce in -a: indica un uomo.": "Masculine even though it ends in -a: it refers to a man.",
  "Maschile anche se finisce in -e: indica un uomo.": "Masculine even though it ends in -e: it refers to a man.",
  "Maschile animato: in ceco la farfalla è un \"lui\".": "Masculine animate: in Czech the butterfly is a \"he\".",
  "Maschile animato: in ceco la zanzara è un \"lui\".": "Masculine animate: in Czech the mosquito is a \"he\".",
  "Neutro, come pondělí, nonostante la -ý finale.": "Neuter, like pondělí, despite the final -ý.",
  "Neutro e indeclinabile, a differenza di káva.": "Neuter and indeclinable, unlike káva.",
  "Neutro al singolare: to dítě. Il plurale děti si declina come femminile.": "Neuter in the singular: to dítě. The plural děti is declined as a feminine.",
  "Neutro anche se indica una ragazza.": "Neuter even though it refers to a girl.",
  "Neutro: i nomi di cuccioli in -e/-ě sono neutri.": "Neuter: names of young animals in -e/-ě are neuter.",
  "Neutro: si declina come kuře.": "Neuter: declined like kuře.",
  "Neutro di origine greca in -ma: to téma, to drama.": "Neuter of Greek origin in -ma: to téma, to drama.",
  "Femminile in ceco: ta tramvaj, a differenza dell'italiano.": "Feminine in Czech: ta tramvaj.",
  "Femminile in ceco: ta garáž, a differenza dell'italiano.": "Feminine in Czech: ta garáž.",
  "Femminile in ceco: ta pláž.": "Feminine in Czech: ta pláž.",
  "Femminile in ceco: ta sůl (il sale è femminile).": "Feminine in Czech: ta sůl (salt is feminine).",
  "Maschile inanimato: ten kámen (vzor kámen/stroj).": "Masculine inanimate: ten kámen (pattern kámen/stroj).",
  "Maschile inanimato: ten loket (il gomito è maschile in ceco).": "Masculine inanimate: ten loket (the elbow is masculine in Czech).",
  "Maschile animato: tutti gli animali sono grammaticalmente animati.": "Masculine animate: all animals are grammatically animate.",
  "Neutro in -e: to moře, to pole, to srdce, to vejce.": "Neuter in -e: to moře, to pole, to srdce, to vejce.",
  "Neutro indeclinabile: to menu, to taxi, to kafe.": "Indeclinable neuter: to menu, to taxi, to kafe.",
  "Al maschile l'aggettivo finisce in -ý.": "In the masculine the adjective ends in -ý.",
  "Al femminile l'aggettivo finisce in -á.": "In the feminine the adjective ends in -á.",
  "Al neutro l'aggettivo finisce in -é.": "In the neuter the adjective ends in -é.",
  "Collega l'aggettivo al suo nome": "Connect the adjective to its noun",
  "Per ogni nome cadono tre aggettivi: uno maschile, uno femminile e uno neutro. Tocca il nome e poi l'aggettivo giusto, oppure trascina dall'uno all'altro: hezká radost, nové auto. La coppia giusta sparisce, anche quando le parole sono già a terra. Le parole che toccano terra restano lì, una sopra l'altra: se la pila arriva in cima, la partita finisce. Una coppia sbagliata non fa perdere, ma le parole restano lì.": "For every noun three adjectives fall: one masculine, one feminine and one neuter. Tap the noun and then the right adjective, or drag from one to the other: hezká radost, nové auto. A right pair disappears, even when the words are already on the ground. Words that hit the ground stay there, one on top of the other: if the pile reaches the top, the game is over. A wrong pair does not lose the game, but the words stay where they are.",
  "Difficoltà": "Difficulty",
  "Facile: conta solo il genere": "Easy: only the gender counts",
  "Medio: più parole, più veloci": "Medium: more words, faster",
  "Difficile: conta anche il significato": "Hard: the meaning counts too",
  "Al livello difficile la coppia deve anche avere senso: smutná smrt va bene, hezká smrt no.": "At the hard level the pair must also make sense: smutná smrt is fine, hezká smrt is not.",
  "coppie": "pairs",
  "Tocca un aggettivo e poi un nome, oppure trascina dall'uno all'altro. P mette in pausa.": "Tap an adjective and then a noun, or drag from one to the other. P pauses the game.",
  "Tocca un aggettivo e poi un nome, oppure trascina dall'uno all'altro.": "Tap an adjective and then a noun, or drag from one to the other.",
  "Collega un aggettivo con un nome.": "Connect an adjective with a noun.",
  "No: {a} è {g}, si dice {c}.": "No: {a} is {g}, you say {c}.",
  "No: {a} è {g}.": "No: {a} is {g}.",
  "maschile": "masculine",
  "femminile": "feminine",
  "neutro": "neuter",
  "La forma è giusta, ma «{p}» non ha senso.": "The form is right, but “{p}” makes no sense.",
  "La pila è arrivata in alto.": "The pile reached the top.",
  "Variante": "Variant",
  "Parole: rettangoli in pila": "Words: rectangles in a stack",
  "Forme: cadono con la gravità": "Shapes: they fall with gravity",
  "Le parole cadono dritte e si mettono in pila una sopra l'altra.": "The words fall straight down and stack on top of each other.",
  "Cadono triangoli, cerchi, rombi, quadrati e rettangoli: rotolano, si girano e in fondo si ammucchiano come capita.": "Triangles, circles, diamonds, squares and rectangles fall: they roll, tip over and pile up at the bottom any old way.",
  "Incastri: esagoni e triangoli": "Puzzle: hexagons and triangles",
  "Cadono esagoni e triangoli (un esagono è fatto di sei triangoli): appena toccano qualcosa, una calamita li fa scattare al loro posto. Una striscia piena da una parete all'altra, o un triangolo più grande, sparisce. Ogni tanto cadono anche quadrati e cerchi: non si incastrano, si tolgono solo con le coppie.": "Hexagons and triangles fall (a hexagon is made of six triangles): as soon as they touch something, a magnet clicks them into place. A full strip from wall to wall, or a bigger triangle, disappears. Now and then squares and circles fall too: they don't fit anywhere and only go away in a pair.",
  "Triangolo pieno: sparisce!": "Full triangle: it disappears!",
  "Striscia piena: sparisce!": "Full strip: it disappears!",
  "uomo": "man",
  "ragazzo": "boy",
  "ragazzo, bambino": "boy, child",
  "collega (uomo)": "colleague (man)",
  "turista (uomo)": "tourist (man)",
  "guida (uomo)": "guide (man)",
  "amico, fidanzato": "friend, boyfriend",
  "ceco": "Czech",
  "italiano": "Italian",
  "gatto (maschio)": "cat (male)",
  "presidente, capo": "president, boss",
  "calciatore": "footballer",
  "giocatore di hockey": "hockey player",
  "rappresentante, vice": "representative, deputy",
  "produttore, fabbricante": "producer, manufacturer",
  "protettore, difensore": "protector, defender",
  "traditore": "traitor",
  "sovrano, governante": "ruler",
  "consigliere": "adviser",
  "amministratore, custode": "administrator, caretaker",
  "principe, duca": "prince, duke",
  "conte": "count",
  "papa": "pope",
  "monarca, sovrano": "monarch",
  "trota": "trout",
  "salmone": "salmon",
  "verme": "worm",
  "bombo": "bumblebee",
  "chiocciola": "snail",
  "montone": "ram",
  "caprone": "billy goat",
  "cinghiale": "wild boar",
  "anatra maschio, germano": "drake",
  "oca maschio": "gander",
  "stallone": "stallion",
  "cantante (uomo)": "singer (man)",
  "avvocato": "lawyer",
  "mese": "month",
  "macchina, apparecchio": "machine, device",
  "fiore": "flower",
  "tunnel, galleria": "tunnel",
  "albergo, hotel": "hotel",
  "sacco": "sack",
  "caldaia": "boiler",
  "pietra, sasso": "stone",
  "fiamma": "flame",
  "fonte, sorgente": "spring, source",
  "aceto": "vinegar",
  "gita, escursione": "trip, excursion",
  "asparago": "asparagus",
  "costume tradizionale": "traditional costume",
  "riva, sponda": "bank, shore",
  "sensazione, sentimento": "feeling",
  "motivo, ragione": "reason",
  "compito, esercizio": "task, exercise",
  "biglietto, fogliolina": "ticket, slip of paper",
  "torta, focaccia dolce": "cake, sweet bread",
  "panino a mezzaluna": "crescent roll",
  "wurstel": "sausage",
  "gradino": "step",
  "recinzione, steccato": "fence",
  "gatta": "cat (female)",
  "caffetteria": "café",
  "frigorifero": "fridge",
  "biglietto": "ticket",
  "terra, paese": "land, country",
  "viso, guancia": "face, cheek",
  "quartiere": "district",
  "comune, municipalità": "municipality",
  "potere, forza": "power, strength",
  "gusto, voglia, appetito": "taste, appetite",
  "binario, tratta ferroviaria": "railway track",
  "rete": "net",
  "mercurio": "mercury",
  "bagno (immersione)": "bath",
  "gengiva": "gum (in the mouth)",
  "angoscia, ansia": "anxiety",
  "confessione": "confession",
  "testamento": "will (testament)",
  "chiesa ortodossa": "Orthodox church",
  "padella, bacino": "pan, basin",
  "pesca (frutto)": "peach",
  "filo per cucire": "sewing thread",
  "manciata, pugno": "handful",
  "astuzia, inganno": "cunning, trick",
  "pomata, unguento": "ointment",
  "rabbia": "rage",
  "preoccupazione, cura": "worry, care",
  "società, compagnia": "society, company",
  "opportunità, occasione": "opportunity",
  "caratteristica, proprietà": "characteristic, property",
  "collega donna": "colleague (woman)",
  "insegnante donna": "teacher (woman)",
  "autista donna": "driver (woman)",
  "cuoca, ricettario": "cook (woman), cookbook",
  "cameriera": "waitress",
  "cantante donna": "singer (woman)",
  "pittrice": "painter (woman)",
  "scrittrice": "writer (woman)",
  "auto": "car",
  "mattina": "morning",
  "oro": "gold",
  "vetro": "glass",
  "penna, piuma": "pen, feather",
  "stazione ferroviaria": "railway station",
  "fortuna, felicità": "luck, happiness",
  "tempo atmosferico": "weather",
  "pollo, pulcino": "chicken, chick",
  "cucciolo di cane": "puppy",
  "animale": "animal",
  "tema, argomento": "topic, theme",
  "dramma": "drama",
  "clima": "climate",
  "scalinata, rampa di scale": "staircase",
  "cantiere edile": "building site",
  "luogo di lavoro": "workplace",
  "focolare, punto fuoco": "hearth, focal point",
  "costa, litorale": "coast",
  "fardello, peso": "burden",
  "seme": "seed",
  "capretto": "kid (young goat)",
  "orsetto": "little bear",
  "maialino": "piglet",
  "bocciolo": "bud",
  "tana, covo": "den, lair",
  "menu": "menu",
  "tabù": "taboo",
  "liceo, ginnasio": "grammar school",
  "data (del calendario)": "date (in the calendar)",
  "giubileo, anniversario": "jubilee, anniversary",
  "fango": "mud",
  "luce": "light",
  "padre": "father",
  "figlio": "son",
  "fratello": "brother",
  "zio": "uncle",
  "nonno": "grandfather",
  "papà": "dad",
  "poliziotto": "police officer",
  "giudice": "judge",
  "amico": "friend",
  "insegnante": "teacher",
  "studente": "student",
  "medico": "doctor",
  "dottore": "doctor",
  "commesso": "shop assistant",
  "autista": "driver",
  "cuoco": "cook",
  "cameriere": "waiter",
  "vicino di casa": "neighbour",
  "ospite": "guest",
  "re": "king",
  "cane": "dog",
  "cavallo": "horse",
  "uccello": "bird",
  "orso": "bear",
  "lupo": "wolf",
  "leone": "lion",
  "toro": "bull",
  "lepre": "hare",
  "riccio": "hedgehog",
  "elefante": "elephant",
  "serpente": "snake",
  "farfalla": "butterfly",
  "scarabeo": "beetle",
  "zanzara": "mosquito",
  "sindaco": "mayor",
  "eroe": "hero",
  "violinista": "violinist",
  "cicogna": "stork",
  "carpa": "carp",
  "ragno": "spider",
  "talpa": "mole",
  "gallo": "cockerel",
  "attore": "actor",
  "pittore": "painter",
  "scrittore": "writer",
  "giornalista": "journalist",
  "cliente": "customer",
  "casa": "house",
  "tavolo": "table",
  "appartamento": "flat",
  "castello": "castle",
  "castello, serratura": "castle, lock",
  "ponte": "bridge",
  "treno": "train",
  "autobus": "bus",
  "telefono": "telephone",
  "computer": "computer",
  "chiave": "key",
  "pane": "bread",
  "formaggio": "cheese",
  "tè": "tea",
  "pioggia": "rain",
  "neve": "snow",
  "vento": "wind",
  "bosco": "forest",
  "parco": "park",
  "negozio": "shop",
  "film": "film",
  "lingua": "tongue, language",
  "giorno": "day",
  "settimana": "week",
  "anno": "year",
  "sera": "evening",
  "pranzo": "lunch",
  "venerdì": "Friday",
  "zaino": "backpack",
  "valigia": "suitcase",
  "ombrello": "umbrella",
  "carta": "paper",
  "lettera": "letter",
  "stanza": "room",
  "tappeto": "carpet",
  "coltello": "knife",
  "piatto": "plate",
  "tazza": "mug",
  "quaderno": "exercise book",
  "tovaglia": "tablecloth",
  "maglione": "jumper",
  "cappotto": "coat",
  "arancia": "orange",
  "limone": "lemon",
  "banana": "banana",
  "anguria": "watermelon",
  "isola": "island",
  "albero": "tree",
  "pettine": "comb",
  "radice": "root",
  "gomito": "elbow",
  "soffitto": "ceiling",
  "velo": "veil",
  "ombra": "shadow",
  "mondo": "world",
  "vita": "life",
  "aria": "air",
  "legge": "law",
  "caso": "case",
  "risultato": "result",
  "gnocco boemo": "Czech dumpling",
  "pentola": "pot",
  "balcone": "balcony",
  "donna": "woman",
  "madre": "mother",
  "sorella": "sister",
  "ragazza": "girl",
  "nonna": "grandmother",
  "zia": "aunt",
  "figlia": "daughter",
  "mucca": "cow",
  "pesce": "fish",
  "libro": "book",
  "scuola": "school",
  "caffè": "coffee",
  "acqua": "water",
  "minestra": "soup",
  "verdura": "vegetables",
  "pera": "pear",
  "fragola": "strawberry",
  "cetriolo": "cucumber",
  "peperone": "pepper (vegetable)",
  "scarpa": "shoe",
  "forchetta": "fork",
  "lampada": "lamp",
  "borsa": "bag",
  "matita": "pencil",
  "sabato": "Saturday",
  "mercoledì": "Wednesday",
  "fiume": "river",
  "montagna": "mountain",
  "mano": "hand",
  "gamba": "leg, foot",
  "testa": "head",
  "famiglia": "family",
  "bagno": "bathroom",
  "giardino": "garden",
  "banca": "bank",
  "ufficio postale": "post office",
  "inverno": "winter",
  "sedia": "chair",
  "lavagna": "blackboard",
  "via": "street",
  "cucina": "kitchen",
  "cipolla": "onion",
  "ospedale": "hospital",
  "lezione": "lesson",
  "stazione, fermata": "station, stop",
  "camicia": "shirt",
  "gonna": "skirt",
  "cucchiaio": "spoon",
  "rosa": "rose",
  "domenica": "Sunday",
  "lavoro": "work",
  "ristorante": "restaurant",
  "camera da letto": "bedroom",
  "osso": "bone",
  "gioia": "joy",
  "notte": "night",
  "aiuto": "help",
  "cosa": "thing",
  "lingua, discorso": "speech, language",
  "topo": "mouse",
  "sale": "salt",
  "carota": "carrot",
  "sangue": "blood",
  "bottiglia": "bottle",
  "letto": "bed",
  "canzone": "song",
  "armadio": "wardrobe",
  "muro": "wall",
  "nave": "ship",
  "binario": "rail track",
  "garage": "garage",
  "tram": "tram",
  "ufficio": "office",
  "spiaggia": "beach",
  "malattia": "illness",
  "morte": "death",
  "memoria": "memory",
  "poesia": "poem",
  "risposta": "answer",
  "onore": "honour",
  "trappola": "trap",
  "dolore": "pain",
  "velocità": "speed",
  "passato": "past",
  "futuro": "future",
  "possibilità": "possibility",
  "esperienza": "experience",
  "responsabilità": "responsibility",
  "patata": "potato",
  "studentessa": "student (female)",
  "dottoressa": "doctor (female)",
  "commessa": "shop assistant (female)",
  "vicina di casa": "neighbour (female)",
  "attrice": "actress",
  "finestra": "window",
  "città": "town, city",
  "bicicletta": "bicycle",
  "birra": "beer",
  "vino": "wine",
  "latte": "milk",
  "carne": "meat",
  "mela": "apple",
  "cibo": "food",
  "primavera": "spring",
  "estate": "summer",
  "cinema": "cinema",
  "teatro": "theatre",
  "radio": "radio",
  "metropolitana": "underground (metro)",
  "poltrona": "armchair",
  "specchio": "mirror",
  "nome": "name",
  "parola": "word",
  "numero": "number",
  "corpo": "body",
  "occhio": "eye",
  "orecchio": "ear",
  "ginocchio": "knee",
  "spalla": "shoulder",
  "pancia": "belly",
  "legno": "wood",
  "maglietta": "T-shirt",
  "museo": "museum",
  "centro": "centre",
  "piazza": "square",
  "lunedì": "Monday",
  "stoviglie": "dishes",
  "vestiti": "clothes",
  "salute": "health",
  "esercizio": "exercise",
  "martedì": "Tuesday",
  "mare": "sea",
  "sole": "sun",
  "cuore": "heart",
  "campo": "field",
  "uovo": "egg",
  "aeroporto": "airport",
  "campo da gioco": "playground",
  "parcheggio": "car park",
  "pomeriggio": "afternoon",
  "cielo": "sky",
  "caffè (colloquiale)": "coffee (colloquial)",
  "bambino": "child",
  "gattino": "kitten",
  "vitello": "calf",
  "pomodoro": "tomato",
  "valle": "valley",
  "secolo": "century",
  "puledro": "foal",
  "scopa": "broom",
  "taxi": "taxi",
  "acquario": "aquarium",
  "corda": "rope",
  "argento": "silver",
  "ferro": "iron",
  "sapone": "soap",
  "aereo": "plane",
  "nuovo": "new",
  "vecchio": "old",
  "grande": "big",
  "piccolo": "small",
  "carino": "pretty",
  "bello": "beautiful",
  "buono": "good",
  "preferito": "favourite",
  "caro": "expensive",
  "pulito": "clean",
  "verde": "green",
  "rosso": "red",
  "triste": "sad",
  "allegro": "cheerful",
  "cattivo": "nasty, evil",
  "caldo": "warm",
  "freddo": "cold",
  "fresco": "fresh",
  "dolce": "sweet",
  "pesante, difficile": "heavy, hard",
  "lungo": "long",
  "silenzioso": "quiet",
  "malato": "ill",
  "affamato": "hungry",
  "felice": "happy"
};
