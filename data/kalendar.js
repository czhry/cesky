'use strict';

/* Testi del gioco Kalendář. Le date sono generate dal codice in kalendar.html. */
const TR = {
 "cs": {
  "← Menu": "← Menu",
  "Kalendář": "Kalendář",
  "Giorni, mesi e date in ceco: «v pondělí», «v červenci», «dvacátého třetího listopadu».": "Dny, měsíce a data: „v pondělí“, „v červenci“, „dvacátého třetího listopadu“.",
  "Livello": "Úroveň",
  "Facile: giorni e mesi": "Lehká: dny a měsíce",
  "Medio: le date": "Střední: data",
  "Difficile: tutte le date e le feste": "Těžká: všechna data a svátky",
  "Gioca": "Hrát",
  "Domanda {a} di {b}": "Otázka {a} z {b}",
  "Punti": "Body",
  "Quando? Scegli la forma giusta.": "Kdy? Vyber správný tvar.",
  "In quale mese?": "Ve kterém měsíci?",
  "Quale mese viene dopo?": "Který měsíc je potom?",
  "Quale mese viene prima?": "Který měsíc je předtím?",
  "Che giorno è oggi? (la data)": "Kolikátého je dnes?",
  "Quando è questa festa?": "Kdy je tento svátek?",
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
  "Kalendář": "Календар",
  "Giorni, mesi e date in ceco: «v pondělí», «v červenci», «dvacátého třetího listopadu».": "Дні, місяці й дати чеською: «v pondělí», «v červenci», «dvacátého třetího listopadu».",
  "Livello": "Рівень",
  "Facile: giorni e mesi": "Легкий: дні й місяці",
  "Medio: le date": "Середній: дати",
  "Difficile: tutte le date e le feste": "Складний: усі дати й свята",
  "Gioca": "Грати",
  "Domanda {a} di {b}": "Питання {a} з {b}",
  "Punti": "Бали",
  "Quando? Scegli la forma giusta.": "Коли? Вибери правильну форму.",
  "In quale mese?": "У якому місяці?",
  "Quale mese viene dopo?": "Який місяць іде після?",
  "Quale mese viene prima?": "Який місяць іде перед?",
  "Che giorno è oggi? (la data)": "Яке сьогодні число?",
  "Quando è questa festa?": "Коли це свято?",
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

const RULES = {
 day: {
  it: 'Con i giorni si usa v + accusativo: v pondělí, v úterý, ve středu, ve čtvrtek, v pátek, v sobotu, v neděli.',
  cs: 'U dnů v týdnu: v + 4. pád: v pondělí, v úterý, ve středu, ve čtvrtek, v pátek, v sobotu, v neděli.',
  uk: 'З днями тижня: v + знахідний відмінок: v pondělí, v úterý, ve středu, ve čtvrtek, v pátek, v sobotu, v neděli.', en: 'With days you use v + accusative: v pondělí, v úterý, ve středu, ve čtvrtek, v pátek, v sobotu, v neděli.'
 },
 month: {
  it: 'Con i mesi si usa v + locativo: v lednu, v únoru, v březnu, v dubnu, v květnu, v červnu, v červenci, v srpnu, v září, v říjnu, v listopadu, v prosinci.',
  cs: 'U měsíců: v + 6. pád: v lednu, v únoru, v březnu, v dubnu, v květnu, v červnu, v červenci, v srpnu, v září, v říjnu, v listopadu, v prosinci.',
  uk: 'З місяцями: v + місцевий відмінок: v lednu, v únoru, v březnu, v dubnu, v květnu, v červnu, v červenci, v srpnu, v září, v říjnu, v listopadu, v prosinci.', en: 'With months you use v + locative: v lednu, v únoru, v březnu, v dubnu, v květnu, v červnu, v červenci, v srpnu, v září, v říjnu, v listopadu, v prosinci.'
 },
 order: {
  it: 'I mesi: leden, únor, březen, duben, květen, červen, červenec, srpen, září, říjen, listopad, prosinec. Attenzione: červen è giugno, červenec è luglio.',
  cs: 'Měsíce: leden, únor, březen, duben, květen, červen, červenec, srpen, září, říjen, listopad, prosinec. Pozor: červen a červenec.',
  uk: 'Місяці: leden, únor, březen, duben, květen, červen, červenec, srpen, září, říjen, listopad, prosinec. Увага: červen — червень, červenec — липень.', en: 'The months: leden, únor, březen, duben, květen, červen, červenec, srpen, září, říjen, listopad, prosinec. Careful: červen is June, červenec is July.'
 },
 date: {
  it: 'La data si dice al genitivo: numero ordinale + mese, «prvního května» (il primo maggio), «dvacátého třetího listopadu».',
  cs: 'Datum se říká ve 2. pádě: řadová číslovka + měsíc, „prvního května“, „dvacátého třetího listopadu“.',
  uk: 'Дату кажуть у родовому відмінку: порядковий числівник + місяць, «prvního května» (першого травня), «dvacátého třetího listopadu».', en: 'The date is said in the genitive: ordinal number + month, «prvního května» (the first of May), «dvacátého třetího listopadu».'
 }
};

/* Feste con data fissa: [data, nome ceco, italiano, ucraino]. */
const HOLIDAYS = [
  [[1, 1], 'Nový rok', 'Capodanno', 'Новий рік'],
  [[24, 12], 'Štědrý den', 'Vigilia di Natale', 'Святвечір'],
  [[25, 12], 'Boží hod vánoční', 'Natale', 'Різдво'],
  [[26, 12], 'svátek svatého Štěpána', 'Santo Stefano', 'День святого Стефана'],
  [[31, 12], 'Silvestr', 'San Silvestro', 'Сильвестр (31 грудня)'],
  [[1, 5], 'Svátek práce', 'Festa del lavoro', 'День праці'],
  [[8, 5], 'Den vítězství', 'Giorno della vittoria', 'День перемоги'],
  [[5, 7], 'svátek Cyrila a Metoděje', 'santi Cirillo e Metodio', 'День Кирила і Мефодія'],
  [[6, 7], 'Den upálení mistra Jana Husa', 'giorno di Jan Hus', 'День спалення Яна Гуса'],
  [[28, 9], 'Den české státnosti', 'Festa dello Stato ceco (san Venceslao)', 'День чеської державності'],
  [[28, 10], 'Den vzniku Československa', 'nascita della Cecoslovacchia', 'День утворення Чехословаччини'],
  [[17, 11], 'Den boje za svobodu a demokracii', 'giorno della lotta per la libertà', 'День боротьби за свободу і демократію'],
  [[5, 12], 'Mikuláš (večer)', 'sera di san Nicola', 'вечір святого Миколая'],
  [[14, 2], 'svatý Valentýn', 'San Valentino', 'День святого Валентина']
];

/* English */
TR.en = {
  "← Menu": "← Menu",
  "Kalendář": "Kalendář",
  "Giorni, mesi e date in ceco: «v pondělí», «v červenci», «dvacátého třetího listopadu».": "Days, months and dates in Czech: «v pondělí», «v červenci», «dvacátého třetího listopadu».",
  "Livello": "Level",
  "Facile: giorni e mesi": "Easy: days and months",
  "Medio: le date": "Medium: dates",
  "Difficile: tutte le date e le feste": "Hard: all dates and holidays",
  "Gioca": "Play",
  "Domanda {a} di {b}": "Question {a} of {b}",
  "Punti": "Points",
  "Quando? Scegli la forma giusta.": "When? Choose the right form.",
  "In quale mese?": "In which month?",
  "Quale mese viene dopo?": "Which month comes next?",
  "Quale mese viene prima?": "Which month comes before?",
  "Che giorno è oggi? (la data)": "What is today's date?",
  "Quando è questa festa?": "When is this holiday?",
  "Giusto!": "Correct!",
  "No: la risposta giusta è": "No: the correct answer is",
  "Avanti": "Next",
  "Risultato": "Result",
  "{a} risposte giuste su {b}.": "{a} correct answers out of {b}.",
  "Record di questo livello: {n} su {b}.": "Best for this level: {n} out of {b}.",
  "Ancora": "Again",
  "Cambia livello": "Change level",
  "Finora: {g} partite, record {n} su {b}.": "So far: {g} games, best {n} out of {b}.",
  "Capodanno": "New Year's Day",
  "Vigilia di Natale": "Christmas Eve",
  "Natale": "Christmas Day",
  "Santo Stefano": "St Stephen's Day",
  "San Silvestro": "New Year's Eve",
  "Festa del lavoro": "Labour Day",
  "Giorno della vittoria": "Victory Day",
  "santi Cirillo e Metodio": "Saints Cyril and Methodius",
  "giorno di Jan Hus": "Jan Hus Day",
  "Festa dello Stato ceco (san Venceslao)": "Czech Statehood Day (St Wenceslas)",
  "nascita della Cecoslovacchia": "Founding of Czechoslovakia",
  "giorno della lotta per la libertà": "Struggle for Freedom Day",
  "sera di san Nicola": "St Nicholas' Eve",
  "San Valentino": "Valentine's Day"
};
