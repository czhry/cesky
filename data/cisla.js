'use strict';

/* Testi e contenuti del gioco Čísla. I numeri in parole sono generati dal codice in cisla.html. */
const TR = {
 "cs": {
  "← Menu": "← Menu",
  "Čísla": "Čísla",
  "I numeri cechi: leggili, scrivili e conta le cose. Attenzione a dvě stě, tři sta, pět set e a pět koček.": "Česká čísla: čti je, piš je a počítej věci. Pozor na dvě stě, tři sta, pět set a na pět koček.",
  "Livello": "Úroveň",
  "Facile: da 0 a 100": "Lehká: od 0 do 100",
  "Medio: fino a 1000, contare e fare i conti": "Střední: do 1000, počítání věcí a příklady",
  "Difficile: migliaia, anni e prezzi": "Těžká: tisíce, roky a ceny",
  "Gioca": "Hrát",
  "Domanda {a} di {b}": "Otázka {a} z {b}",
  "Punti": "Body",
  "Come si dice questo numero?": "Jak se řekne toto číslo?",
  "Quale numero è?": "Které číslo to je?",
  "Quante sono? Scegli la forma giusta.": "Kolik jich je? Vyber správný tvar.",
  "Quanto fa?": "Kolik to je?",
  "Quanto costa? Scegli la forma giusta.": "Kolik to stojí? Vyber správný tvar.",
  "In che anno?": "Ve kterém roce?",
  "Giusto!": "Správně!",
  "No: la risposta giusta è": "Ne, správně je",
  "Avanti": "Dál",
  "Risultato": "Výsledek",
  "{a} risposte giuste su {b}.": "Správně {a} z {b}.",
  "Record di questo livello: {n} su {b}.": "Rekord v této úrovni: {n} z {b}.",
  "Ancora": "Znovu",
  "Cambia livello": "Změnit úroveň",
  "Finora: {g} partite, record {n} su {b}.": "Zatím: {g} her, rekord {n} z {b}."
 },
 "uk": {
  "← Menu": "← Меню",
  "Čísla": "Числа",
  "I numeri cechi: leggili, scrivili e conta le cose. Attenzione a dvě stě, tři sta, pět set e a pět koček.": "Чеські числа: читай їх, пиши їх і рахуй речі. Увага на dvě stě, tři sta, pět set і на pět koček.",
  "Livello": "Рівень",
  "Facile: da 0 a 100": "Легкий: від 0 до 100",
  "Medio: fino a 1000, contare e fare i conti": "Середній: до 1000, лічба речей і приклади",
  "Difficile: migliaia, anni e prezzi": "Складний: тисячі, роки й ціни",
  "Gioca": "Грати",
  "Domanda {a} di {b}": "Питання {a} з {b}",
  "Punti": "Бали",
  "Come si dice questo numero?": "Як сказати це число?",
  "Quale numero è?": "Яке це число?",
  "Quante sono? Scegli la forma giusta.": "Скільки їх? Вибери правильну форму.",
  "Quanto fa?": "Скільки буде?",
  "Quanto costa? Scegli la forma giusta.": "Скільки коштує? Вибери правильну форму.",
  "In che anno?": "У якому році?",
  "Giusto!": "Правильно!",
  "No: la risposta giusta è": "Ні, правильна відповідь:",
  "Avanti": "Далі",
  "Risultato": "Результат",
  "{a} risposte giuste su {b}.": "Правильних відповідей: {a} з {b}.",
  "Record di questo livello: {n} su {b}.": "Рекорд цього рівня: {n} з {b}.",
  "Ancora": "Ще раз",
  "Cambia livello": "Змінити рівень",
  "Finora: {g} partite, record {n} su {b}.": "Досі: {g} ігор, рекорд {n} з {b}."
 }
};

/* Le regole spiegate dopo ogni risposta. */
const RULES = {
 "teens": {
  "it": "-náct sono i numeri da 11 a 19 (čtrnáct = 14), -cet e -desát le decine (čtyřicet = 40, padesát = 50).",
  "cs": "-náct jsou čísla od 11 do 19 (čtrnáct = 14), -cet a -desát jsou desítky (čtyřicet = 40, padesát = 50).",
  "uk": "-náct — це числа від 11 до 19 (čtrnáct = 14), -cet і -desát — десятки (čtyřicet = 40, padesát = 50).","en":"-náct are the numbers from 11 to 19 (čtrnáct = 14), -cet and -desát are the tens (čtyřicet = 40, padesát = 50)."
 },
 "hundreds": {
  "it": "Le centinaia: sto, dvě stě, tři sta, čtyři sta, poi pět set, šest set… (come le cose contate: 2–4 da una parte, 5 e oltre dall'altra).",
  "cs": "Stovky: sto, dvě stě, tři sta, čtyři sta, potom pět set, šest set… (jako u počítání věcí: 2–4 zvlášť, od 5 jinak).",
  "uk": "Сотні: sto, dvě stě, tři sta, čtyři sta, потім pět set, šest set… (як при лічбі речей: 2–4 окремо, від 5 інакше).","en":"Hundreds: sto, dvě stě, tři sta, čtyři sta, then pět set, šest set… (like counted things: 2–4 on one side, 5 and up on the other)."
 },
 "thousands": {
  "it": "Le migliaia: tisíc, dva tisíce, tři tisíce, čtyři tisíce, poi pět tisíc, deset tisíc, sto tisíc. Un milione è milion.",
  "cs": "Tisíce: tisíc, dva tisíce, tři tisíce, čtyři tisíce, potom pět tisíc, deset tisíc, sto tisíc. Potom milion.",
  "uk": "Тисячі: tisíc, dva tisíce, tři tisíce, čtyři tisíce, потім pět tisíc, deset tisíc, sto tisíc. Мільйон — milion.","en":"Thousands: tisíc, dva tisíce, tři tisíce, čtyři tisíce, then pět tisíc, deset tisíc, sto tisíc. A million is milion."
 },
 "plain": {
  "it": "Prima le decine, poi le unità: 47 = čtyřicet sedm (si dice anche sedmačtyřicet).",
  "cs": "Nejdřív desítky, potom jednotky: 47 = čtyřicet sedm (říká se i sedmačtyřicet).",
  "uk": "Спочатку десятки, потім одиниці: 47 = čtyřicet sedm (кажуть і sedmačtyřicet).","en":"Tens first, then units: 47 = čtyřicet sedm (you can also say sedmačtyřicet)."
 },
 "count1": {
  "it": "Con 1 il numero si accorda col genere: jeden (maschile), jedna (femminile), jedno (neutro), e il nome resta al singolare.",
  "cs": "S jedničkou se číslovka shoduje s rodem: jeden, jedna, jedno, a jméno zůstává v jednotném čísle.",
  "uk": "З одиницею числівник узгоджується з родом: jeden (чол.), jedna (жін.), jedno (сер.), а іменник в однині.","en":"With 1 the number agrees with the gender: jeden (masculine), jedna (feminine), jedno (neuter), and the noun stays singular."
 },
 "count24": {
  "it": "Con 2, 3, 4 il nome va al nominativo plurale: dva psi, tři kočky, čtyři auta. Dva solo coi maschili, dvě con femminili e neutri.",
  "cs": "S čísly 2, 3, 4 je jméno v 1. pádě množného čísla: dva psi, tři kočky, čtyři auta. Dva jen s mužským rodem, dvě se ženským a středním.",
  "uk": "З 2, 3, 4 іменник у називному відмінку множини: dva psi, tři kočky, čtyři auta. Dva лише з чоловічим родом, dvě — з жіночим і середнім.","en":"With 2, 3, 4 the noun goes into the nominative plural: dva psi, tři kočky, čtyři auta. Dva only with masculines, dvě with feminines and neuters."
 },
 "count5": {
  "it": "Da 5 in su il nome va al genitivo plurale: pět psů, šest koček, deset aut, sto korun.",
  "cs": "Od pěti výš je jméno ve 2. pádě množného čísla: pět psů, šest koček, deset aut, sto korun.",
  "uk": "Від п’яти іменник у родовому відмінку множини: pět psů, šest koček, deset aut, sto korun.","en":"From 5 upwards the noun goes into the genitive plural: pět psů, šest koček, deset aut, sto korun."
 },
 "math": {
  "it": "Plus = più, minus = meno, krát = per. «Kolik je dva plus tři?» = quanto fa due più tre?",
  "cs": "Plus, minus, krát. „Kolik je dva plus tři?“",
  "uk": "Plus — плюс, minus — мінус, krát — помножити. «Kolik je dva plus tři?» = скільки буде два плюс три?","en":"Plus = plus, minus = minus, krát = times. «Kolik je dva plus tři?» = what is two plus three?"
 },
 "year": {
  "it": "Gli anni si leggono come numeri interi: 1989 = tisíc devět set osmdesát devět; nel parlato anche devatenáct set osmdesát devět.",
  "cs": "Roky se čtou jako celá čísla: 1989 = tisíc devět set osmdesát devět; hovorově i devatenáct set osmdesát devět.",
  "uk": "Роки читають як цілі числа: 1989 = tisíc devět set osmdesát devět; розмовно також devatenáct set osmdesát devět.","en":"Years are read as whole numbers: 1989 = tisíc devět set osmdesát devět; in speech also devatenáct set osmdesát devět."
 }
};

/* Cose da contare. g: genere (m maschile animato, i maschile inanimato, f, n). sg: 1, pl: 2-4, gpl: da 5. */
const NOUNS = [
  { sg: 'pes', pl: 'psi', gpl: 'psů', g: 'm', img: '🐕', it: 'cane', uk: 'пес', en: 'dog' },
  { sg: 'kluk', pl: 'kluci', gpl: 'kluků', g: 'm', img: '👦', it: 'ragazzo', uk: 'хлопець', en: 'boy' },
  { sg: 'student', pl: 'studenti', gpl: 'studentů', g: 'm', img: '🧑‍🎓', it: 'studente', uk: 'студент', en: 'student' },
  { sg: 'kocour', pl: 'kocouři', gpl: 'kocourů', g: 'm', img: '🐱', it: 'gatto (maschio)', uk: 'кіт', en: 'cat (male)' },
  { sg: 'bratr', pl: 'bratři', gpl: 'bratrů', g: 'm', img: '👬', it: 'fratello', uk: 'брат', en: 'brother' },
  { sg: 'učitel', pl: 'učitelé', gpl: 'učitelů', g: 'm', img: '🧑‍🏫', it: 'insegnante', uk: 'учитель', en: 'teacher' },
  { sg: 'muž', pl: 'muži', gpl: 'mužů', g: 'm', img: '👨', it: 'uomo', uk: 'чоловік', en: 'man' },
  { sg: 'hrad', pl: 'hrady', gpl: 'hradů', g: 'i', img: '🏰', it: 'castello', uk: 'замок', en: 'castle' },
  { sg: 'dům', pl: 'domy', gpl: 'domů', g: 'i', img: '🏠', it: 'casa', uk: 'будинок', en: 'house' },
  { sg: 'počítač', pl: 'počítače', gpl: 'počítačů', g: 'i', img: '💻', it: 'computer', uk: 'комп’ютер', en: 'computer' },
  { sg: 'banán', pl: 'banány', gpl: 'banánů', g: 'i', img: '🍌', it: 'banana', uk: 'банан', en: 'banana' },
  { sg: 'dort', pl: 'dorty', gpl: 'dortů', g: 'i', img: '🎂', it: 'torta', uk: 'торт', en: 'cake' },
  { sg: 'klíč', pl: 'klíče', gpl: 'klíčů', g: 'i', img: '🔑', it: 'chiave', uk: 'ключ', en: 'key' },
  { sg: 'míč', pl: 'míče', gpl: 'míčů', g: 'i', img: '⚽', it: 'pallone', uk: 'м’яч', en: 'ball' },
  { sg: 'rohlík', pl: 'rohlíky', gpl: 'rohlíků', g: 'i', img: '🥖', it: 'panino (rohlík)', uk: 'рогалик', en: 'bread roll (rohlík)' },
  { sg: 'kočka', pl: 'kočky', gpl: 'koček', g: 'f', img: '🐈', it: 'gatto', uk: 'кішка', en: 'cat' },
  { sg: 'žena', pl: 'ženy', gpl: 'žen', g: 'f', img: '👩', it: 'donna', uk: 'жінка', en: 'woman' },
  { sg: 'židle', pl: 'židle', gpl: 'židlí', g: 'f', img: '🪑', it: 'sedia', uk: 'стілець', en: 'chair' },
  { sg: 'růže', pl: 'růže', gpl: 'růží', g: 'f', img: '🌹', it: 'rosa', uk: 'троянда', en: 'rose' },
  { sg: 'sestra', pl: 'sestry', gpl: 'sester', g: 'f', img: '👭', it: 'sorella', uk: 'сестра', en: 'sister' },
  { sg: 'kniha', pl: 'knihy', gpl: 'knih', g: 'f', img: '📕', it: 'libro', uk: 'книжка', en: 'book' },
  { sg: 'lžíce', pl: 'lžíce', gpl: 'lžic', g: 'f', img: '🥄', it: 'cucchiaio', uk: 'ложка', en: 'spoon' },
  { sg: 'myš', pl: 'myši', gpl: 'myší', g: 'f', img: '🐁', it: 'topo', uk: 'миша', en: 'mouse' },
  { sg: 'hruška', pl: 'hrušky', gpl: 'hrušek', g: 'f', img: '🍐', it: 'pera', uk: 'груша', en: 'pear' },
  { sg: 'ryba', pl: 'ryby', gpl: 'ryb', g: 'f', img: '🐟', it: 'pesce', uk: 'риба', en: 'fish' },
  { sg: 'auto', pl: 'auta', gpl: 'aut', g: 'n', img: '🚗', it: 'macchina', uk: 'автомобіль', en: 'car' },
  { sg: 'kolo', pl: 'kola', gpl: 'kol', g: 'n', img: '🚲', it: 'bicicletta', uk: 'велосипед', en: 'bicycle' },
  { sg: 'jablko', pl: 'jablka', gpl: 'jablek', g: 'n', img: '🍎', it: 'mela', uk: 'яблуко', en: 'apple' },
  { sg: 'vejce', pl: 'vejce', gpl: 'vajec', g: 'n', img: '🥚', it: 'uovo', uk: 'яйце', en: 'egg' },
  { sg: 'kuře', pl: 'kuřata', gpl: 'kuřat', g: 'n', img: '🐥', it: 'pulcino', uk: 'курча', en: 'chick' },
  { sg: 'kotě', pl: 'koťata', gpl: 'koťat', g: 'n', img: '🐱', it: 'gattino', uk: 'кошеня', en: 'kitten' },
  { sg: 'pivo', pl: 'piva', gpl: 'piv', g: 'n', img: '🍺', it: 'birra', uk: 'пиво', en: 'beer' },
  { sg: 'kolo', pl: 'kola', gpl: 'kol', g: 'n', img: '🚲', it: 'bicicletta', uk: 'велосипед', en: 'bicycle' },
  { sg: 'letadlo', pl: 'letadla', gpl: 'letadel', g: 'n', img: '✈️', it: 'aereo', uk: 'літак', en: 'plane' },
  { sg: 'vajíčko', pl: 'vajíčka', gpl: 'vajíček', g: 'n', img: '🥚', it: 'ovetto', uk: 'яєчко', en: 'little egg' }
];

/* Cose che si comprano, per i prezzi in corone. */
const PRICES = [
  { img: '☕', cs: 'káva', it: 'caffè', uk: 'кава', en: 'coffee' },
  { img: '🍺', cs: 'pivo', it: 'birra', uk: 'пиво', en: 'beer' },
  { img: '🥖', cs: 'rohlík', it: 'panino', uk: 'рогалик', en: 'sandwich' },
  { img: '🎫', cs: 'jízdenka', it: 'biglietto', uk: 'квиток', en: 'ticket' },
  { img: '🍦', cs: 'zmrzlina', it: 'gelato', uk: 'морозиво', en: 'ice cream' },
  { img: '📕', cs: 'kniha', it: 'libro', uk: 'книжка', en: 'book' },
  { img: '👟', cs: 'boty', it: 'scarpe', uk: 'взуття', en: 'shoes' },
  { img: '🚲', cs: 'kolo', it: 'bicicletta', uk: 'велосипед', en: 'bicycle' }
];

/* Anni importanti per la storia ceca: si legge l'anno, la frase è solo un aiuto. */
const YEARS = [
  { y: 1348, it: 'fondazione dell\'Università Carlo', uk: 'заснування Карлового університету', en: 'founding of Charles University' },
  { y: 1415, it: 'Jan Hus viene bruciato a Costanza', uk: 'Яна Гуса спалено в Констанці', en: 'Jan Hus is burned at Constance' },
  { y: 1620, it: 'battaglia della Montagna Bianca', uk: 'битва на Білій горі', en: 'Battle of White Mountain' },
  { y: 1918, it: 'nasce la Cecoslovacchia', uk: 'постає Чехословаччина', en: 'Czechoslovakia is born' },
  { y: 1938, it: 'accordo di Monaco', uk: 'Мюнхенська угода', en: 'Munich Agreement' },
  { y: 1968, it: 'Primavera di Praga', uk: 'Празька весна', en: 'Prague Spring' },
  { y: 1989, it: 'Rivoluzione di velluto', uk: 'Оксамитова революція', en: 'Velvet Revolution' },
  { y: 1993, it: 'nasce la Repubblica Ceca', uk: 'постає Чеська Республіка', en: 'the Czech Republic is born' },
  { y: 2004, it: 'la Cechia entra nell\'Unione europea', uk: 'Чехія вступає до ЄС', en: 'Czechia joins the European Union' },
  { y: 1357, it: 'si posa la prima pietra del Ponte Carlo', uk: 'закладено перший камінь Карлового мосту', en: 'the foundation stone of Charles Bridge is laid' },
  { y: 1866, it: 'prima della Sposa venduta di Smetana', uk: 'прем’єра «Проданої нареченої» Сметани', en: 'premiere of Smetana\'s Bartered Bride' },
  { y: 1882, it: 'l\'università di Praga si divide in ceca e tedesca', uk: 'празький університет поділено на чеський і німецький', en: 'the Prague university splits into Czech and German' }
];

/* English */
TR.en = {
  "← Menu": "← Menu",
  "Čísla": "Čísla",
  "I numeri cechi: leggili, scrivili e conta le cose. Attenzione a dvě stě, tři sta, pět set e a pět koček.": "Czech numbers: read them, write them and count things. Watch out for dvě stě, tři sta, pět set and for pět koček.",
  "Livello": "Level",
  "Facile: da 0 a 100": "Easy: from 0 to 100",
  "Medio: fino a 1000, contare e fare i conti": "Medium: up to 1000, counting and sums",
  "Difficile: migliaia, anni e prezzi": "Hard: thousands, years and prices",
  "Gioca": "Play",
  "Domanda {a} di {b}": "Question {a} of {b}",
  "Punti": "Points",
  "Come si dice questo numero?": "How do you say this number?",
  "Quale numero è?": "Which number is it?",
  "Quante sono? Scegli la forma giusta.": "How many are there? Choose the right form.",
  "Quanto fa?": "How much is it?",
  "Quanto costa? Scegli la forma giusta.": "How much does it cost? Choose the right form.",
  "In che anno?": "In what year?",
  "Giusto!": "Correct!",
  "No: la risposta giusta è": "No: the correct answer is",
  "Avanti": "Next",
  "Risultato": "Result",
  "{a} risposte giuste su {b}.": "{a} correct answers out of {b}.",
  "Record di questo livello: {n} su {b}.": "Best for this level: {n} out of {b}.",
  "Ancora": "Again",
  "Cambia livello": "Change level",
  "Finora: {g} partite, record {n} su {b}.": "So far: {g} games, best {n} out of {b}."
};

/* Testi di Čísla na letišti. */
Object.assign(TR.cs, {
 "Il poliziotto vuole il tuo passaporto: come si legge il numero? Scegli la scritta giusta.": "Policista chce vidět tvůj pas: jak se čte to číslo? Vyber správný zápis.",
 "Controllo passaporti": "Pasová kontrola",
 "Passaporti: {n} di {t}": "Pasy: {n} z {t}",
 "Non lo trovo": "Nemůžu ho najít",
 "Eccolo: {d} = {w}. Toccalo!": "Tady je: {d} = {w}. Ťukni na něj!",
 "Suoni": "Zvuky",
 "All'aeroporto": "Na letišti",
 "Nel salone dell'aeroporto c'è tantissima gente, e ognuno ha un numero sulla maglietta.": "V letištní hale je spousta lidí a každý má na tričku číslo.",
 "Ascolta gli annunci in ceco: chi cercano? Trascina col dito per girare l'aeroporto e tocca la persona giusta.": "Poslouchej hlášení: koho hledají? Táhni prstem po hale a ťukni na správného člověka.",
 "Attento ai numeri simili: čtrnáct e čtyřicet non sono la stessa cosa! Hai 3 errori a disposizione.": "Pozor na podobná čísla: čtrnáct a čtyřicet není totéž! Smíš se třikrát splést.",
 "Ripeti l'annuncio": "Zopakovat hlášení",
 "Più lentamente": "Pomaleji",
 "Salone dell'aeroporto: trascina per muoverti": "Letištní hala: táhni pro pohyb",
 "↔ Trascina per muoverti": "↔ Táhni prstem po hale",
 "Trovati: {n} di {t}": "Nalezeno: {n} z {t}",
 "Errori rimasti: {n}": "Zbývající pokusy: {n}",
 "Giusto! {d} = {w}": "Správně! {d} = {w}",
 "No, questa persona ha il {d}: {w}.": "Ne, tenhle člověk má {d}: {w}.",
 "Tentativi finiti. Eccolo: {d} = {w}.": "Došly ti pokusy. Hledaný člověk je tady: {d} = {w}.",
 "Tutti trovati!": "Všichni nalezeni!",
 "Fine della partita": "Konec hry",
 "Trovati {n} su {t} · tempo {s}": "Nalezeno {n} z {t} · čas {s}",
 "Record: {s}": "Rekord: {s}",
 "Partite: {n}": "Hry: {n}",
 "Chi cercavano:": "Koho jsme hledali:",
 "Facile": "Lehká",
 "Medio": "Střední",
 "Difficile": "Těžká",
 "Questo browser non sa leggere ad alta voce: prova con Chrome, Edge o Safari.": "Tento prohlížeč neumí číst nahlas: zkus Chrome, Edge nebo Safari.",
 "Voce ceca: {v}": "Český hlas: {v}",
 "Non trovo una voce ceca su questo dispositivo. Il gioco prova lo stesso, ma la pronuncia potrebbe essere sbagliata. Su Windows: Impostazioni → Ora e lingua → Voce → Aggiungi voci → Čeština. Su Android: Impostazioni → Sintesi vocale → Google → installa il ceco.": "Na tomto zařízení nenacházím český hlas. Hra to zkusí i tak, ale výslovnost může být špatná. Ve Windows: Nastavení → Čas a jazyk → Řeč → Přidat hlasy → Čeština. V Androidu: Nastavení → Převod textu na řeč → Google → nainstalovat češtinu.",
 "← Menu": "← Menu"
});
Object.assign(TR.uk, {
 "Il poliziotto vuole il tuo passaporto: come si legge il numero? Scegli la scritta giusta.": "Поліцейський хоче бачити твій паспорт: як читається номер? Вибери правильний запис.",
 "Controllo passaporti": "Паспортний контроль",
 "Passaporti: {n} di {t}": "Паспорти: {n} з {t}",
 "Non lo trovo": "Не можу знайти",
 "Eccolo: {d} = {w}. Toccalo!": "Ось: {d} = {w}. Торкнися!",
 "Suoni": "Звуки",
 "All'aeroporto": "В аеропорту",
 "Nel salone dell'aeroporto c'è tantissima gente, e ognuno ha un numero sulla maglietta.": "У залі аеропорту дуже багато людей, і в кожного на футболці число.",
 "Ascolta gli annunci in ceco: chi cercano? Trascina col dito per girare l'aeroporto e tocca la persona giusta.": "Слухай оголошення чеською: кого шукають? Тягни пальцем, щоб ходити аеропортом, і торкнися потрібної людини.",
 "Attento ai numeri simili: čtrnáct e čtyřicet non sono la stessa cosa! Hai 3 errori a disposizione.": "Обережно з подібними числами: čtrnáct і čtyřicet — не одне й те саме! Можна помилитися тричі.",
 "Ripeti l'annuncio": "Повторити оголошення",
 "Più lentamente": "Повільніше",
 "Salone dell'aeroporto: trascina per muoverti": "Зала аеропорту: тягни, щоб рухатися",
 "↔ Trascina per muoverti": "↔ Тягни, щоб рухатися",
 "Trovati: {n} di {t}": "Знайдено: {n} з {t}",
 "Errori rimasti: {n}": "Залишилось спроб: {n}",
 "Giusto! {d} = {w}": "Правильно! {d} = {w}",
 "No, questa persona ha il {d}: {w}.": "Ні, у цієї людини {d}: {w}.",
 "Tentativi finiti. Eccolo: {d} = {w}.": "Спроби закінчились. Ось кого шукали: {d} = {w}.",
 "Tutti trovati!": "Усіх знайдено!",
 "Fine della partita": "Кінець гри",
 "Trovati {n} su {t} · tempo {s}": "Знайдено {n} з {t} · час {s}",
 "Record: {s}": "Рекорд: {s}",
 "Partite: {n}": "Ігор: {n}",
 "Chi cercavano:": "Кого шукали:",
 "Facile": "Легкий",
 "Medio": "Середній",
 "Difficile": "Складний",
 "Questo browser non sa leggere ad alta voce: prova con Chrome, Edge o Safari.": "Цей браузер не вміє читати вголос: спробуй Chrome, Edge або Safari.",
 "Voce ceca: {v}": "Чеський голос: {v}",
 "Non trovo una voce ceca su questo dispositivo. Il gioco prova lo stesso, ma la pronuncia potrebbe essere sbagliata. Su Windows: Impostazioni → Ora e lingua → Voce → Aggiungi voci → Čeština. Su Android: Impostazioni → Sintesi vocale → Google → installa il ceco.": "Не знаходжу чеського голосу на цьому пристрої. Гра все одно спробує, але вимова може бути неправильна. У Windows: Параметри → Час і мова → Мовлення → Додати голоси → Čeština. В Android: Налаштування → Синтез мовлення → Google → встановити чеську.",
 "← Menu": "← Меню"
});
Object.assign(TR.en, {
 "Il poliziotto vuole il tuo passaporto: come si legge il numero? Scegli la scritta giusta.": "The police officer wants your passport: how do you read the number? Choose the right words.",
 "Controllo passaporti": "Passport control",
 "Passaporti: {n} di {t}": "Passports: {n} of {t}",
 "Non lo trovo": "I can't find it",
 "Eccolo: {d} = {w}. Toccalo!": "Here: {d} = {w}. Tap them!",
 "Suoni": "Sounds",
 "All'aeroporto": "At the airport",
 "Nel salone dell'aeroporto c'è tantissima gente, e ognuno ha un numero sulla maglietta.": "The airport hall is full of people, and everyone has a number on their T-shirt.",
 "Ascolta gli annunci in ceco: chi cercano? Trascina col dito per girare l'aeroporto e tocca la persona giusta.": "Listen to the announcements in Czech: who are they looking for? Drag with your finger to move around the airport and tap the right person.",
 "Attento ai numeri simili: čtrnáct e čtyřicet non sono la stessa cosa! Hai 3 errori a disposizione.": "Watch out for similar numbers: čtrnáct and čtyřicet are not the same! You can make 3 mistakes.",
 "Ripeti l'annuncio": "Repeat the announcement",
 "Più lentamente": "More slowly",
 "Salone dell'aeroporto: trascina per muoverti": "Airport hall: drag to move",
 "↔ Trascina per muoverti": "↔ Drag to move around",
 "Trovati: {n} di {t}": "Found: {n} of {t}",
 "Errori rimasti: {n}": "Tries left: {n}",
 "Giusto! {d} = {w}": "Right! {d} = {w}",
 "No, questa persona ha il {d}: {w}.": "No, this person has {d}: {w}.",
 "Tentativi finiti. Eccolo: {d} = {w}.": "Out of tries. Here they are: {d} = {w}.",
 "Tutti trovati!": "Everyone found!",
 "Fine della partita": "Game over",
 "Trovati {n} su {t} · tempo {s}": "Found {n} of {t} · time {s}",
 "Record: {s}": "Best: {s}",
 "Partite: {n}": "Games: {n}",
 "Chi cercavano:": "Who they were looking for:",
 "Facile": "Easy",
 "Medio": "Medium",
 "Difficile": "Hard",
 "Questo browser non sa leggere ad alta voce: prova con Chrome, Edge o Safari.": "This browser can't read aloud: try Chrome, Edge or Safari.",
 "Voce ceca: {v}": "Czech voice: {v}",
 "Non trovo una voce ceca su questo dispositivo. Il gioco prova lo stesso, ma la pronuncia potrebbe essere sbagliata. Su Windows: Impostazioni → Ora e lingua → Voce → Aggiungi voci → Čeština. Su Android: Impostazioni → Sintesi vocale → Google → installa il ceco.": "I can't find a Czech voice on this device. The game will try anyway, but the pronunciation may be wrong. On Windows: Settings → Time & language → Speech → Add voices → Čeština. On Android: Settings → Text-to-speech → Google → install Czech.",
 "← Menu": "← Menu"
});

/* Testi del bar. */
Object.assign(TR.cs, {
 "Al bar": "V kavárně",
 "Ripeti": "Zopakovat",
 "Il barista ti dice quanto pagare: metti sul banco monete e banconote per la somma esatta, poi paga.": "Barista ti řekne, kolik platíš: polož na pult mince a bankovky přesně na tu částku a zaplať.",
 "Togli tutto": "Vrátit vše",
 "Paga": "Zaplatit",
 "Tocca le monete qui sotto": "Ťukni na mince dole",
});
Object.assign(TR.uk, {
 "Al bar": "У кав'ярні",
 "Ripeti": "Повторити",
 "Il barista ti dice quanto pagare: metti sul banco monete e banconote per la somma esatta, poi paga.": "Бариста каже, скільки платити: поклади на прилавок монети й банкноти на точну суму, а потім заплати.",
 "Togli tutto": "Забрати все",
 "Paga": "Заплатити",
 "Tocca le monete qui sotto": "Торкнися монет унизу",
});
Object.assign(TR.en, {
 "Al bar": "At the café",
 "Ripeti": "Repeat",
 "Il barista ti dice quanto pagare: metti sul banco monete e banconote per la somma esatta, poi paga.": "The barista tells you how much to pay: put coins and notes on the counter for the exact amount, then pay.",
 "Togli tutto": "Take it all back",
 "Paga": "Pay",
 "Tocca le monete qui sotto": "Tap the coins below",
});

/* Testi del cut-in. */
Object.assign(TR.cs, {
 "Entri in aeroporto": "Vcházíš na letiště",
 "Tocca per continuare": "Ťukni a pokračuj",
});
Object.assign(TR.uk, {
 "Entri in aeroporto": "Ти заходиш в аеропорт",
 "Tocca per continuare": "Торкнися, щоб продовжити",
});
Object.assign(TR.en, {
 "Entri in aeroporto": "You walk into the airport",
 "Tocca per continuare": "Tap to continue",
});

/* Testi delle uscite. */
Object.assign(TR.cs, {
 "Alle uscite": "U východů",
 "Annunci dei voli": "Hlášení o letech",
 "Guarda il numero del tuo volo sul biglietto, ascolta a quale uscita va e scegli il corridoio giusto.": "Podívej se na číslo svého letu na letence, poslouchej, ze kterého východu odlétá, a vyber správnou chodbu.",
 "Poi vai al bar a pagare la somma esatta, passi il controllo passaporti, trovi l'uscita del tuo volo e ti metti al tuo posto nella fila.": "Potom zaplatíš v kavárně přesnou částku, projdeš pasovou kontrolou, najdeš východ ke svému letu a postavíš se na své místo ve frontě."
});
Object.assign(TR.uk, {
 "Alle uscite": "Біля виходів",
 "Annunci dei voli": "Оголошення рейсів",
 "Guarda il numero del tuo volo sul biglietto, ascolta a quale uscita va e scegli il corridoio giusto.": "Подивися на номер свого рейсу в квитку, послухай, з якого виходу він вилітає, і вибери правильний коридор.",
 "Poi vai al bar a pagare la somma esatta, passi il controllo passaporti, trovi l'uscita del tuo volo e ti metti al tuo posto nella fila.": "Потім ти платиш у кав'ярні точну суму, проходиш паспортний контроль, шукаєш вихід на свій рейс і стаєш на своє місце в черзі."
});
Object.assign(TR.en, {
 "Alle uscite": "At the gates",
 "Annunci dei voli": "Flight announcements",
 "Guarda il numero del tuo volo sul biglietto, ascolta a quale uscita va e scegli il corridoio giusto.": "Look at your flight number on the ticket, listen for its gate and choose the right corridor.",
 "Poi vai al bar a pagare la somma esatta, passi il controllo passaporti, trovi l'uscita del tuo volo e ti metti al tuo posto nella fila.": "Then you pay the exact amount at the café, go through passport control, find your flight's gate and take your place in the queue."
});

/* Testi della fila all'imbarco. */
Object.assign(TR.cs, {
 "In fila": "Ve frontě",
 "L'hostess ti dice il tuo posto nella fila: scorri col dito e tocca la persona con quel numero.": "Letuška ti řekne tvoje místo ve frontě: posuň prstem a ťukni na člověka s tím číslem.",
 "L'hostess ti dice il tuo numero nella fila: tocca un gruppo per entrarci, poi scendi fino al numero giusto e toccalo.": "Letuška ti řekne tvoje číslo ve frontě: ťukni na skupinu, vejdi do ní a pokračuj až ke správnému číslu.",
 "Fila": "Fronta",
 "Torna indietro": "Zpět",
 "Buon viaggio!": "Šťastnou cestu!",
 "Tappa {n} di {t}": "Zastávka {n} z {t}"
});
Object.assign(TR.uk, {
 "In fila": "У черзі",
 "L'hostess ti dice il tuo posto nella fila: scorri col dito e tocca la persona con quel numero.": "Стюардеса каже твоє місце в черзі: гортай пальцем і торкнися людини з цим номером.",
 "L'hostess ti dice il tuo numero nella fila: tocca un gruppo per entrarci, poi scendi fino al numero giusto e toccalo.": "Стюардеса каже твій номер у черзі: торкнися групи, щоб увійти в неї, спускайся до потрібного номера і торкнися його.",
 "Fila": "Черга",
 "Torna indietro": "Назад",
 "Buon viaggio!": "Щасливої дороги!",
 "Tappa {n} di {t}": "Етап {n} з {t}"
});
Object.assign(TR.en, {
 "In fila": "In the queue",
 "L'hostess ti dice il tuo posto nella fila: scorri col dito e tocca la persona con quel numero.": "The flight attendant tells you your place in the queue: swipe and tap the person with that number.",
 "L'hostess ti dice il tuo numero nella fila: tocca un gruppo per entrarci, poi scendi fino al numero giusto e toccalo.": "The flight attendant tells you your number in the queue: tap a group to go into it, then go down to the right number and tap it.",
 "Fila": "Queue",
 "Torna indietro": "Back",
 "Buon viaggio!": "Have a good flight!",
 "Tappa {n} di {t}": "Stop {n} of {t}"
});

/* Il passaporto: la data di scadenza. */
Object.assign(TR.cs, {
 "Ora il poliziotto chiede fino a quando vale il passaporto: come si legge la data?": "Teď se policista ptá, do kdy pas platí: jak se čte datum?"
});
Object.assign(TR.uk, {
 "Ora il poliziotto chiede fino a quando vale il passaporto: come si legge la data?": "Тепер поліцейський питає, до якого числа дійсний паспорт: як читається дата?"
});
Object.assign(TR.en, {
 "Ora il poliziotto chiede fino a quando vale il passaporto: come si legge la data?": "Now the officer asks until when the passport is valid: how do you read the date?"
});

/* Prima di salire: la data di nascita. */
Object.assign(TR.cs, {
 "La hostess controlla il passaporto e chiede la tua data di nascita: come si legge?": "Letuška kontroluje pas a ptá se na tvoje datum narození: jak se čte?",
 "Data di nascita": "Datum narození"
});
Object.assign(TR.uk, {
 "La hostess controlla il passaporto e chiede la tua data di nascita: come si legge?": "Стюардеса перевіряє паспорт і питає твою дату народження: як вона читається?",
 "Data di nascita": "Дата народження"
});
Object.assign(TR.en, {
 "La hostess controlla il passaporto e chiede la tua data di nascita: come si legge?": "The flight attendant checks your passport and asks your date of birth: how do you read it?",
 "Data di nascita": "Date of birth"
});

/* La signora e il tabellone. */
Object.assign(TR.cs, {
 "Una signora non vede il tabellone: trova il suo volo e dille in ceco a che ora parte.": "Paní nevidí na tabuli: najdi její let a řekni jí česky, v kolik odlétá.",
 "L'ora si dice coi numeri: ve čtrnáct třicet pět. «Ve» davanti a dv-, tř-, čt-: ve dvě, ve tři, ve čtrnáct.": "Čas se říká čísly: ve čtrnáct třicet pět. „Ve“ před dv-, tř-, čt-: ve dvě, ve tři, ve čtrnáct.",
 "Il tabellone": "Tabule odletů",
 "La signora e il tabellone": "Paní u tabule odletů"
});
Object.assign(TR.uk, {
 "Una signora non vede il tabellone: trova il suo volo e dille in ceco a che ora parte.": "Пані не бачить табло: знайди її рейс і скажи їй чеською, о котрій він вилітає.",
 "L'ora si dice coi numeri: ve čtrnáct třicet pět. «Ve» davanti a dv-, tř-, čt-: ve dvě, ve tři, ve čtrnáct.": "Час кажуть числами: ve čtrnáct třicet pět. «Ve» перед dv-, tř-, čt-: ve dvě, ve tři, ve čtrnáct.",
 "Il tabellone": "Табло вильотів",
 "La signora e il tabellone": "Пані біля табло"
});
Object.assign(TR.en, {
 "Una signora non vede il tabellone: trova il suo volo e dille in ceco a che ora parte.": "A lady can't see the departures board: find her flight and tell her in Czech what time it leaves.",
 "L'ora si dice coi numeri: ve čtrnáct třicet pět. «Ve» davanti a dv-, tř-, čt-: ve dvě, ve tři, ve čtrnáct.": "Times are said with numbers: ve čtrnáct třicet pět. «Ve» before dv-, tř-, čt-: ve dvě, ve tři, ve čtrnáct.",
 "Il tabellone": "Departures board",
 "La signora e il tabellone": "The lady at the departures board"
});

/* A bordo: il posto. */
Object.assign(TR.cs, {
 "Sei a bordo: leggi il numero del posto sul biglietto e chiedi alla hostess dov'è. Scegli come si dice.": "Jsi na palubě: přečti si číslo sedadla na lístku a zeptej se letušky, kde je. Vyber, jak se to řekne.",
 "A bordo": "Na palubě"
});
Object.assign(TR.uk, {
 "Sei a bordo: leggi il numero del posto sul biglietto e chiedi alla hostess dov'è. Scegli come si dice.": "Ти на борту: прочитай номер місця в квитку й запитай стюардесу, де воно. Вибери, як це сказати.",
 "A bordo": "На борту"
});
Object.assign(TR.en, {
 "Sei a bordo: leggi il numero del posto sul biglietto e chiedi alla hostess dov'è. Scegli come si dice.": "You're on board: read the seat number on your ticket and ask the flight attendant where it is. Choose how to say it.",
 "A bordo": "On board"
});

/* ---------- Il motore dei numeri (dal vecchio gioco a domande, tenuto per le avventure all'aeroporto) ---------- */

/* I numeri in parole (words, under1000) stanno in shared/voce.js. */
/* Gli ordinali da 1 a 9 999 (maschile): první, druhý... třicátý sedmý, třístý, čtyřtisící devítistý dvacátý první. */
const ORD = ['', 'první', 'druhý', 'třetí', 'čtvrtý', 'pátý', 'šestý', 'sedmý', 'osmý', 'devátý'];
const ORD_TEEN = ['desátý', 'jedenáctý', 'dvanáctý', 'třináctý', 'čtrnáctý', 'patnáctý', 'šestnáctý', 'sedmnáctý', 'osmnáctý', 'devatenáctý'];
const ORD_TENS = ['', '', 'dvacátý', 'třicátý', 'čtyřicátý', 'padesátý', 'šedesátý', 'sedmdesátý', 'osmdesátý', 'devadesátý'];
const ORD_HUND = ['', 'stý', 'dvoustý', 'třístý', 'čtyřstý', 'pětistý', 'šestistý', 'sedmistý', 'osmistý', 'devítistý'];
const ORD_THOU = ['', 'tisící', 'dvoutisící', 'třítisící', 'čtyřtisící', 'pětitisící', 'šestitisící', 'sedmitisící', 'osmitisící', 'devítitisící'];
function ordinal(n) {
  if (n >= 100) {
    const head = n >= 1000 ? [ORD_THOU[Math.floor(n / 1000)], ORD_HUND[Math.floor(n / 100) % 10]] : [ORD_HUND[Math.floor(n / 100)]];
    return [...head, n % 100 ? ordinal(n % 100) : ''].filter(Boolean).join(' ');
  }
  if (n < 10) return ORD[n];
  if (n < 20) return ORD_TEEN[n - 10];
  return ORD_TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ORD[n % 10] : '');
}
/* Le date (come in Kalendář): dvacátého třetího listopadu, al genitivo. */
const MON_NOM = ['', 'leden', 'únor', 'březen', 'duben', 'květen', 'červen', 'červenec', 'srpen', 'září', 'říjen', 'listopad', 'prosinec'];
const MON_GEN = ['', 'ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'];
const MON_LOC = ['', 'lednu', 'únoru', 'březnu', 'dubnu', 'květnu', 'červnu', 'červenci', 'srpnu', 'září', 'říjnu', 'listopadu', 'prosinci'];
const ORD_G = ['', 'prvního', 'druhého', 'třetího', 'čtvrtého', 'pátého', 'šestého', 'sedmého', 'osmého', 'devátého', 'desátého', 'jedenáctého', 'dvanáctého',
  'třináctého', 'čtrnáctého', 'patnáctého', 'šestnáctého', 'sedmnáctého', 'osmnáctého', 'devatenáctého', 'dvacátého'];
const ordG = d => (d <= 20 ? ORD_G[d] : (d < 30 ? 'dvacátého' : 'třicátého') + (d % 10 ? ' ' + ORD_G[d % 10] : ''));
const sayDate = (d, m) => `${ordG(d)} ${MON_GEN[m]}`;
const TEEN_TENS = { 13: 'třicátého', 14: 'čtyřicátého', 15: 'padesátého', 16: 'šedesátého', 18: 'osmdesátého', 19: 'devadesátého', 30: 'třináctého' };
const nearMonth = (m, k) => (m + k + 11) % 12 + 1;
/* Errori tipici: mese al nominativo o al locativo, giorno al nominativo o cardinale, mese o giorno vicino,
   třináctého/třicátého, decine e unità al contrario. */
function dateWrong(d, m) {
  const out = [`${ordG(d)} ${MON_NOM[m]}`, `${ordinal(d)} ${MON_GEN[m]}`, `${words(d)} ${MON_GEN[m]}`, `${ordG(d)} ${MON_LOC[m]}`,
    sayDate(d, nearMonth(m, 1)), sayDate(d, nearMonth(m, -1)), sayDate(d + 1, m)];
  if (d > 1) out.push(sayDate(d - 1, m));
  if (TEEN_TENS[d]) out.push(`${TEEN_TENS[d]} ${MON_GEN[m]}`);
  if (d > 20 && d % 10) out.push(`${ORD_G[d % 10]} ${d < 30 ? 'dvacátého' : 'třicátého'} ${MON_GEN[m]}`);
  return out.filter(x => !x.includes('undefined'));
}
const DATE_RULE = {
  it: 'La data si dice al genitivo: ordinale + mese, «dvacátého třetího listopadu»; poi l’anno coi numeri normali, «dva tisíce třicet».',
  cs: 'Datum se říká ve 2. pádě: řadová číslovka + měsíc, „dvacátého třetího listopadu“, potom rok obyčejnými čísly, „dva tisíce třicet“.',
  uk: 'Дату кажуть у родовому відмінку: порядковий числівник + місяць, «dvacátého třetího listopadu»; потім рік звичайними числами, «dva tisíce třicet».',
  en: 'The date is said in the genitive: ordinal + month, «dvacátého třetího listopadu»; then the year with normal numbers, «dva tisíce třicet».'
};
/* Con "dvacet dva tisíc/tisíce" e "dvacet dva korun/koruny" si dicono due forme: meglio non chiederle. */
const clear = n => n === 1000000 || Math.floor(n / 1000) <= 20 || ![1, 2, 3, 4].includes(Math.floor(n / 1000) % 10);
const priceOk = n => n <= 20 || ![1, 2, 3, 4].includes(n % 10);
const digits = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/* Parole che si confondono: čtrnáct/čtyřicet. Scambiarle dà il nome di un altro numero. */
const CONFUSE = [['třináct', 'třicet'], ['čtrnáct', 'čtyřicet'], ['patnáct', 'padesát'], ['šestnáct', 'šedesát'],
  ['sedmnáct', 'sedmdesát'], ['osmnáct', 'osmdesát'], ['devatenáct', 'devadesát'], ['dvanáct', 'dvacet']];
function confusions(w) {
  const out = [];
  const re = x => new RegExp(`(^| )${x}(?= |$)`);
  for (const [a, b] of CONFUSE) {
    if (re(a).test(w)) out.push(w.replace(re(a), `$1${b}`));
    if (re(b).test(w)) out.push(w.replace(re(b), `$1${a}`));
  }
  return out;
}
/* Forme sbagliate di centinaia e migliaia: dva sta, tři set, pět sta, dva tisíc, pět tisíce. */
function malformed(w) {
  const out = [];
  const swap = (a, bs) => { if (w.includes(a)) for (const b of bs) out.push(w.replace(a, b)); };
  swap('dvě stě', ['dva sta', 'dvě sta', 'dva stě']);
  swap('tři sta', ['tři set', 'tři stě']);
  swap('čtyři sta', ['čtyři set', 'čtyři stě']);
  for (const u of ['pět', 'šest', 'sedm', 'osm', 'devět']) swap(`${u} set`, [`${u} sta`, `${u} stě`]);
  swap('dva miliony', ['dva milionů', 'dvě miliony']);
  swap('tři miliony', ['tři milionů']);
  swap('čtyři miliony', ['čtyři milionů']);
  for (const u of ['pět', 'šest', 'sedm', 'osm', 'devět']) swap(`${u} milionů`, [`${u} miliony`, `${u} milion`]);
  swap('dva tisíce', ['dva tisíc', 'dvě tisíce']);
  swap('tři tisíce', ['tři tisíc']);
  swap('čtyři tisíce', ['čtyři tisíc']);
  for (const m of w.matchAll(/(pět|šest|sedm|osm|devět|deset|dvacet|třicet|padesát|sto) tisíc(?!e)/g)) out.push(w.replace(m[0], `${m[1]} tisíce`));
  return out;
}
/* Il contrario di words(): serve per riconoscere i numeri nati dalle confusioni. */
const VALUES = new Map();
for (let i = 0; i <= 1000; i++) VALUES.set(words(i), i);
function numberOf(w) {
  if (VALUES.has(w)) return VALUES.get(w);
  const m = /^(.*?) ?tisíce?(?: (.*))?$/.exec(w);
  if (!m) return null;
  const th = m[1] ? VALUES.get(m[1]) : 1;
  const rest = m[2] ? VALUES.get(m[2]) : 0;
  return th === undefined || rest === undefined ? null : th * 1000 + rest;
}
/* Numeri vicini: cifre scambiate, una decina in più, quelli che si confondono a voce. */
function nearNumbers(n, max = n >= 1000000 ? 9999999 : 1000000) {
  const s = String(n);
  const out = [n + 1, n - 1, n + 10, n - 10, n + 100, n - 100, Number([...s].reverse().join(''))];
  if (s.length >= 2) out.push(Number(s.slice(0, -2) + s.slice(-1) + s.slice(-2, -1)));
  if (n >= 1000) out.push(n + 1000, n - 1000, Math.floor(n / 10), n * 10);
  if (n >= 1000000) out.push(n + 100000, n - 100000, n + 1000000, n - 1000000);
  for (const w of confusions(words(n))) {
    const v = numberOf(w);
    if (v !== null) out.push(v);
  }
  return out.filter(x => x >= 0 && x !== n && x <= max);
}

/* Uno, due e le cose: jeden pes, dvě kočky, pět aut. */
const ONE = { m: 'jeden', i: 'jeden', f: 'jedna', n: 'jedno' };
function count(k, noun) {
  const num = k === 1 ? ONE[noun.g] : k === 2 ? (noun.g === 'm' || noun.g === 'i' ? 'dva' : 'dvě') : words(k);
  return `${num} ${k === 1 ? noun.sg : k <= 4 ? noun.pl : noun.gpl}`;
}
function countWrong(k, noun) {
  const num = count(k, noun).split(' ').slice(0, -1).join(' ');
  const out = [noun.sg, noun.pl, noun.gpl].map(f => `${num} ${f}`);
  if (k === 1) for (const g of ['m', 'f', 'n']) out.push(`${ONE[g]} ${noun.sg}`);
  if (k === 2) out.push(`${num === 'dva' ? 'dvě' : 'dva'} ${noun.pl}`, `${num === 'dva' ? 'dvě' : 'dva'} ${noun.gpl}`);
  for (const j of [k - 1, k + 1]) if (j >= 1) out.push(count(j, noun));
  return out;
}
const crowns = k => (k === 1 ? 'jedna koruna' : k === 2 ? 'dvě koruny' : k <= 4 ? `${words(k)} koruny` : `${words(k)} korun`);
function crownsWrong(k) {
  const num = crowns(k).replace(/ korun[ay]?$/, '');
  const out = ['koruna', 'koruny', 'korun'].map(f => `${num} ${f}`);
  if (k === 2) out.push('dva koruny', 'dva korun');
  for (const w of [...confusions(num), ...malformed(num)]) out.push(`${w} korun`);
  for (const j of nearNumbers(k)) if (j > 0 && priceOk(j)) out.push(crowns(j));
  return out;
}

/* Quale regola spiegare per un numero (le regole stanno in RULES). */
function ruleFor(n) {
  if (n >= 1000) return 'thousands';
  if (n >= 100) return 'hundreds';
  if (n >= 11 && n <= 19) return 'teens';
  if (n >= 20 && n % 10 === 0) return 'teens';
  return 'plain';
}

/* Riempie le risposte: prima le trappole migliori, poi le altre, senza doppioni. */
function fill(right, lists, n) {
  const opts = [right];
  for (const list of lists) for (const x of shuffle([...new Set(list)])) {
    if (opts.length >= n) break;
    if (x && x !== right && !opts.includes(x)) opts.push(x);
  }
  return opts.length === n ? shuffle(opts) : null;
}

/* Le risposte del vecchio "Come si dice questo numero?": la giusta e i suoi errori tipici. */
function sayOptions(v, n) {
  const answer = words(v);
  const near = nearNumbers(v).filter(clear).map(words);
  return fill(answer, [confusions(answer).slice(0, 1), malformed(answer).slice(0, 1), [...confusions(answer), ...malformed(answer), ...near]], n);
}
