'use strict';

/* Testi del gioco. Le frasi sull'ora sono generate dal codice in hodiny.html. */
const TR = {
 "cs": {
  "← Menu": "← Menu",
  "Kolik je hodin?": "Kolik je hodin?",
  "Leggi l'orologio e scegli come si dice l'ora in ceco. Attenzione: «půl třetí» vuol dire le 2:30, non le 3:30.": "Podívej se na hodiny a vyber, jak se čas řekne česky. Pozor: „půl třetí“ je 2:30, ne 3:30.",
  "Livello": "Úroveň",
  "Facile: ore, quarti e mezze": "Lehká: celé hodiny, čtvrtě a půl",
  "Medio: minuti e «a che ora?»": "Střední: minuty a „v kolik?“",
  "Difficile: tutto, orari ufficiali e orologi da scegliere": "Těžká: všechno, úřední čas a výběr hodin",
  "Gioca": "Hrát",
  "Domanda {a} di {b}": "Otázka {a} z {b}",
  "Punti": "Body",
  "Che ora è?": "Kolik je hodin?",
  "A che ora? (per esempio: a che ora comincia il film?)": "V kolik hodin? (třeba: v kolik začíná film?)",
  "Che ora è? Orario ufficiale, come alla stazione.": "Kolik je hodin? Úřední čas, jako na nádraží.",
  "Quale orologio segna quest'ora?": "Které hodiny ukazují tento čas?",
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
  "Kolik je hodin?": "Котра година?",
  "Leggi l'orologio e scegli come si dice l'ora in ceco. Attenzione: «půl třetí» vuol dire le 2:30, non le 3:30.": "Подивися на годинник і вибери, як сказати час чеською. Увага: «půl třetí» означає 2:30, а не 3:30.",
  "Livello": "Рівень",
  "Facile: ore, quarti e mezze": "Легкий: цілі години, чверті й половини",
  "Medio: minuti e «a che ora?»": "Середній: хвилини й «о котрій?»",
  "Difficile: tutto, orari ufficiali e orologi da scegliere": "Складний: усе, офіційний час і вибір годинника",
  "Gioca": "Грати",
  "Domanda {a} di {b}": "Питання {a} з {b}",
  "Punti": "Бали",
  "Che ora è?": "Котра година?",
  "A che ora? (per esempio: a che ora comincia il film?)": "О котрій? (наприклад: о котрій починається фільм?)",
  "Che ora è? Orario ufficiale, come alla stazione.": "Котра година? Офіційний час, як на вокзалі.",
  "Quale orologio segna quest'ora?": "Який годинник показує цей час?",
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

/* Le regole spiegate dopo ogni risposta, nelle tre lingue. */
const RULES = {
 "r_full1": {
  "it": "L'1:00 è «je jedna hodina»: con uno, singolare.",
  "cs": "1:00 je jedna hodina: s jedničkou jednotné číslo.",
  "uk": "1:00 — je jedna hodina: з одиницею однина.","en":"1:00 is «je jedna hodina»: with one, singular."
 },
 "r_full24": {
  "it": "Con 2, 3 e 4: «jsou dvě (tři, čtyři) hodiny».",
  "cs": "S čísly 2, 3 a 4: jsou dvě (tři, čtyři) hodiny.",
  "uk": "З 2, 3 і 4: jsou dvě (tři, čtyři) hodiny.","en":"With 2, 3 and 4: «jsou dvě (tři, čtyři) hodiny»."
 },
 "r_full5": {
  "it": "Da cinque in su: «je pět (šest, …) hodin», genitivo plurale.",
  "cs": "Od pěti výš: je pět (šest, …) hodin, s 2. pádem množného čísla.",
  "uk": "Від п’яти: je pět (šest, …) hodin — родовий відмінок множини.","en":"From five upwards: «je pět (šest, …) hodin», genitive plural."
 },
 "r_quarter": {
  "it": "Čtvrt na + l'ora che arriva: le 2:15 sono «čtvrt na tři», un quarto verso le tre.",
  "cs": "Čtvrt na + hodina, která přijde: 2:15 je čtvrt na tři.",
  "uk": "Čtvrt na + година, що настане: 2:15 — čtvrt na tři.","en":"Čtvrt na + the coming hour: 2:15 is «čtvrt na tři», a quarter towards three."
 },
 "r_half": {
  "it": "Půl + l'ora che arriva, al femminile: le 2:30 sono «půl třetí», metà della terza; le 12:30 «půl jedné».",
  "cs": "Půl + hodina, která přijde, v ženském rodě: 2:30 je půl třetí, 12:30 je půl jedné.",
  "uk": "Půl + година, що настане, у жіночому роді: 2:30 — půl třetí, 12:30 — půl jedné.","en":"Půl + the coming hour, in the feminine: 2:30 is «půl třetí», half of the third; 12:30 is «půl jedné»."
 },
 "r_3q": {
  "it": "Tři čtvrtě na + l'ora che arriva: le 2:45 sono «tři čtvrtě na tři».",
  "cs": "Tři čtvrtě na + hodina, která přijde: 2:45 je tři čtvrtě na tři.",
  "uk": "Tři čtvrtě na + година, що настане: 2:45 — tři čtvrtě na tři.","en":"Tři čtvrtě na + the coming hour: 2:45 is «tři čtvrtě na tři»."
 },
 "r_po": {
  "it": "Minuti po + l'ora già passata, al femminile: le 3:10 sono «deset minut po třetí».",
  "cs": "Minuty po + hodina, která už byla: 3:10 je deset minut po třetí.",
  "uk": "Хвилини po + година, що вже минула: 3:10 — deset minut po třetí.","en":"Minutes po + the hour that has passed, in the feminine: 3:10 is «deset minut po třetí»."
 },
 "r_za": {
  "it": "Za tanti minuti + l'ora che arriva: le 2:55 sono «za pět minut tři», fra cinque minuti le tre.",
  "cs": "Za tolik minut + hodina, která přijde: 2:55 je za pět minut tři.",
  "uk": "Za стільки хвилин + година, що настане: 2:55 — za pět minut tři.","en":"Za so many minutes + the coming hour: 2:55 is «za pět minut tři», in five minutes it's three."
 },
 "r_za_pul": {
  "it": "Za pět minut půl…: le 2:25 sono «za pět minut půl třetí».",
  "cs": "Za pět minut půl…: 2:25 je za pět minut půl třetí.",
  "uk": "Za pět minut půl…: 2:25 — za pět minut půl třetí.","en":"Za pět minut půl…: 2:25 is «za pět minut půl třetí»."
 },
 "r_po_pul": {
  "it": "Pět minut po půl…: le 2:35 sono «pět minut po půl třetí».",
  "cs": "Pět minut po půl…: 2:35 je pět minut po půl třetí.",
  "uk": "Pět minut po půl…: 2:35 — pět minut po půl třetí.","en":"Pět minut po půl…: 2:35 is «pět minut po půl třetí»."
 },
 "r_v": {
  "it": "Alla domanda «v kolik?» (a che ora?): ve davanti a dvě, tři, čtyři, dvanáct e čtvrt (ve tři, ve čtvrt na pět), altrimenti v (v pět, v půl šesté, v jednu).",
  "cs": "Na otázku „v kolik?“: ve před dvě, tři, čtyři, dvanáct a čtvrt (ve tři, ve čtvrt na pět), jinak v (v pět, v půl šesté, v jednu).",
  "uk": "На питання «v kolik?»: ve перед dvě, tři, čtyři, dvanáct і čtvrt (ve tři, ve čtvrt na pět), інакше v (v pět, v půl šesté, v jednu).","en":"To the question «v kolik?» (at what time?): ve before dvě, tři, čtyři, dvanáct and čtvrt (ve tři, ve čtvrt na pět), otherwise v (v pět, v půl šesté, v jednu)."
 },
 "r_24": {
  "it": "Orario ufficiale: ore e minuti come numeri, le 14:30 sono «čtrnáct třicet», le 9:05 «devět nula pět».",
  "cs": "Úřední čas: hodina a minuty jako čísla, 14:30 je čtrnáct třicet, 9:05 je devět nula pět.",
  "uk": "Офіційний час: години й хвилини числами, 14:30 — čtrnáct třicet, 9:05 — devět nula pět.","en":"Official time: hours and minutes as numbers, 14:30 is «čtrnáct třicet», 9:05 is «devět nula pět»."
 }
};

/* English */
TR.en = {
  "← Menu": "← Menu",
  "Kolik je hodin?": "Kolik je hodin?",
  "Leggi l'orologio e scegli come si dice l'ora in ceco. Attenzione: «půl třetí» vuol dire le 2:30, non le 3:30.": "Read the clock and choose how to say the time in Czech. Careful: «půl třetí» means 2:30, not 3:30.",
  "Livello": "Level",
  "Facile: ore, quarti e mezze": "Easy: hours, quarters and halves",
  "Medio: minuti e «a che ora?»": "Medium: minutes and «at what time?»",
  "Difficile: tutto, orari ufficiali e orologi da scegliere": "Hard: everything, official times and clocks to choose",
  "Gioca": "Play",
  "Domanda {a} di {b}": "Question {a} of {b}",
  "Punti": "Points",
  "Che ora è?": "What time is it?",
  "A che ora? (per esempio: a che ora comincia il film?)": "At what time? (for example: what time does the film start?)",
  "Che ora è? Orario ufficiale, come alla stazione.": "What time is it? Official time, like at the station.",
  "Quale orologio segna quest'ora?": "Which clock shows this time?",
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
