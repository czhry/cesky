'use strict';

/* Týden Novákových: la settimana, i posti nuovi, le persone nuove, gli obiettivi, la raccolta e il giallo del gatto.
   I testi nuovi hanno l'inglese accanto: [it, cs, uk, en] per compiti, spiegazioni e nomi;
   [it, uk, en] per le traduzioni delle battute e delle risposte. */

/* ---------- Costruttori dei dialoghi ----------
   Q: scegli la frase giusta. ok = [ceco, [it, uk, en], spiegazione, {altro}]; bad = [ceco, spiegazione].
   QL: come Q, ma la battuta si ascolta (si legge solo dopo).
   QS: componi la parola con le lettere. gap: la frase con ___; bad: forme sbagliate previste [forma, spiegazione].
   QO: metti in ordine le parole (o le frasi, separate da |).
   QP: dai la cosa che ti chiedono (come a prší), più giri.
   QX: pexeso, parola ceca e figura.
   QC: dai il resto con le monete.
   QR: dalle indicazioni, il percorso con le frecce. */
const Q = (who, say, it, task, ok, ...bad) => ({ who, say, it, task,
  ch: [{ t: ok[0], tr: ok[1], why: ok[2], ok: true, ...(ok[3] || {}) }, ...bad.map(b => ({ t: b[0], why: b[1] }))] });
const QL = (who, say, it, task, ok, ...bad) => ({ ...Q(who, say, it, task, ok, ...bad), kind: 'listen' });
const QS = (who, say, it, task, gap, word, tr, why, bad = [], extra = {}) => ({ kind: 'spell', who, say, it, task, gap, word, tr, why, bad, ...extra });
const QO = (who, say, it, task, sentence, tr, why, extra = {}) => ({ kind: 'order', who, say, it, task, sentence, tr, why, ...extra });
const QP = (who, say, it, task, pick, extra = {}) => ({ kind: 'pick', who, say, it, task, ...pick, ...extra });
const QX = (who, say, it, task, pairs, extra = {}) => ({ kind: 'pexeso', who, say, it, task, pairs, ...extra });
const QC = (who, say, it, task, price, paid, extra = {}) => ({ kind: 'coins', who, say, it, task, price, paid, ...extra });
/* QR: la strada. route = le mosse in ordine (rovně, doleva, doprava, zpátky). */
const QR = (who, say, it, task, route, why, extra = {}) => ({ kind: 'route', who, say, it, task, route, why, ...extra });

/* ---------- La settimana ----------
   weather: sun, rain, cloud, cold. start/end in minuti; shopUntil: il negozio chiude prima (sabato). */
const DAYS = [
  { id: 'po', name: ['Lunedì', 'Pondělí', 'Понеділок', 'Monday'], weather: 'sun', start: 450, end: 1080 },
  { id: 'ut', name: ['Martedì', 'Úterý', 'Вівторок', 'Tuesday'], weather: 'rain', start: 450, end: 1080 },
  { id: 'st', name: ['Mercoledì', 'Středa', 'Середа', 'Wednesday'], weather: 'cloud', start: 450, end: 1080 },
  { id: 'ct', name: ['Giovedì', 'Čtvrtek', 'Четвер', 'Thursday'], weather: 'sun', start: 450, end: 1080 },
  { id: 'pa', name: ['Venerdì', 'Pátek', 'П’ятниця', 'Friday'], weather: 'cold', start: 450, end: 1080 },
  { id: 'so', name: ['Sabato: la festa del paese', 'Sobota: posvícení', 'Субота: сільське свято', 'Saturday: the village fair'], weather: 'sun', start: 480, end: 1080, shopUntil: 720 }
];
const WEATHER_ICON = { sun: '☀️', rain: '🌧️', cloud: '☁️', cold: '🧣' };

/* ---------- Posti nuovi ----------
   X binari  O divano  N aiuola  V bancarella. out: all'aperto (pioggia e luce del giorno). days: solo quei giorni. */
SCENES.push(
  { id: 'doma', icon: '🏠', name: ['Casa Novák', 'Doma u Nováků', 'Удома в Новаків', 'The Nováks’ home'], entry: [4, 9], map: [
    '##########',
    '#KKL,,,,O#',
    '#,,,,,,,O#',
    '#,,BB,,,,#',
    '#,,BB,,,,#',
    '#,,,,,,,,#',
    '####D#####',
    '..........',
    '.NN..T.NN.',
    '..........',
    '++++++++++',
    '==========',
    'TTTTTTTTTT'] },
  { id: 'posta', icon: '📮', name: ['L’ufficio postale', 'Pošta', 'Пошта', 'The post office'], entry: [4, 8], map: [
    'WWWWWWWWWW',
    'WSSS,CCCCW',
    'W,,,,,,,,W',
    'W,,,,,,,,W',
    'W,B,,,,B,W',
    'W,,,,,,,,W',
    'WWWWDWWWWW',
    '++++++++++',
    '..........',
    'T..T..T..T',
    '..........',
    '==========',
    '++++++++++'] },
  { id: 'urad', icon: '🏛️', name: ['Il municipio', 'Obecní úřad', 'Сільська рада', 'The town hall'], entry: [4, 6], map: [
    'WWWWWWWWWW',
    'W__C__C__W',
    'W________W',
    'W_B____B_W',
    'W________W',
    'WWWWDWWWWW',
    '++++++++++',
    '.T..T..T..',
    '..........',
    '.N..N..N..',
    '..........',
    '==========',
    '++++++++++'] },
  { id: 'hospoda', icon: '🍺', name: ['L’osteria', 'Hospoda', 'Корчма', 'The pub'], entry: [4, 9], map: [
    '##########',
    '#CCCCC,LL#',
    '#,,,,,,,,#',
    '#,BB,,BB,#',
    '#,,,,,,,,#',
    '#,BB,,BB,#',
    '#,,,,,,,,#',
    '####D#####',
    '++++++++++',
    '..T....T..',
    '..........',
    '==========',
    '++++++++++'] },
  { id: 'nadrazi', icon: '🚉', name: ['La stazione', 'Nádraží', 'Вокзал', 'The railway station'], entry: [5, 9], out: true, map: [
    '..........',
    'XXXXXXXXXX',
    'XXXXXXXXXX',
    '++++++++++',
    '++++++++++',
    'RRRRR+RRRR',
    'HHDHH+HHDH',
    '..........',
    '..T....T..',
    '++++++++++',
    '==========',
    '++++++++++',
    'TTTTTTTTTT'] },
  { id: 'rybnik', icon: '🎣', name: ['Lo stagno e il bosco', 'Rybník a les', 'Ставок і ліс', 'The pond and the woods'], entry: [4, 11], out: true, map: [
    'TTTTTTTTTT',
    'TT.~~~~.TT',
    'T.~~~~~~.T',
    'T.~~~~~~.T',
    'T..~~~~..T',
    'T........T',
    'T.B....T.T',
    'T........T',
    'TT..T...TT',
    'T........T',
    'T.T....T.T',
    '++++++++++',
    'TTTTTTTTTT'] },
  { id: 'gympl', icon: '🎓', name: ['Il liceo in città', 'Gymnázium ve městě', 'Гімназія в місті', 'The grammar school in town'], entry: [5, 10], map: [
    'WWWWWWWWWWWW',
    'W__________W',
    'W_BB_BB_BB_W',
    'W__________W',
    'W_BB_BB_BB_W',
    'W__________W',
    'WWWWWDWWWWWW',
    'W,,,,,,,,,,W',
    'W,,,,,,,,,,W',
    'WWWWWDWWWWWW',
    '++++++++++++',
    '............',
    '============'] },
  { id: 'praha', icon: '🏰', name: ['Praga', 'Praha', 'Прага', 'Prague'], entry: [5, 12], out: true, days: ['ct'], far: 40, map: [
    'RRRRR+RRRR',
    'HHDHH+HHDH',
    '++++++++++',
    '+V+++++V++',
    '++++++++++',
    'XXXX==XXXX',
    '++++++++++',
    '~~~~++~~~~',
    '~~~~++~~~~',
    '~~~~++~~~~',
    '++++++++++',
    '+T++++++T+',
    '++++++++++'] }
);
/* I posti di prima: all'aperto o no. */
for (const id of ['vesnice', 'farmy', 'park']) sceneById0(id).out = true;
function sceneById0(id) { return SCENES.find(s => s.id === id); }

/* Tutti cominciano la giornata a casa, tranne Jana che apre il negozio. */
for (const [id, x, y] of [['tata', 6, 4], ['klarka', 2, 4], ['babicka', 6, 2]]) Object.assign(FAMILY.find(f => f.id === id), { scene: 'doma', x, y });
FAMILY.push({ id: 'tomas', name: 'Tomáš', icon: '🎧', look: 'tomas', face: 'tomas', scene: 'doma', x: 2, y: 2, speed: 64, reach: 22, travel: 8, color: '#2e8b57' });

/* Il posto delle scarpe di Klárka adesso è dentro casa. */
Object.assign(PLACES.find(p => p.id === 'domov'), { scene: 'doma', x: 5, y: 5 });
PLACES.push(
  { id: 'schranka', name: 'Schránka', look: 'mailbox', scene: 'posta', x: 7, y: 7 },
  { id: 'sklep', name: 'Sklep', look: 'keg', scene: 'hospoda', x: 8, y: 6 },
  { id: 'plakat', name: 'Nástěnka', look: 'board', scene: 'vesnice', x: 5, y: 3 },
  { id: 'lavice_gympl', name: 'Lavice', look: 'desk', scene: 'gympl', x: 3, y: 3 },
  { id: 'stanek', name: 'Stánek', look: 'stall', scene: 'vesnice', x: 4, y: 10, days: ['so'] },
  { id: 'podium', name: 'Pódium', look: 'stage', scene: 'vesnice', x: 6, y: 7, days: ['so'] },
  { id: 'kuchyn', name: 'Kuchyň', look: 'none', scene: 'doma', x: 4, y: 2 },
  { id: 'zahrada', name: 'Zahrada', look: 'none', scene: 'doma', x: 4, y: 8 }
);

NPCS.push(
  { id: 'hanka', name: 'Pošťačka Hanka', look: 'postwoman', scene: 'posta', x: 6, y: 2 },
  { id: 'starosta', name: 'Pan starosta', look: 'mayor', scene: 'urad', x: 2, y: 2 },
  { id: 'urednice', name: 'Úřednice', look: 'clerk', scene: 'urad', x: 7, y: 2 },
  { id: 'hospodsky', name: 'Hospodský Franta', look: 'innkeeper', scene: 'hospoda', x: 3, y: 2 },
  { id: 'vacek', name: 'Pan Vacek', look: 'oldman3', scene: 'hospoda', x: 5, y: 4 },
  { id: 'vypravci', name: 'Výpravčí', look: 'railman', scene: 'nadrazi', x: 2, y: 4 },
  { id: 'pokladni', name: 'Pokladní', look: 'clerk2', scene: 'nadrazi', x: 7, y: 7 },
  { id: 'pruvodci', name: 'Průvodčí', look: 'railman2', scene: 'nadrazi', x: 6, y: 3, days: ['ct'] },
  { id: 'lojza', name: 'Děda Lojza', look: 'fisherman', scene: 'rybnik', x: 2, y: 5 },
  { id: 'hajny', name: 'Hajný', look: 'hunter', scene: 'rybnik', x: 7, y: 9 },
  { id: 'hruby', name: 'Profesor Hrubý', look: 'professor', scene: 'gympl', x: 5, y: 1 },
  { id: 'ondra', name: 'Ondra', look: 'teen2', scene: 'gympl', x: 2, y: 8 },
  { id: 'bara', name: 'Bára', look: 'teen3', scene: 'gympl', x: 8, y: 8 },
  { id: 'hasic', name: 'Hasič Láďa', look: 'fireman', scene: 'vesnice', x: 8, y: 7 },
  { id: 'bozena', name: 'Teta Božena', look: 'granny4', scene: 'praha', x: 6, y: 11, days: ['ct'] },
  { id: 'pruvodkyne', name: 'Průvodkyně', look: 'guide', scene: 'praha', x: 6, y: 2, days: ['ct'] },
  { id: 'prodavac', name: 'Prodavač suvenýrů', look: 'vendor', scene: 'praha', x: 2, y: 3, days: ['ct'] },
  { id: 'policista', name: 'Policista', look: 'police', scene: 'praha', x: 5, y: 4, days: ['ct'] },
  { id: 'mourek', name: 'Mourek', look: 'cat', scene: 'hospoda', x: 7, y: 6, days: ['so'] },
  { id: 'kolotoc', name: 'Kolotočář', look: 'vendor2', scene: 'vesnice', x: 2, y: 3, days: ['so'] }
);

MOVERS.push(
  { scene: 'praha', look: 'tram', path: [[0, 5], [9, 5]], speed: 34 },
  { scene: 'nadrazi', look: 'train', path: [[0, 1], [8, 1]], speed: 26 },
  { scene: 'rybnik', look: 'duck', path: [[3, 2], [6, 3]], speed: 6 },
  { scene: 'gympl', look: 'runner', path: [[1, 7], [10, 7]], speed: 26 },
  { scene: 'doma', look: 'dog', path: [[1, 9], [8, 9]], speed: 12 }
);
DECOR.push(
  { scene: 'doma', look: 'bread', x: 3, y: 3 },
  { scene: 'posta', look: 'parcel', x: 6, y: 1 },
  { scene: 'hospoda', look: 'keg', x: 6, y: 1 },
  { scene: 'nadrazi', look: 'clock', x: 5, y: 6 },
  { scene: 'urad', look: 'flagcz', x: 4, y: 1 },
  { scene: 'gympl', look: 'board', x: 7, y: 1 },
  { scene: 'praha', look: 'statue', x: 4, y: 8 },
  { scene: 'vesnice', look: 'flags', x: 1, y: 3, days: ['so'] },
  { scene: 'vesnice', look: 'flags', x: 8, y: 3, days: ['so'] },
  { scene: 'vesnice', look: 'stall', x: 7, y: 10, days: ['so'] },
  { scene: 'vesnice', look: 'carousel', x: 2, y: 2, days: ['so'] }
);

/* ---------- Obiettivi della settimana: si comprano la sera con i soldi di famiglia ---------- */
const GOALS = [
  { id: 'kolo', icon: '🚲', price: 1500, name: ['Una bici nuova per Klárka', 'Nové kolo pro Klárku', 'Новий велосипед для Кларки', 'A new bike for Klárka'],
    fx: ['Klárka cambia posto in 5 minuti invece di 10.', 'Klárka se přesune za 5 minut místo 10.', 'Кларка переходить за 5 хвилин замість 10.', 'Klárka changes place in 5 minutes instead of 10.'] },
  { id: 'dodavka', icon: '🔧', price: 1200, name: ['La revisione del furgone', 'Servis dodávky', 'Техогляд фургона', 'A service for the van'],
    fx: ['Pavel cambia posto in 4 minuti e non buca più.', 'Pavel se přesune za 4 minuty a už nepíchne.', 'Павел переїжджає за 4 хвилини й більше не проколює колесо.', 'Pavel changes place in 4 minutes and gets no more flat tyres.'] },
  { id: 'lazne', icon: '♨️', price: 1400, name: ['Un buono per le terme per la nonna', 'Poukaz do lázní pro babičku', 'Путівка в санаторій для бабусі', 'A spa voucher for Grandma'],
    fx: ['La nonna cammina più veloce.', 'Babička chodí rychleji.', 'Бабуся ходить швидше.', 'Grandma walks faster.'] },
  { id: 'kytara', icon: '🎸', price: 1800, name: ['Una chitarra per Tomáš', 'Kytara pro Tomáše', 'Гітара для Томаша', 'A guitar for Tomáš'],
    fx: ['Sabato Tomáš suona alla festa: una storia in più.', 'V sobotu Tomáš hraje na posvícení: příběh navíc.', 'У суботу Томаш грає на святі: ще одна історія.', 'On Saturday Tomáš plays at the fair: one more story.'] },
  { id: 'stan', icon: '⛺', price: 900, name: ['Un gazebo per la festa', 'Stan na posvícení', 'Намет на свято', 'A gazebo for the fair'],
    fx: ['Sabato Jana vende i koláče alla festa: una storia in più e più guadagni.', 'V sobotu Jana prodává koláče na posvícení: příběh navíc a víc peněz.', 'У суботу Яна продає колачі на святі: ще одна історія й більше грошей.', 'On Saturday Jana sells koláče at the fair: one more story and more money.'] }
];

/* ---------- Raccolta: cartoline (la prima volta in un posto), ricette, ricordi ---------- */
const COLLECTION = [
  { id: 'p_doma', kind: 'card', scene: 'doma', cs: 'Doma je doma.', tr: ['Casa è casa (non c’è posto come casa).', 'Вдома — як удома.', 'Home is home (there’s no place like home).'] },
  { id: 'p_vesnice', kind: 'card', scene: 'vesnice', cs: 'Pozdrav z návsi! Uprostřed je kaplička a lípa.', tr: ['Saluti dalla piazza! In mezzo ci sono una cappella e un tiglio.', 'Привіт із площі! Посередині каплиця й липа.', 'Greetings from the village green! In the middle there is a chapel and a lime tree.'] },
  { id: 'p_farmy', kind: 'card', scene: 'farmy', cs: 'Na farmě mají krávy, prasata a slepice.', tr: ['Alla fattoria hanno mucche, maiali e galline.', 'На фермі є корови, свині й кури.', 'At the farm they have cows, pigs and hens.'] },
  { id: 'p_obchod', kind: 'card', scene: 'obchod', cs: 'V obchodě u Nováků koupíte všechno.', tr: ['Nel negozio dei Novák trovate di tutto.', 'У крамниці Новаків купите все.', 'At the Nováks’ shop you can buy everything.'] },
  { id: 'p_skola', kind: 'card', scene: 'skola', cs: 'Škola začíná v osm hodin.', tr: ['La scuola comincia alle otto.', 'Школа починається о восьмій.', 'School starts at eight o’clock.'] },
  { id: 'p_nemocnice', kind: 'card', scene: 'nemocnice', cs: 'Pan doktor ordinuje od osmi do dvou.', tr: ['Il dottore riceve dalle otto alle due.', 'Лікар приймає з восьмої до другої.', 'The doctor sees patients from eight to two.'] },
  { id: 'p_park', kind: 'card', scene: 'park', cs: 'V parku krmíme kachny.', tr: ['Al parco diamo da mangiare alle anatre.', 'У парку ми годуємо качок.', 'In the park we feed the ducks.'] },
  { id: 'p_posta', kind: 'card', scene: 'posta', cs: 'Na poště se platí složenky a posílají balíky.', tr: ['Alla posta si pagano i bollettini e si spediscono pacchi.', 'На пошті оплачують рахунки й надсилають посилки.', 'At the post office you pay bills and send parcels.'] },
  { id: 'p_urad', kind: 'card', scene: 'urad', cs: 'Úřední hodiny: pondělí a středa.', tr: ['Orario di ufficio: lunedì e mercoledì.', 'Години прийому: понеділок і середа.', 'Office hours: Monday and Wednesday.'] },
  { id: 'p_hospoda', kind: 'card', scene: 'hospoda', cs: 'U Franty točí nejlepší pivo v kraji.', tr: ['Da Franta spillano la birra migliore della regione.', 'У Франти наливають найкраще пиво в краї.', 'At Franta’s they pour the best beer in the region.'] },
  { id: 'p_nadrazi', kind: 'card', scene: 'nadrazi', cs: 'Vlak do Prahy jede každou hodinu.', tr: ['Il treno per Praga parte ogni ora.', 'Потяг до Праги ходить щогодини.', 'The train to Prague runs every hour.'] },
  { id: 'p_rybnik', kind: 'card', scene: 'rybnik', cs: 'V rybníce plavou kapři a štiky.', tr: ['Nello stagno nuotano carpe e lucci.', 'У ставку плавають коропи й щуки.', 'Carp and pike swim in the pond.'] },
  { id: 'p_gympl', kind: 'card', scene: 'gympl', cs: 'Na gymnáziu se učí i latinsky.', tr: ['Al liceo si studia anche il latino.', 'У гімназії вчать навіть латину.', 'At the grammar school they even learn Latin.'] },
  { id: 'p_praha', kind: 'card', scene: 'praha', cs: 'Praha má sto věží.', tr: ['Praga ha cento torri.', 'Прага має сто веж.', 'Prague has a hundred towers.'] },
  { id: 'r_knedliky', kind: 'recipe', cs: 'Babiččiny knedlíky: mouka, vejce, mléko, rohlík, sůl.', tr: ['I knedlíky della nonna: farina, uova, latte, panino, sale.', 'Бабусині кнедлики: борошно, яйця, молоко, рогалик, сіль.', 'Grandma’s dumplings: flour, eggs, milk, a bread roll, salt.'] },
  { id: 'r_kolace', kind: 'recipe', cs: 'Posvícenské koláče: tvaroh, povidla a mák.', tr: ['I koláče della festa: ricotta, marmellata di prugne e papavero.', 'Святкові колачі: сир, повидло й мак.', 'Fair koláče: curd cheese, plum jam and poppy seed.'] },
  { id: 'r_bramboraky', kind: 'recipe', cs: 'Bramboráky: brambory, česnek, majoránka, vejce, mouka.', tr: ['Frittelle di patate: patate, aglio, maggiorana, uova, farina.', 'Деруни: картопля, часник, майоран, яйця, борошно.', 'Potato pancakes: potatoes, garlic, marjoram, eggs, flour.'] },
  { id: 'm_jizdenka', kind: 'thing', cs: 'Jízdenka do Prahy a zpět.', tr: ['Il biglietto per Praga, andata e ritorno.', 'Квиток до Праги й назад.', 'A return ticket to Prague.'] },
  { id: 'm_magnet', kind: 'thing', cs: 'Magnetka s Karlovým mostem.', tr: ['Una calamita col ponte Carlo.', 'Магніт із Карловим мостом.', 'A fridge magnet with Charles Bridge.'] },
  { id: 'm_ryba', kind: 'thing', cs: 'Fotka s největším kaprem.', tr: ['Una foto con la carpa più grande.', 'Фото з найбільшим коропом.', 'A photo with the biggest carp.'] },
  { id: 'm_diplom', kind: 'thing', cs: 'Diplom za recitaci.', tr: ['Il diploma per la recita.', 'Диплом за декламацію.', 'A certificate for the recital.'] },
  { id: 'm_mourek', kind: 'thing', cs: 'Fotka Mourka s panem Křížem.', tr: ['La foto di Mourek col signor Kříž.', 'Фото Мурка з паном Кржіжем.', 'A photo of Mourek with Mr Kříž.'] },
  { id: 'm_pohlednice', kind: 'thing', cs: 'Pohlednice od tety Boženy z Prahy.', tr: ['Una cartolina della zia Božena da Praga.', 'Листівка від тітки Божени з Праги.', 'A postcard from Aunt Božena in Prague.'] },
  { id: 'm_prut', kind: 'thing', cs: 'Rybářský prut od dědy Lojzy.', tr: ['La canna da pesca di nonno Lojza.', 'Вудка від діда Лойзи.', 'A fishing rod from Grandpa Lojza.'] },
  { id: 'r_babovka', kind: 'recipe', cs: 'Bábovka: mouka, cukr, máslo, vejce, kakao a prášek do pečiva.', tr: ['La bábovka (ciambella): farina, zucchero, burro, uova, cacao e lievito.', 'Бабовка: борошно, цукор, масло, яйця, какао й розпушувач.', 'Bábovka (bundt cake): flour, sugar, butter, eggs, cocoa and baking powder.'] },
  { id: 'm_tombola', kind: 'thing', cs: 'Výhra z tomboly: perník ve tvaru srdce.', tr: ['Il premio della tombola: un pan di zenzero a forma di cuore.', 'Виграш у лотерею: пряник у формі серця.', 'The raffle prize: a heart-shaped gingerbread.'] }
];
const KIND_ICON = { card: '🖼️', recipe: '📜', thing: '🎁' };

/* ---------- Il giallo: dov'è Mourek, il gatto del signor Kříž? ---------- */
const CLUES = [
  { id: 'c_zmizel', text: ['Mourek è sparito lunedì sera: è un gatto tigrato, grigio.', 'Mourek zmizel v pondělí večer: je to šedý mourovatý kocour.', 'Мурко зник у понеділок увечері: це сірий смугастий кіт.', 'Mourek went missing on Monday evening: he is a grey tabby tomcat.'] },
  { id: 'c_nadrazi', text: ['Hanka ha visto un gatto grigio vicino alla stazione, martedì mattina.', 'Hanka viděla šedou kočku u nádraží, v úterý ráno.', 'Ганка бачила сіру кішку біля вокзалу у вівторок уранці.', 'Hanka saw a grey cat near the station on Tuesday morning.'] },
  { id: 'c_vlak', text: ['Il capostazione dice che il gatto non è salito sul treno: è scappato verso il paese.', 'Výpravčí říká, že kocour do vlaku nenastoupil: utekl směrem do vesnice.', 'Черговий каже, що кіт у потяг не сів: утік у бік села.', 'The station master says the cat didn’t get on the train: it ran off towards the village.'] },
  { id: 'c_ryby', text: ['Al signor Lojza nessuno ruba i pesci, ma all’oste sparisce il pesce affumicato.', 'Dědovi Lojzovi nikdo ryby nekrade, ale hospodskému mizí uzené ryby.', 'У діда Лойзи ніхто риби не краде, а в корчмаря зникає копчена риба.', 'Nobody steals Grandpa Lojza’s fish, but smoked fish keeps vanishing from the innkeeper.'] },
  { id: 'c_sklep', text: ['Di notte qualcosa fa rumore nella cantina dell’osteria e miagola.', 'V noci něco ve sklepě hospody dělá rámus a mňouká.', 'Уночі щось шумить у льоху корчми й нявкає.', 'At night something makes noise in the pub cellar, and meows.'] }
];

/* ---------- Ricompense ---------- */
const HEART_MAX = 5;
/* Livelli: la verifica di Klárka, la pazienza dei clienti, quanti giri nei minigiochi. */
const LEVELS = {
  base: { name: ['Facile', 'Lehká', 'Легкий', 'Easy'], desc: ['Clienti pazienti, frasi semplici. Klárka è in prima elementare.', 'Trpěliví zákazníci, jednoduché věty. Klárka chodí do první třídy.', 'Терплячі клієнти, прості речення. Кларка в першому класі.', 'Patient customers, simple sentences. Klárka is in first grade.'], school: 'base', patience: 75, rounds: 3, extra: 2 },
  mid: { name: ['Medio', 'Střední', 'Середній', 'Medium'], desc: ['Il gioco com’è pensato. Klárka è in prima media.', 'Hra, jak je myšlená. Klárka chodí do šesté třídy.', 'Гра, як задумано. Кларка в шостому класі.', 'The game as designed. Klárka is in sixth grade.'], school: 'mid', patience: 50, rounds: 4, extra: 3 },
  adv: { name: ['Difficile', 'Těžká', 'Складний', 'Hard'], desc: ['Clienti impazienti, più lettere esca. Klárka è al liceo.', 'Netrpěliví zákazníci, víc falešných písmen. Klárka chodí na gymnázium.', 'Нетерплячі клієнти, більше зайвих літер. Кларка в гімназії.', 'Impatient customers, more decoy letters. Klárka is at grammar school.'], school: 'adv', patience: 36, rounds: 5, extra: 5 }
};

/* Monete e banconote per il resto. */
const COINS = [1, 2, 5, 10, 20, 50, 100, 200];
/* Come pagano i clienti: [quanto, la battuta, [it, uk, en]]. */
const PAYS = [
  [100, 'Tady máte stovku.', ['Ecco a lei cento corone.', 'Ось вам сотня.', 'Here’s a hundred.']],
  [100, 'Platím stovkou.', ['Pago con cento corone.', 'Плачу сотнею.', 'I’m paying with a hundred.']],
  [200, 'Mám jen dvoustovku, nevadí?', ['Ho solo duecento corone, va bene?', 'Маю лише двісті, нічого?', 'I’ve only got a two-hundred, is that OK?']],
  [200, 'Platím dvoustovkou.', ['Pago con duecento corone.', 'Плачу двохсоткою.', 'I’m paying with a two-hundred.']],
  [500, 'Promiňte, mám jen pětistovku.', ['Mi scusi, ho solo cinquecento corone.', 'Вибачте, маю лише п’ятсотку.', 'Sorry, I’ve only got a five-hundred.']],
  [50, 'Tady je padesátikoruna.', ['Ecco cinquanta corone.', 'Ось п’ятдесят крон.', 'Here’s a fifty-crown coin.']]
];

/* Testi dell'interfaccia nuova. */
Object.assign(TR.cs, {
  "Tomáš, il fratello grande, va al liceo in città.": "Tomáš, velký brácha, chodí na gymnázium ve městě.",
  "Una settimana della famiglia Novák, da lunedì a sabato, il giorno della festa del paese. Giochi tutti e cinque, uno alla volta: cambi persona con le linguette in alto. Il tempo passa per tutti: chi non giochi va avanti da solo, col pilota automatico 🤖.": "Týden rodiny Novákových, od pondělí do soboty, kdy je posvícení. Hraješ za všech pět, jednoho po druhém: osobu měníš záložkami nahoře. Čas běží všem: za ty, za které nehraješ, to dělá autopilot 🤖.",
  "Frecce o WASD per muoverti, oppure tocca il punto dove andare. Con il pulsante della mappa cambi posto. Tasti 1–5 per cambiare persona. Vai da chi ha il punto esclamativo. Nel quaderno 📒 trovi gli obiettivi, gli amici, gli indizi e la raccolta.": "Pohybuj se šipkami nebo WASD, nebo klepni tam, kam chceš jít. Tlačítkem s mapou se přesuneš jinam. Klávesami 1–5 měníš osobu. Jdi za tím, kdo má vykřičník. V sešitě 📒 najdeš cíle, kamarády, stopy a sbírku.",
  "Livello": "Úroveň",
  "Inizia la settimana": "Začít týden",
  "Rigioca un giorno": "Zahrát si den znovu",
  "Fine di {d}": "Konec dne: {d}",
  "Avanti: {d}": "Dál: {d}",
  "Fine della settimana": "Konec týdne",
  "Nuova settimana": "Nový týden",
  "Torna all’inizio": "Zpět na začátek",
  "Quaderno": "Sešit",
  "Obiettivi": "Cíle",
  "Amici": "Kamarádi",
  "Indizi": "Stopy",
  "Raccolta": "Sbírka",
  "Errori da ripassare": "Chyby k zopakování",
  "Compra": "Koupit",
  "Comprato": "Koupeno",
  "Mancano {n} Kč": "Chybí {n} Kč",
  "Soldi di famiglia: {n} Kč": "Rodinné peníze: {n} Kč",
  "Guadagnati oggi": "Vyděláno dnes",
  "Ripasso della sera": "Večerní opakování",
  "Tre errori di oggi, ancora una volta. Se rispondi giusto, spariscono dal quaderno.": "Tři dnešní chyby ještě jednou. Když odpovíš správně, zmizí ze sešitu.",
  "Nessun errore da ripassare: bravo!": "Žádné chyby k opakování: výborně!",
  "Nuovo amico: {n} ❤ {h}": "Kamarád: {n} ❤ {h}",
  "Nuovo indizio! Guarda nel quaderno.": "Nová stopa! Podívej se do sešitu.",
  "Nella raccolta: {x}": "Do sbírky: {x}",
  "Nessuno ancora: parla con la gente del paese.": "Zatím nikdo: mluv s lidmi z vesnice.",
  "Ancora nessun indizio.": "Zatím žádná stopa.",
  "Ancora niente.": "Zatím nic.",
  "Gli obiettivi si comprano la sera, alla fine della giornata.": "Cíle se kupují večer, na konci dne.",
  "Componi la parola": "Slož slovo",
  "Metti in ordine": "Seřaď",
  "Cancella": "Smazat",
  "Fatto": "Hotovo",
  "Ascolta": "Poslechni si",
  "Piano": "Pomalu",
  "Ascolta e rispondi: la frase si legge dopo.": "Poslechni si a odpověz: větu uvidíš potom.",
  "Questo browser non legge ad alta voce: ecco la frase.": "Tento prohlížeč neumí číst nahlas: tady je věta.",
  "Non è così. Serve: {w}": "Tak to není. Má být: {w}",
  "Non è l’ordine giusto.": "To není správné pořadí.",
  "Giusto: {w}": "Správně: {w}",
  "Dai il resto": "Vrať peníze",
  "Resto: {n} Kč": "Vracíš: {n} Kč",
  "Il cliente paga {p} Kč: il resto è {r} Kč.": "Zákazník platí {p} Kč: vrátit máš {r} Kč.",
  "Hai dato {n} Kč: non è il resto giusto.": "Dal(a) jsi {n} Kč: to není správně.",
  "Il conto è {n} Kč. Leggi quanto ti dà il cliente e dai il resto con le monete.": "Účet je {n} Kč. Přečti si, kolik ti zákazník dává, a vrať peníze mincemi.",
  "Trova le coppie: la parola e la figura.": "Najdi dvojice: slovo a obrázek.",
  "Tentativi: {n}": "Pokusy: {n}",
  "Giro {a} di {b}": "Kolo {a} z {b}",
  "Questo è: {c}": "Tohle je: {c}",
  "Piove: i posti all’aperto sono bagnati.": "Prší: venku je mokro.",
  "Musica": "Hudba",
  "Accesa": "Zapnutá",
  "Spenta": "Vypnutá",
  "Indovina dov’è Mourek": "Kde je Mourek?",
  "Stelle della settimana": "Hvězdy za týden",
  "Mistero risolto!": "Záhada vyřešena!",
  "Mistero non risolto.": "Záhada nevyřešena.",
  "Giorni": "Dny",
  "Fine della giornata": "Konec dne",
  "Chiudi il quaderno": "Zavřít sešit",
  "Partita salvata del {d}": "Uložená hra z {d}",
  "Record: {n} storie": "Rekord: {n} příběhů",
  "Domani": "Zítra",
  "{n} storie nuove": "{n} nových příběhů",
  "Vacanza": "Volno",
  "Un giorno è finito: si va avanti.": "Den skončil: jde se dál.",
  "Aiuto": "Nápověda",
  "🔊 La frase si legge dopo la risposta.": "🔊 Větu uvidíš až po odpovědi."
});
Object.assign(TR.uk, {
  "Tomáš, il fratello grande, va al liceo in città.": "Томаш, старший брат, навчається в гімназії в місті.",
  "Una settimana della famiglia Novák, da lunedì a sabato, il giorno della festa del paese. Giochi tutti e cinque, uno alla volta: cambi persona con le linguette in alto. Il tempo passa per tutti: chi non giochi va avanti da solo, col pilota automatico 🤖.": "Тиждень родини Новаків, з понеділка до суботи, коли в селі свято. Ти граєш за всіх п’ятьох по черзі: перемикайся вкладками вгорі. Час іде для всіх: за тих, за кого ти не граєш, усе робить автопілот 🤖.",
  "Frecce o WASD per muoverti, oppure tocca il punto dove andare. Con il pulsante della mappa cambi posto. Tasti 1–5 per cambiare persona. Vai da chi ha il punto esclamativo. Nel quaderno 📒 trovi gli obiettivi, gli amici, gli indizi e la raccolta.": "Стрілки або WASD — щоб рухатися, або торкнися місця, куди йти. Кнопкою з мапою переходиш в інше місце. Клавіші 1–5 — змінити людину. Іди до того, над ким знак оклику. У зошиті 📒 — цілі, друзі, підказки й колекція.",
  "Livello": "Рівень",
  "Inizia la settimana": "Почати тиждень",
  "Rigioca un giorno": "Зіграти день ще раз",
  "Fine di {d}": "Кінець дня: {d}",
  "Avanti: {d}": "Далі: {d}",
  "Fine della settimana": "Кінець тижня",
  "Nuova settimana": "Новий тиждень",
  "Torna all’inizio": "На початок",
  "Quaderno": "Зошит",
  "Obiettivi": "Цілі",
  "Amici": "Друзі",
  "Indizi": "Підказки",
  "Raccolta": "Колекція",
  "Errori da ripassare": "Помилки для повторення",
  "Compra": "Купити",
  "Comprato": "Куплено",
  "Mancano {n} Kč": "Бракує {n} Kč",
  "Soldi di famiglia: {n} Kč": "Сімейні гроші: {n} Kč",
  "Guadagnati oggi": "Зароблено сьогодні",
  "Ripasso della sera": "Вечірнє повторення",
  "Tre errori di oggi, ancora una volta. Se rispondi giusto, spariscono dal quaderno.": "Три сьогоднішні помилки ще раз. Якщо відповіси правильно, вони зникнуть із зошита.",
  "Nessun errore da ripassare: bravo!": "Немає помилок для повторення: молодець!",
  "Nuovo amico: {n} ❤ {h}": "Друг: {n} ❤ {h}",
  "Nuovo indizio! Guarda nel quaderno.": "Нова підказка! Подивися в зошит.",
  "Nella raccolta: {x}": "До колекції: {x}",
  "Nessuno ancora: parla con la gente del paese.": "Ще нікого: поговори з людьми в селі.",
  "Ancora nessun indizio.": "Ще жодної підказки.",
  "Ancora niente.": "Ще нічого.",
  "Gli obiettivi si comprano la sera, alla fine della giornata.": "Цілі купують увечері, наприкінці дня.",
  "Componi la parola": "Склади слово",
  "Metti in ordine": "Упорядкуй",
  "Cancella": "Стерти",
  "Fatto": "Готово",
  "Ascolta": "Послухати",
  "Piano": "Повільно",
  "Ascolta e rispondi: la frase si legge dopo.": "Послухай і відповідай: речення побачиш потім.",
  "Questo browser non legge ad alta voce: ecco la frase.": "Цей браузер не читає вголос: ось речення.",
  "Non è così. Serve: {w}": "Не так. Потрібно: {w}",
  "Non è l’ordine giusto.": "Порядок неправильний.",
  "Giusto: {w}": "Правильно: {w}",
  "Dai il resto": "Дай решту",
  "Resto: {n} Kč": "Решта: {n} Kč",
  "Il cliente paga {p} Kč: il resto è {r} Kč.": "Клієнт платить {p} Kč: решта — {r} Kč.",
  "Hai dato {n} Kč: non è il resto giusto.": "Ти дав(ла) {n} Kč: решта неправильна.",
  "Il conto è {n} Kč. Leggi quanto ti dà il cliente e dai il resto con le monete.": "Рахунок — {n} Kč. Прочитай, скільки дає клієнт, і дай решту монетами.",
  "Trova le coppie: la parola e la figura.": "Знайди пари: слово й малюнок.",
  "Tentativi: {n}": "Спроби: {n}",
  "Giro {a} di {b}": "Раунд {a} з {b}",
  "Questo è: {c}": "Це: {c}",
  "Piove: i posti all’aperto sono bagnati.": "Іде дощ: надворі мокро.",
  "Musica": "Музика",
  "Accesa": "Увімкнена",
  "Spenta": "Вимкнена",
  "Indovina dov’è Mourek": "Де Мурко?",
  "Stelle della settimana": "Зірки за тиждень",
  "Mistero risolto!": "Загадку розгадано!",
  "Mistero non risolto.": "Загадку не розгадано.",
  "Giorni": "Дні",
  "Fine della giornata": "Кінець дня",
  "Chiudi il quaderno": "Закрити зошит",
  "Domani": "Завтра",
  "{n} storie nuove": "{n} нових історій",
  "Vacanza": "Вихідний",
  "Un giorno è finito: si va avanti.": "День скінчився: ідемо далі.",
  "Aiuto": "Підказка",
  "🔊 La frase si legge dopo la risposta.": "🔊 Речення побачиш після відповіді."
});
Object.assign(TR.en, {
  "Tomáš, il fratello grande, va al liceo in città.": "Tomáš, the big brother, goes to the grammar school in town.",
  "Una settimana della famiglia Novák, da lunedì a sabato, il giorno della festa del paese. Giochi tutti e cinque, uno alla volta: cambi persona con le linguette in alto. Il tempo passa per tutti: chi non giochi va avanti da solo, col pilota automatico 🤖.": "A week of the Novák family, from Monday to Saturday, the day of the village fair. You play all five, one at a time: switch person with the tabs at the top. Time passes for everyone: whoever you are not playing goes on alone, on autopilot 🤖.",
  "Frecce o WASD per muoverti, oppure tocca il punto dove andare. Con il pulsante della mappa cambi posto. Tasti 1–5 per cambiare persona. Vai da chi ha il punto esclamativo. Nel quaderno 📒 trovi gli obiettivi, gli amici, gli indizi e la raccolta.": "Arrows or WASD to move, or tap where you want to go. The map button takes you to another place. Keys 1–5 switch person. Go to whoever has the exclamation mark. In the notebook 📒 you find goals, friends, clues and your collection.",
  "Livello": "Level",
  "Inizia la settimana": "Start the week",
  "Rigioca un giorno": "Replay a day",
  "Fine di {d}": "End of {d}",
  "Avanti: {d}": "Next: {d}",
  "Fine della settimana": "End of the week",
  "Nuova settimana": "New week",
  "Torna all’inizio": "Back to the start",
  "Quaderno": "Notebook",
  "Obiettivi": "Goals",
  "Amici": "Friends",
  "Indizi": "Clues",
  "Raccolta": "Collection",
  "Errori da ripassare": "Mistakes to review",
  "Compra": "Buy",
  "Comprato": "Bought",
  "Mancano {n} Kč": "{n} Kč missing",
  "Soldi di famiglia: {n} Kč": "Family money: {n} Kč",
  "Guadagnati oggi": "Earned today",
  "Ripasso della sera": "Evening review",
  "Tre errori di oggi, ancora una volta. Se rispondi giusto, spariscono dal quaderno.": "Three of today’s mistakes, once more. Answer right and they leave the notebook.",
  "Nessun errore da ripassare: bravo!": "No mistakes to review: well done!",
  "Nuovo amico: {n} ❤ {h}": "Friend: {n} ❤ {h}",
  "Nuovo indizio! Guarda nel quaderno.": "New clue! Look in the notebook.",
  "Nella raccolta: {x}": "Added to the collection: {x}",
  "Nessuno ancora: parla con la gente del paese.": "Nobody yet: talk to the people of the village.",
  "Ancora nessun indizio.": "No clues yet.",
  "Ancora niente.": "Nothing yet.",
  "Gli obiettivi si comprano la sera, alla fine della giornata.": "Goals are bought in the evening, at the end of the day.",
  "Componi la parola": "Build the word",
  "Metti in ordine": "Put in order",
  "Cancella": "Delete",
  "Fatto": "Done",
  "Ascolta": "Listen",
  "Piano": "Slowly",
  "Ascolta e rispondi: la frase si legge dopo.": "Listen and answer: you can read the sentence afterwards.",
  "Questo browser non legge ad alta voce: ecco la frase.": "This browser can’t read aloud: here is the sentence.",
  "Non è così. Serve: {w}": "Not like that. It should be: {w}",
  "Non è l’ordine giusto.": "That’s not the right order.",
  "Giusto: {w}": "Right: {w}",
  "Dai il resto": "Give the change",
  "Resto: {n} Kč": "Change: {n} Kč",
  "Il cliente paga {p} Kč: il resto è {r} Kč.": "The customer pays {p} Kč: the change is {r} Kč.",
  "Hai dato {n} Kč: non è il resto giusto.": "You gave {n} Kč: that’s not the right change.",
  "Il conto è {n} Kč. Leggi quanto ti dà il cliente e dai il resto con le monete.": "The bill is {n} Kč. Read how much the customer gives you and give the change in coins.",
  "Trova le coppie: la parola e la figura.": "Find the pairs: the word and the picture.",
  "Tentativi: {n}": "Tries: {n}",
  "Giro {a} di {b}": "Round {a} of {b}",
  "Questo è: {c}": "This is: {c}",
  "Piove: i posti all’aperto sono bagnati.": "It’s raining: outdoor places are wet.",
  "Musica": "Music",
  "Accesa": "On",
  "Spenta": "Off",
  "Indovina dov’è Mourek": "Where is Mourek?",
  "Stelle della settimana": "Stars of the week",
  "Mistero risolto!": "Mystery solved!",
  "Mistero non risolto.": "Mystery not solved.",
  "Giorni": "Days",
  "Chiudi il quaderno": "Close the notebook",
  "Domani": "Tomorrow",
  "{n} storie nuove": "{n} new stories",
  "Vacanza": "Day off",
  "Un giorno è finito: si va avanti.": "A day is over: on we go.",
  "Aiuto": "Hint",
  "🔊 La frase si legge dopo la risposta.": "🔊 You can read the sentence after you answer."
});

/* Le chiacchiere di prima dipendono dal tempo e dal giorno. */
for (const [i, w] of [[1, ['sun']], [3, ['cold', 'cloud']], [10, ['sun']]]) SMALLTALK[i].w = w;
for (const i of [6, 9]) SMALLTALK[i].notDays = ['so'];

/* Merce di stagione nel negozio (w: con che tempo la chiedono). */
Object.assign(CATALOG, {
  destnik: { thing: true, icon: '☂️', ask: 'deštník', askTr: ['un ombrello', 'парасольку'], price: 199, w: ['rain'] },
  plastenka: { thing: true, icon: '🧥', ask: 'pláštěnku', askTr: ['un impermeabile', 'дощовик'], price: 89, w: ['rain'] },
  nanuk: { icon: '🍦', ask: 'jeden nanuk', askTr: ['un ghiacciolo', 'одне морозиво'], price: 25, w: ['sun'] },
  limonada: { icon: '🍋', ask: 'dvě limonády', askTr: ['due limonate', 'два лимонади'], price: 50, w: ['sun'] },
  med: { icon: '🍯', ask: 'sklenici medu', askTr: ['un vasetto di miele', 'банку меду'], price: 129, w: ['cold'] },
  rukavice: { thing: true, icon: '🧤', ask: 'teplé rukavice', askTr: ['dei guanti caldi', 'теплі рукавиці'], price: 149, w: ['cold'] },
  svicky: { thing: true, icon: '🕯️', ask: 'dvě svíčky', askTr: ['due candele', 'дві свічки'], price: 60, w: ['cloud'] }
});
Object.assign(TR.en, {
  'un ombrello': 'an umbrella', 'un impermeabile': 'a raincoat', 'un ghiacciolo': 'an ice lolly', 'due limonate': 'two lemonades',
  'un vasetto di miele': 'a jar of honey', 'dei guanti caldi': 'some warm gloves', 'due candele': 'two candles'
});

/* Il sabato, al negozio, si parla della festa. */
SMALLTALK.push(
  { say: 'Dobré ráno! Tak dneska je konečně posvícení. Půjdete odpoledne na náves?', it: ['Buongiorno! Finalmente oggi c’è la festa. Venite in piazza nel pomeriggio?', 'Доброго ранку! Нарешті сьогодні свято. Підете по обіді на площу?', 'Good morning! At last it’s the fair today. Are you coming to the green this afternoon?'], days: ['so'],
    task: ['Sì, dopo mezzogiorno chiudi e vai anche tu.', 'Ano, v poledne zavřeš a půjdeš taky.', 'Так, опівдні зачиниш і теж підеш.', 'Yes, you close at noon and you’ll go too.'],
    ch: [
      { t: 'Určitě! V poledne zavřu a přijdu taky.', tr: ['Certo! A mezzogiorno chiudo e vengo anch’io.', 'Звісно! Опівдні зачиню й теж прийду.', 'Sure! I’ll close at noon and come too.'], ok: true,
        why: ['Zavřu, přijdu: perfettivi al presente = futuro. V poledne = a mezzogiorno.', 'Zavřu, přijdu = budoucnost.', 'Zavřu, přijdu — майбутнє.', 'Zavřu, přijdu: perfectives in the present = future. V poledne = at noon.'] },
      { t: 'Určitě! V poledne zavřela a přišla taky.', why: ['Questo è passato: per oggi pomeriggio serve il futuro, zavřu, přijdu.', 'Minulý čas; tady budoucnost.', 'Це минулий час; тут майбутнє.', 'That’s past tense: for this afternoon you need zavřu, přijdu.'] },
      { t: 'Určitě! V poledni zavřu a přijdu taky.', why: ['A mezzogiorno si dice v poledne.', 'Říká se v poledne.', 'Кажуть v poledne.', 'At noon is v poledne.'] }
    ] },
  { say: 'Paní Nováková, budete mít na posvícení stánek?', it: ['Signora Nováková, avrà uno stand alla festa?', 'Пані Новакова, у вас буде кіоск на святі?', 'Mrs Nováková, will you have a stall at the fair?'], days: ['so'],
    task: ['Sì: venderete koláče e limonata.', 'Ano: budete prodávat koláče a limonádu.', 'Так: продаватимете колачі й лимонад.', 'Yes: you’ll be selling koláče and lemonade.'],
    ch: [
      { t: 'Ano, budeme prodávat koláče a limonádu.', tr: ['Sì, venderemo koláče e limonata.', 'Так, продаватимемо колачі й лимонад.', 'Yes, we’ll be selling koláče and lemonade.'], ok: true,
        why: ['Futuro imperfettivo: budeme + infinito, budeme prodávat.', 'Budeme prodávat (budoucí čas nedokonavý).', 'Budeme prodávat — майбутній недоконаний.', 'Imperfective future: budeme + infinitive, budeme prodávat.'] },
      { t: 'Ano, budeme prodat koláče a limonádu.', why: ['Con budeme serve l’imperfettivo: prodávat.', 'Budeme + nedokonavé: prodávat.', 'Budeme + недоконаний: prodávat.', 'With budeme you need the imperfective: prodávat.'] },
      { t: 'Ano, budeme prodávat koláče a limonáda.', why: ['Prodávat + accusativo: limonádu.', 'Prodávat co: limonádu.', 'Prodávat що: limonádu.', 'Prodávat + accusative: limonádu.'] }
    ] }
);
for (const k of ['papir', 'noviny']) CATALOG[k].thing = true;
