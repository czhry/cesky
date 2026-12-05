'use strict';

/* Testi del gioco Kalendář: una giornata col calendario. Le date e le frasi sono generate dal codice in kalendar.html. */
const VOICE_TR = {
 cs: {
  "Questo browser non sa leggere ad alta voce: prova con Chrome, Edge o Safari.": "Tento prohlížeč neumí číst nahlas: zkus Chrome, Edge nebo Safari.",
  "Voce ceca: {v}": "Český hlas: {v}",
  "Non trovo una voce ceca su questo dispositivo. Il gioco prova lo stesso, ma la pronuncia potrebbe essere sbagliata. Su Windows: Impostazioni → Ora e lingua → Voce → Aggiungi voci → Čeština. Su Android: Impostazioni → Sintesi vocale → Google → installa il ceco.": "Na tomto zařízení nenacházím český hlas. Hra to zkusí i tak, ale výslovnost může být špatná. Ve Windows: Nastavení → Čas a jazyk → Řeč → Přidat hlasy → Čeština. V Androidu: Nastavení → Převod textu na řeč → Google → nainstalovat češtinu."
 },
 uk: {
  "Questo browser non sa leggere ad alta voce: prova con Chrome, Edge o Safari.": "Цей браузер не вміє читати вголос: спробуй Chrome, Edge або Safari.",
  "Voce ceca: {v}": "Чеський голос: {v}",
  "Non trovo una voce ceca su questo dispositivo. Il gioco prova lo stesso, ma la pronuncia potrebbe essere sbagliata. Su Windows: Impostazioni → Ora e lingua → Voce → Aggiungi voci → Čeština. Su Android: Impostazioni → Sintesi vocale → Google → installa il ceco.": "Не знаходжу чеського голосу на цьому пристрої. Гра все одно спробує, але вимова може бути неправильна. У Windows: Параметри → Час і мова → Мовлення → Додати голоси → Čeština. В Android: Налаштування → Синтез мовлення → Google → встановити чеську."
 },
 en: {
  "Questo browser non sa leggere ad alta voce: prova con Chrome, Edge o Safari.": "This browser can't read aloud: try Chrome, Edge or Safari.",
  "Voce ceca: {v}": "Czech voice: {v}",
  "Non trovo una voce ceca su questo dispositivo. Il gioco prova lo stesso, ma la pronuncia potrebbe essere sbagliata. Su Windows: Impostazioni → Ora e lingua → Voce → Aggiungi voci → Čeština. Su Android: Impostazioni → Sintesi vocale → Google → installa il ceco.": "I can't find a Czech voice on this device. The game will try anyway, but the pronunciation may be wrong. On Windows: Settings → Time & language → Speech → Add voices → Čeština. On Android: Settings → Text-to-speech → Google → install Czech."
 }
};

const TR = {
 "cs": {
  "← Menu": "← Menu",
  "Kalendář": "Kalendář",
  "Una giornata col calendario": "Den s kalendářem",
  "Suona la sveglia: guarda la data sul calendario. Oggi si lavora o è festa?": "Zvoní budík: podívej se na datum v kalendáři. Jde se dnes do práce, nebo je svátek?",
  "Poi la giornata va avanti: colazione, lavoro, pranzo e sera. Tutti ti chiedono giorni, date e ore.": "Pak den pokračuje: snídaně, práce, oběd a večer. Všichni se tě ptají na dny, data a hodiny.",
  "Scegli la risposta giusta in ceco. Hai 3 errori a disposizione.": "Vyber správnou odpověď. Můžeš udělat 3 chyby.",
  "Livello": "Úroveň",
  "Facile: giorni e mesi": "Lehká: dny a měsíce",
  "Medio: le date": "Střední: data",
  "Difficile: tutte le date e le feste": "Těžká: všechna data a svátky",
  "Gioca": "Hrát",
  "Ripeti": "Zopakovat",
  "Più lentamente": "Pomaleji",
  "Tappa {n} di {t}": "Krok {n} z {t}",
  "Errori rimasti: {n}": "Zbývající chyby: {n}",
  "Avanti": "Dál",
  "Buona notte!": "Dobrou noc!",
  "Fine della partita": "Konec hry",
  "{a} risposte giuste su {b}.": "Správně {a} z {b}.",
  "Record di questo livello: {n}.": "Rekord v této úrovni: {n}.",
  "Ancora": "Znovu",
  "Cambia livello": "Změnit úroveň",
  "Finora: {g} partite, record {n}.": "Zatím: {g} her, rekord {n}.",
  "Guarda il calendario: oggi è un giorno di lavoro, un giorno festivo o il fine settimana?": "Podívej se do kalendáře: je dnes pracovní den, svátek, nebo víkend?",
  "Guarda il calendario e rispondi.": "Podívej se do kalendáře a odpověz.",
  "Guarda l'orologio e di' che ore sono.": "Podívej se na hodiny a řekni, kolik je hodin.",
  "Guarda l'agenda: quanti giorni lavori alla settimana?": "Podívej se do diáře: kolik dní v týdnu pracuješ?",
  "Guarda l'agenda: in che giorno andate al cinema?": "Podívej se do diáře: kdy půjdete do kina?",
  "Guarda l'agenda: in che giorno è la riunione?": "Podívej se do diáře: kdy je porada?",
  "Guarda il calendario: quando è il tuo compleanno?": "Podívej se do kalendáře: kdy máš narozeniny?",
  "Guarda i mesi: quando sono le vacanze?": "Podívej se na měsíce: kdy je dovolená?",
  "Il bambino chiede quando è una festa.": "Dítě se ptá, kdy je svátek.",
  "Guarda il calendario di domani: metti la sveglia?": "Podívej se do kalendáře na zítřek: nastavíš budík?",
  "Il {d} è {g}: fine settimana, non si lavora.": "{d} je {g}: víkend, nepracuje se.",
  "Il {d} è {g}: fine settimana (ed è anche {h}).": "{d} je {g}: víkend (a navíc {h}).",
  "Il {d} è {h}: giorno festivo, non si lavora.": "{d} je {h}: svátek, nepracuje se.",
  "Il {d} è {h}, ma non è un giorno festivo: si lavora.": "{d} je {h}, ale to není den volna: pracuje se.",
  "Il {d} è {g}: un normale giorno di lavoro.": "{d} je {g}: obyčejný pracovní den."
 },
 "uk": {
  "← Menu": "← Меню",
  "Kalendář": "Календар",
  "Una giornata col calendario": "День із календарем",
  "Suona la sveglia: guarda la data sul calendario. Oggi si lavora o è festa?": "Дзвонить будильник: подивися на дату в календарі. Сьогодні робочий день чи свято?",
  "Poi la giornata va avanti: colazione, lavoro, pranzo e sera. Tutti ti chiedono giorni, date e ore.": "Потім день триває: сніданок, робота, обід і вечір. Усі питають тебе про дні, дати й години.",
  "Scegli la risposta giusta in ceco. Hai 3 errori a disposizione.": "Вибери правильну відповідь чеською. Можна помилитися 3 рази.",
  "Livello": "Рівень",
  "Facile: giorni e mesi": "Легкий: дні й місяці",
  "Medio: le date": "Середній: дати",
  "Difficile: tutte le date e le feste": "Складний: усі дати й свята",
  "Gioca": "Грати",
  "Ripeti": "Повторити",
  "Più lentamente": "Повільніше",
  "Tappa {n} di {t}": "Крок {n} з {t}",
  "Errori rimasti: {n}": "Залишилось помилок: {n}",
  "Avanti": "Далі",
  "Buona notte!": "На добраніч!",
  "Fine della partita": "Кінець гри",
  "{a} risposte giuste su {b}.": "Правильних відповідей: {a} з {b}.",
  "Record di questo livello: {n}.": "Рекорд цього рівня: {n}.",
  "Ancora": "Ще раз",
  "Cambia livello": "Змінити рівень",
  "Finora: {g} partite, record {n}.": "Досі: {g} ігор, рекорд {n}.",
  "Guarda il calendario: oggi è un giorno di lavoro, un giorno festivo o il fine settimana?": "Подивися в календар: сьогодні робочий день, свято чи вихідні?",
  "Guarda il calendario e rispondi.": "Подивися в календар і відповідай.",
  "Guarda l'orologio e di' che ore sono.": "Подивися на годинник і скажи, котра година.",
  "Guarda l'agenda: quanti giorni lavori alla settimana?": "Подивися в щоденник: скільки днів на тиждень ти працюєш?",
  "Guarda l'agenda: in che giorno andate al cinema?": "Подивися в щоденник: у який день ви йдете в кіно?",
  "Guarda l'agenda: in che giorno è la riunione?": "Подивися в щоденник: у який день нарада?",
  "Guarda il calendario: quando è il tuo compleanno?": "Подивися в календар: коли твій день народження?",
  "Guarda i mesi: quando sono le vacanze?": "Подивися на місяці: коли відпустка?",
  "Il bambino chiede quando è una festa.": "Дитина питає, коли свято.",
  "Guarda il calendario di domani: metti la sveglia?": "Подивися в календар на завтра: ставиш будильник?",
  "Il {d} è {g}: fine settimana, non si lavora.": "{d} — {g}: вихідні, ніхто не працює.",
  "Il {d} è {g}: fine settimana (ed è anche {h}).": "{d} — {g}: вихідні (і ще {h}).",
  "Il {d} è {h}: giorno festivo, non si lavora.": "{d} — {h}: святковий день, ніхто не працює.",
  "Il {d} è {h}, ma non è un giorno festivo: si lavora.": "{d} — {h}, але це не вихідний: працюють.",
  "Il {d} è {g}: un normale giorno di lavoro.": "{d} — {g}: звичайний робочий день."
 }
};

const RULES = {
 wake: {
  it: 'In Cechia non si lavora nei giorni festivi: 1 gennaio, Venerdì santo, Lunedì di Pasqua, 1 e 8 maggio, 5 e 6 luglio, 28 settembre, 28 ottobre, 17 novembre, 24, 25 e 26 dicembre.',
  cs: 'V Česku se o svátcích nepracuje: 1. ledna, Velký pátek, Velikonoční pondělí, 1. a 8. května, 5. a 6. července, 28. září, 28. října, 17. listopadu, 24., 25. a 26. prosince.',
  uk: 'У Чехії у свята не працюють: 1 січня, Страсна п’ятниця, Великодній понеділок, 1 і 8 травня, 5 і 6 липня, 28 вересня, 28 жовтня, 17 листопада, 24, 25 і 26 грудня.',
  en: 'In Czechia nobody works on public holidays: 1 January, Good Friday, Easter Monday, 1 and 8 May, 5 and 6 July, 28 September, 28 October, 17 November, 24, 25 and 26 December.'
 },
 today: {
  it: 'Dnes je + il giorno al nominativo: dnes je pondělí, dnes je středa, dnes je neděle. Con v/ve si risponde a «kdy?»: ve středu.',
  cs: 'Dnes je + 1. pád: dnes je pondělí, dnes je středa, dnes je neděle. Na otázku „kdy?“ se odpovídá: ve středu.',
  uk: 'Dnes je + називний відмінок: dnes je pondělí, dnes je středa, dnes je neděle. З v/ve відповідають на «коли?»: ve středu.',
  en: 'Dnes je + the day in the nominative: dnes je pondělí, dnes je středa, dnes je neděle. With v/ve you answer «when?»: ve středu.'
 },
 time: {
  it: "L'ora: je jedna hodina; jsou dvě, tři, čtyři hodiny; je pět hodin (da 5 in su). Mezz'ora: půl + l'ora che viene, «půl třetí» = 2:30. Quarti: «čtvrt na tři» = 2:15, «tři čtvrtě na tři» = 2:45. Minuti: «pět minut po třetí» = 3:05, «za pět minut tři» = 2:55.",
  cs: 'Je jedna hodina; jsou dvě, tři, čtyři hodiny; je pět hodin (od pěti výš). Půl + další hodina: „půl třetí“ = 2:30. „Čtvrt na tři“ = 2:15, „tři čtvrtě na tři“ = 2:45. „Pět minut po třetí“ = 3:05, „za pět minut tři“ = 2:55.',
  uk: 'Година: je jedna hodina; jsou dvě, tři, čtyři hodiny; je pět hodin (від 5). Пів години: půl + наступна година, «půl třetí» = 2:30. «Čtvrt na tři» = 2:15, «tři čtvrtě na tři» = 2:45. «Pět minut po třetí» = 3:05, «za pět minut tři» = 2:55.',
  en: 'Time: je jedna hodina; jsou dvě, tři, čtyři hodiny; je pět hodin (5 and up). Half past: půl + the next hour, «půl třetí» = 2:30. «Čtvrt na tři» = 2:15, «tři čtvrtě na tři» = 2:45. «Pět minut po třetí» = 3:05, «za pět minut tři» = 2:55.'
 },
 week: {
  it: 'Dopo 1 si dice den, dopo 2, 3, 4 dny, da 5 in su dní: jeden den, dva dny, pět dní. Den è maschile: dva dny, non dvě dny.',
  cs: 'Jeden den, dva (tři, čtyři) dny, pět (šest, sedm) dní. Den je mužského rodu: dva dny, ne dvě dny.',
  uk: 'Після 1 — den, після 2, 3, 4 — dny, від 5 — dní: jeden den, dva dny, pět dní. Den — чоловічого роду: dva dny, а не dvě dny.',
  en: 'After 1 you say den, after 2, 3, 4 dny, from 5 up dní: jeden den, dva dny, pět dní. Den is masculine: dva dny, not dvě dny.'
 },
 day: {
  it: 'Con i giorni si usa v + accusativo: v pondělí, v úterý, ve středu, ve čtvrtek, v pátek, v sobotu, v neděli.',
  cs: 'U dnů v týdnu: v + 4. pád: v pondělí, v úterý, ve středu, ve čtvrtek, v pátek, v sobotu, v neděli.',
  uk: 'З днями тижня: v + знахідний відмінок: v pondělí, v úterý, ve středu, ve čtvrtek, v pátek, v sobotu, v neděli.',
  en: 'With days you use v + accusative: v pondělí, v úterý, ve středu, ve čtvrtek, v pátek, v sobotu, v neděli.'
 },
 month: {
  it: 'Con i mesi si usa v + locativo: v lednu, v únoru, v březnu, v dubnu, v květnu, v červnu, v červenci, v srpnu, v září, v říjnu, v listopadu, v prosinci.',
  cs: 'U měsíců: v + 6. pád: v lednu, v únoru, v březnu, v dubnu, v květnu, v červnu, v červenci, v srpnu, v září, v říjnu, v listopadu, v prosinci.',
  uk: 'З місяцями: v + місцевий відмінок: v lednu, v únoru, v březnu, v dubnu, v květnu, v červnu, v červenci, v srpnu, v září, v říjnu, v listopadu, v prosinci.',
  en: 'With months you use v + locative: v lednu, v únoru, v březnu, v dubnu, v květnu, v červnu, v červenci, v srpnu, v září, v říjnu, v listopadu, v prosinci.'
 },
 order: {
  it: 'I mesi in ordine: leden, únor, březen, duben, květen, červen, červenec, srpen, září, říjen, listopad, prosinec. «Kdy?» → v + locativo: v dubnu. Attenzione: červen è giugno, červenec è luglio.',
  cs: 'Měsíce po řadě: leden, únor, březen, duben, květen, červen, červenec, srpen, září, říjen, listopad, prosinec. „Kdy?“ → v + 6. pád: v dubnu. Pozor: červen a červenec.',
  uk: 'Місяці по порядку: leden, únor, březen, duben, květen, červen, červenec, srpen, září, říjen, listopad, prosinec. «Коли?» → v + місцевий відмінок: v dubnu. Увага: červen — червень, červenec — липень.',
  en: 'The months in order: leden, únor, březen, duben, květen, červen, červenec, srpen, září, říjen, listopad, prosinec. «When?» → v + locative: v dubnu. Careful: červen is June, červenec is July.'
 },
 date: {
  it: 'La data si dice al genitivo: numero ordinale + mese, «prvního května» (il primo maggio), «dvacátého třetího listopadu».',
  cs: 'Datum se říká ve 2. pádě: řadová číslovka + měsíc, „prvního května“, „dvacátého třetího listopadu“.',
  uk: 'Дату кажуть у родовому відмінку: порядковий числівник + місяць, «prvního května» (першого травня), «dvacátého třetího listopadu».',
  en: 'The date is said in the genitive: ordinal number + month, «prvního května» (the first of May), «dvacátého třetího listopadu».'
 }
};

/* Feste e giorni speciali. off: giorno festivo, non si lavora. Gli altri sono esche: hanno un nome, ma si lavora.
   e: giorni dopo Pasqua (Velký pátek -2, Velikonoční pondělí +1). */
const HOLIDAYS = [
  { d: 1, m: 1, cs: 'Nový rok', it: 'Capodanno', uk: 'Новий рік', off: true },
  { d: 1, m: 5, cs: 'Svátek práce', it: 'Festa del lavoro', uk: 'День праці', off: true },
  { d: 8, m: 5, cs: 'Den vítězství', it: 'Giorno della vittoria', uk: 'День перемоги', off: true },
  { d: 5, m: 7, cs: 'svátek Cyrila a Metoděje', it: 'santi Cirillo e Metodio', uk: 'День Кирила і Мефодія', off: true },
  { d: 6, m: 7, cs: 'Den upálení mistra Jana Husa', it: 'giorno di Jan Hus', uk: 'День спалення Яна Гуса', off: true },
  { d: 28, m: 9, cs: 'Den české státnosti', it: 'Festa dello Stato ceco (san Venceslao)', uk: 'День чеської державності', off: true },
  { d: 28, m: 10, cs: 'Den vzniku Československa', it: 'nascita della Cecoslovacchia', uk: 'День утворення Чехословаччини', off: true },
  { d: 17, m: 11, cs: 'Den boje za svobodu a demokracii', it: 'giorno della lotta per la libertà', uk: 'День боротьби за свободу і демократію', off: true },
  { d: 24, m: 12, cs: 'Štědrý den', it: 'Vigilia di Natale', uk: 'Святвечір', off: true },
  { d: 25, m: 12, cs: 'Boží hod vánoční', it: 'Natale', uk: 'Різдво', off: true },
  { d: 26, m: 12, cs: 'svátek svatého Štěpána', it: 'Santo Stefano', uk: 'День святого Стефана', off: true },
  { d: 14, m: 2, cs: 'svatý Valentýn', it: 'San Valentino', uk: 'День святого Валентина', off: false },
  { d: 8, m: 3, cs: 'Mezinárodní den žen', it: 'Festa della donna', uk: 'Міжнародний жіночий день', off: false },
  { d: 30, m: 4, cs: 'pálení čarodějnic', it: 'il falò delle streghe', uk: 'спалювання відьом', off: false },
  { d: 2, m: 11, cs: 'Dušičky', it: 'giorno dei morti', uk: 'День усіх померлих', off: false },
  { d: 5, m: 12, cs: 'Mikuláš', it: 'san Nicola', uk: 'святий Миколай', off: false },
  { d: 31, m: 12, cs: 'Silvestr', it: 'San Silvestro', uk: 'Сильвестр (31 грудня)', off: false }
];
const EASTER_DAYS = [
  { e: -2, cs: 'Velký pátek', it: 'Venerdì santo', uk: 'Страсна п’ятниця', off: true },
  { e: 1, cs: 'Velikonoční pondělí', it: 'Lunedì di Pasqua', uk: 'Великодній понеділок', off: true }
];

/* English */
TR.en = {
  "← Menu": "← Menu",
  "Kalendář": "Kalendář",
  "Una giornata col calendario": "A day with the calendar",
  "Suona la sveglia: guarda la data sul calendario. Oggi si lavora o è festa?": "The alarm rings: look at the date on the calendar. Is today a working day or a holiday?",
  "Poi la giornata va avanti: colazione, lavoro, pranzo e sera. Tutti ti chiedono giorni, date e ore.": "Then the day goes on: breakfast, work, lunch and evening. Everyone asks you about days, dates and times.",
  "Scegli la risposta giusta in ceco. Hai 3 errori a disposizione.": "Choose the right answer in Czech. You can make 3 mistakes.",
  "Livello": "Level",
  "Facile: giorni e mesi": "Easy: days and months",
  "Medio: le date": "Medium: dates",
  "Difficile: tutte le date e le feste": "Hard: all dates and holidays",
  "Gioca": "Play",
  "Ripeti": "Repeat",
  "Più lentamente": "More slowly",
  "Tappa {n} di {t}": "Step {n} of {t}",
  "Errori rimasti: {n}": "Mistakes left: {n}",
  "Avanti": "Next",
  "Buona notte!": "Good night!",
  "Fine della partita": "Game over",
  "{a} risposte giuste su {b}.": "{a} correct answers out of {b}.",
  "Record di questo livello: {n}.": "Best for this level: {n}.",
  "Ancora": "Again",
  "Cambia livello": "Change level",
  "Finora: {g} partite, record {n}.": "So far: {g} games, best {n}.",
  "Guarda il calendario: oggi è un giorno di lavoro, un giorno festivo o il fine settimana?": "Look at the calendar: is today a working day, a public holiday or the weekend?",
  "Guarda il calendario e rispondi.": "Look at the calendar and answer.",
  "Guarda l'orologio e di' che ore sono.": "Look at the clock and say what time it is.",
  "Guarda l'agenda: quanti giorni lavori alla settimana?": "Look at the diary: how many days a week do you work?",
  "Guarda l'agenda: in che giorno andate al cinema?": "Look at the diary: what day are you going to the cinema?",
  "Guarda l'agenda: in che giorno è la riunione?": "Look at the diary: what day is the meeting?",
  "Guarda il calendario: quando è il tuo compleanno?": "Look at the calendar: when is your birthday?",
  "Guarda i mesi: quando sono le vacanze?": "Look at the months: when is the holiday?",
  "Il bambino chiede quando è una festa.": "The child asks when a holiday is.",
  "Guarda il calendario di domani: metti la sveglia?": "Look at tomorrow on the calendar: do you set the alarm?",
  "Il {d} è {g}: fine settimana, non si lavora.": "{d} is a {g}: weekend, no work.",
  "Il {d} è {g}: fine settimana (ed è anche {h}).": "{d} is a {g}: weekend (and also {h}).",
  "Il {d} è {h}: giorno festivo, non si lavora.": "{d} is {h}: a public holiday, no work.",
  "Il {d} è {h}, ma non è un giorno festivo: si lavora.": "{d} is {h}, but it is not a day off: people work.",
  "Il {d} è {g}: un normale giorno di lavoro.": "{d} is a {g}: an ordinary working day.",
  "Capodanno": "New Year's Day",
  "Festa del lavoro": "Labour Day",
  "Giorno della vittoria": "Victory Day",
  "santi Cirillo e Metodio": "Saints Cyril and Methodius",
  "giorno di Jan Hus": "Jan Hus Day",
  "Festa dello Stato ceco (san Venceslao)": "Czech Statehood Day (St Wenceslas)",
  "nascita della Cecoslovacchia": "Founding of Czechoslovakia",
  "giorno della lotta per la libertà": "Struggle for Freedom Day",
  "Vigilia di Natale": "Christmas Eve",
  "Natale": "Christmas Day",
  "Santo Stefano": "St Stephen's Day",
  "San Valentino": "Valentine's Day",
  "Festa della donna": "International Women's Day",
  "il falò delle streghe": "the witch-burning bonfire night",
  "giorno dei morti": "All Souls' Day",
  "san Nicola": "St Nicholas' Day",
  "San Silvestro": "New Year's Eve",
  "Venerdì santo": "Good Friday",
  "Lunedì di Pasqua": "Easter Monday"
};

for (const l of ['cs', 'uk', 'en']) Object.assign(TR[l], VOICE_TR[l]);
