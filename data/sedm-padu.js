'use strict';

/* Testi e contenuti del gioco. */
const TR = {
 "cs": {
  "← Menu": "← Menu",
  "Vite": "Životy",
  "Punti": "Body",
  "Quale forma completa la frase?": "Který tvar doplní větu?",
  "Il ceco ha sette casi: la desinenza cambia secondo la preposizione o il verbo. Scegli la forma giusta e impara perché.": "Čeština má sedm pádů: koncovka se mění podle předložky nebo slovesa. Vyber správný tvar a zjisti proč.",
  "Modalità": "Režim",
  "Allenamento: 15 frasi, senza tempo": "Trénink: 15 vět, bez času",
  "Sfida: a tempo, 3 vite": "Výzva: na čas, 3 životy",
  "Casi da allenare": "Pády k procvičení",
  "Mostra la traduzione delle frasi": "Zobrazit překlad vět",
  "Gioca": "Hrát",
  "I tuoi risultati finora": "Tvoje dosavadní výsledky",
  "Caso": "Pád",
  "Giuste": "Správně",
  "Precisione": "Přesnost",
  "Avanti": "Dál",
  "punti": "body",
  "giuste": "správně",
  "precisione": "přesnost",
  "Questa partita": "Tato hra",
  "Gioca ancora": "Hrát znovu",
  "Ripassa solo gli errori": "Procvičit jen chyby",
  "Cambia impostazioni": "Změnit nastavení",
  "Nominativo": "Nominativ",
  "Genitivo": "Genitiv",
  "Dativo": "Dativ",
  "Accusativo": "Akuzativ",
  "Vocativo": "Vokativ",
  "Locativo": "Lokál",
  "Strumentale": "Instrumentál",
  "per chiamare qualcuno": "oslovení",
  "{a} su {b}": "{a} z {b}",
  "Scegli almeno un caso.": "Vyber aspoň jeden pád.",
  "Parola:": "Slovo:",
  "Tempo scaduto: {a}": "Čas vypršel: {a}",
  "Giusto: {a}": "Správně: {a}",
  "La forma giusta è {a}": "Správný tvar je {a}",
  "{c}. pád, {n} ({q}): {a} → {b}": "{c}. pád, {n} ({q}): {a} → {b}",
  "Vedi risultato": "Zobrazit výsledek",
  "Record nella sfida: {n}": "Rekord ve výzvě: {n}",
  "Ripasso completato.": "Opakování hotovo.",
  "Allenamento completato.": "Trénink hotový.",
  "Nuovo record!": "Nový rekord!",
  "Tutto giusto!": "Všechno správně!",
  "Partita finita": "Konec hry",
  "Dopo \"to je\" il nome sta al nominativo: è il soggetto.": "Po „to je“ stojí podstatné jméno v 1. pádě: je to podmět.",
  "\"Kde je…?\": ciò che cerchi è il soggetto, quindi nominativo.": "„Kde je…?“: to, co hledáš, je podmět, proto 1. pád.",
  "Il libro è il soggetto della frase: nominativo.": "Kniha je podmět věty: 1. pád.",
  "Chi è a casa? Il soggetto sta al nominativo.": "Kdo je doma? Podmět stojí v 1. pádě.",
  "Dopo \"to je\" il nome sta al nominativo.": "Po „to je“ stojí podstatné jméno v 1. pádě.",
  "do + genitivo: movimento verso l'interno di un luogo.": "do + 2. pád: pohyb dovnitř nějakého místa.",
  "do + genitivo: con le città si usa do.": "do + 2. pád: s městy se používá do.",
  "do + genitivo: movimento verso un luogo chiuso.": "do + 2. pád: pohyb do uzavřeného prostoru.",
  "z + genitivo: provenienza da un luogo.": "z + 2. pád: pohyb z nějakého místa.",
  "z/ze + genitivo: ze davanti a š per facilitare la pronuncia.": "z/ze + 2. pád: ze se píše před š kvůli snazší výslovnosti.",
  "z + genitivo: indica la provenienza.": "z + 2. pád: vyjadřuje původ.",
  "u + genitivo: presso una persona o vicino a un luogo.": "u + 2. pád: u nějaké osoby nebo blízko místa.",
  "u + genitivo: vicino a un luogo.": "u + 2. pád: blízko nějakého místa.",
  "bez + genitivo: \"senza\".": "bez + 2. pád.",
  "vedle + genitivo: \"accanto a\".": "vedle + 2. pád.",
  "bát se + genitivo: si ha paura \"di\" qualcosa.": "bát se + 2. pád: bát se koho, čeho.",
  "Quantità o contenitore + genitivo: un bicchiere di…": "Množství nebo nádoba + 2. pád: sklenice čeho.",
  "od + genitivo: da parte di qualcuno.": "od + 2. pád: od koho.",
  "k + dativo: movimento verso una persona.": "k + 3. pád: pohyb k osobě.",
  "k/ke + dativo: ke davanti a k per facilitare la pronuncia.": "k/ke + 3. pád: ke se píše před k kvůli snazší výslovnosti.",
  "k/ke + dativo: ke davanti a s per facilitare la pronuncia.": "k/ke + 3. pád: ke se píše před s kvůli snazší výslovnosti.",
  "telefonovat + dativo: si telefona \"a\" qualcuno.": "telefonovat + 3. pád: komu.",
  "pomáhat + dativo: in ceco si aiuta \"a\" qualcuno.": "pomáhat + 3. pád: komu.",
  "dát + dativo: chi riceve qualcosa sta al dativo.": "dát + 3. pád: kdo něco dostává, stojí ve 3. pádě.",
  "dávat + dativo: chi riceve qualcosa sta al dativo.": "dávat + 3. pád: kdo něco dostává, stojí ve 3. pádě.",
  "Chi riceve qualcosa sta al dativo.": "Kdo něco dostává, stojí ve 3. pádě.",
  "rozumět + dativo: diverso dall'italiano.": "rozumět + 3. pád: komu, čemu.",
  "věřit + dativo: si crede \"a\" qualcuno.": "věřit + 3. pád: komu.",
  "díky + dativo: \"grazie a\".": "díky + 3. pád.",
  "naproti + dativo: \"di fronte a\".": "naproti + 3. pád.",
  "kvůli + dativo: \"a causa di\".": "kvůli + 3. pád.",
  "líbit se + dativo: come in italiano, piace \"a\" qualcuno.": "líbit se + 3. pád: komu.",
  "mít rád + accusativo: l'oggetto diretto.": "mít rád + 4. pád: přímý předmět.",
  "Oggetto diretto del verbo: accusativo.": "Přímý předmět slovesa: 4. pád.",
  "Oggetto diretto. I maschili animati fanno l'accusativo in -a.": "Přímý předmět. Životná maskulina mají ve 4. pádě -a.",
  "Oggetto diretto: i femminili in -a fanno -u.": "Přímý předmět: ženský rod na -a má ve 4. pádě -u.",
  "mít + accusativo: oggetto diretto.": "mít + 4. pád: přímý předmět.",
  "Oggetto diretto: i neutri restano uguali al nominativo.": "Přímý předmět: střední rod má stejný tvar jako v 1. pádě.",
  "potřebovat + accusativo; i maschili inanimati restano uguali.": "potřebovat + 4. pád; neživotná maskulina se nemění.",
  "na + accusativo: con il movimento si usa l'accusativo.": "na + 4. pád: při pohybu se používá 4. pád.",
  "na + accusativo: movimento verso un luogo.": "na + 4. pád: pohyb na nějaké místo.",
  "čekat na + accusativo.": "čekat na + 4. pád.",
  "těšit se na + accusativo.": "těšit se na + 4. pád.",
  "pro + accusativo: \"per\".": "pro + 4. pád.",
  "přes + accusativo: \"attraverso\".": "přes + 4. pád.",
  "Quando chiami qualcuno si usa il vocativo.": "Když někoho oslovuješ, používáš 5. pád.",
  "Vocativo: bratr diventa bratře, come Petr diventa Petře.": "5. pád: z bratr je bratře, stejně jako z Petr je Petře.",
  "Vocativo: i maschili duri fanno spesso -e.": "5. pád: tvrdá maskulina mají často -e.",
  "Vocativo: i femminili in -a fanno -o.": "5. pád: ženský rod na -a má -o.",
  "Vocativo: i nomi in -ek fanno -ku.": "5. pád: slova na -ek mají -ku.",
  "Vocativo: anche il titolo dopo pane si declina.": "5. pád: skloňuje se i titul po slově pane.",
  "Vocativo: syn fa synu.": "5. pád: syn má tvar synu.",
  "v + locativo: stato in luogo.": "v + 6. pád: kde.",
  "v/ve + locativo: stato in luogo.": "v/ve + 6. pád: kde.",
  "na + locativo: senza movimento si usa il locativo.": "na + 6. pád: bez pohybu se používá 6. pád.",
  "na + locativo: stato in luogo, sopra qualcosa.": "na + 6. pád: kde, na povrchu něčeho.",
  "o + locativo: l'argomento di cui si parla.": "o + 6. pád: o kom, o čem se mluví.",
  "po + locativo: \"dopo\".": "po + 6. pád: význam „potom“.",
  "s + strumentale: \"insieme a\".": "s + 7. pád: společně s někým.",
  "s/se + strumentale: se davanti a s per facilitare la pronuncia.": "s/se + 7. pád: se se píše před s kvůli snazší výslovnosti.",
  "s/se + strumentale: \"insieme a\".": "s/se + 7. pád: společně s někým.",
  "s + strumentale: \"con\".": "s + 7. pád.",
  "Mezzo di trasporto senza preposizione: strumentale.": "Dopravní prostředek bez předložky: 7. pád.",
  "před + strumentale: senza movimento, \"davanti a\".": "před + 7. pád: bez pohybu.",
  "za + strumentale: senza movimento, \"dietro\".": "za + 7. pád: bez pohybu.",
  "pod + strumentale: senza movimento, \"sotto\".": "pod + 7. pád: bez pohybu.",
  "nad + strumentale: \"sopra\".": "nad + 7. pád."
 },
 "uk": {
  "← Menu": "← Меню",
  "Vite": "Життя",
  "Punti": "Бали",
  "Quale forma completa la frase?": "Яка форма доповнює речення?",
  "Il ceco ha sette casi: la desinenza cambia secondo la preposizione o il verbo. Scegli la forma giusta e impara perché.": "У чеській сім відмінків: закінчення змінюється залежно від прийменника або дієслова. Вибери правильну форму й дізнайся чому.",
  "Modalità": "Режим",
  "Allenamento: 15 frasi, senza tempo": "Тренування: 15 речень, без часу",
  "Sfida: a tempo, 3 vite": "Виклик: на час, 3 життя",
  "Casi da allenare": "Відмінки для тренування",
  "Mostra la traduzione delle frasi": "Показувати переклад речень",
  "Gioca": "Грати",
  "I tuoi risultati finora": "Твої результати",
  "Caso": "Відмінок",
  "Giuste": "Правильно",
  "Precisione": "Точність",
  "Avanti": "Далі",
  "punti": "бали",
  "giuste": "правильно",
  "precisione": "точність",
  "Questa partita": "Ця гра",
  "Gioca ancora": "Грати ще",
  "Ripassa solo gli errori": "Повторити лише помилки",
  "Cambia impostazioni": "Змінити налаштування",
  "Nominativo": "Називний",
  "Genitivo": "Родовий",
  "Dativo": "Давальний",
  "Accusativo": "Знахідний",
  "Vocativo": "Кличний",
  "Locativo": "Місцевий",
  "Strumentale": "Орудний",
  "per chiamare qualcuno": "щоб звернутися до когось",
  "{a} su {b}": "{a} з {b}",
  "Scegli almeno un caso.": "Вибери хоча б один відмінок.",
  "Parola:": "Слово:",
  "Tempo scaduto: {a}": "Час вийшов: {a}",
  "Giusto: {a}": "Правильно: {a}",
  "La forma giusta è {a}": "Правильна форма: {a}",
  "{c}. pád, {n} ({q}): {a} → {b}": "{c}. pád, {n} ({q}): {a} → {b}",
  "Vedi risultato": "Показати результат",
  "Record nella sfida: {n}": "Рекорд у виклику: {n}",
  "Ripasso completato.": "Повторення завершено.",
  "Allenamento completato.": "Тренування завершено.",
  "Nuovo record!": "Новий рекорд!",
  "Tutto giusto!": "Усе правильно!",
  "Partita finita": "Гру завершено",
  "Dopo \"to je\" il nome sta al nominativo: è il soggetto.": "Після «to je» іменник стоїть у називному: це підмет.",
  "\"Kde je…?\": ciò che cerchi è il soggetto, quindi nominativo.": "«Kde je…?»: те, що шукаєш, є підметом, тому називний.",
  "Il libro è il soggetto della frase: nominativo.": "Книга є підметом речення: називний.",
  "Chi è a casa? Il soggetto sta al nominativo.": "Хто вдома? Підмет стоїть у називному.",
  "Dopo \"to je\" il nome sta al nominativo.": "Після «to je» іменник стоїть у називному.",
  "do + genitivo: movimento verso l'interno di un luogo.": "do + родовий: рух усередину якогось місця.",
  "do + genitivo: con le città si usa do.": "do + родовий: із містами вживається do.",
  "do + genitivo: movimento verso un luogo chiuso.": "do + родовий: рух до закритого приміщення.",
  "z + genitivo: provenienza da un luogo.": "z + родовий: рух із якогось місця.",
  "z/ze + genitivo: ze davanti a š per facilitare la pronuncia.": "z/ze + родовий: ze перед š, щоб легше вимовляти.",
  "z + genitivo: indica la provenienza.": "z + родовий: означає походження.",
  "u + genitivo: presso una persona o vicino a un luogo.": "u + родовий: у когось або біля якогось місця.",
  "u + genitivo: vicino a un luogo.": "u + родовий: біля якогось місця.",
  "bez + genitivo: \"senza\".": "bez + родовий: «без».",
  "vedle + genitivo: \"accanto a\".": "vedle + родовий: «поруч із».",
  "bát se + genitivo: si ha paura \"di\" qualcosa.": "bát se + родовий: як і в українській, боятися кого, чого.",
  "Quantità o contenitore + genitivo: un bicchiere di…": "Кількість або посудина + родовий: склянка чого.",
  "od + genitivo: da parte di qualcuno.": "od + родовий: від кого.",
  "k + dativo: movimento verso una persona.": "k + давальний: рух до людини.",
  "k/ke + dativo: ke davanti a k per facilitare la pronuncia.": "k/ke + давальний: ke перед k, щоб легше вимовляти.",
  "k/ke + dativo: ke davanti a s per facilitare la pronuncia.": "k/ke + давальний: ke перед s, щоб легше вимовляти.",
  "telefonovat + dativo: si telefona \"a\" qualcuno.": "telefonovat + давальний: телефонувати кому.",
  "pomáhat + dativo: in ceco si aiuta \"a\" qualcuno.": "pomáhat + давальний: як і в українській, допомагати кому.",
  "dát + dativo: chi riceve qualcosa sta al dativo.": "dát + давальний: той, хто отримує, стоїть у давальному.",
  "dávat + dativo: chi riceve qualcosa sta al dativo.": "dávat + давальний: той, хто отримує, стоїть у давальному.",
  "Chi riceve qualcosa sta al dativo.": "Той, хто отримує, стоїть у давальному.",
  "rozumět + dativo: diverso dall'italiano.": "rozumět + давальний: не так, як в українській (розуміти кого).",
  "věřit + dativo: si crede \"a\" qualcuno.": "věřit + давальний: як і в українській, вірити кому.",
  "díky + dativo: \"grazie a\".": "díky + давальний: «завдяки».",
  "naproti + dativo: \"di fronte a\".": "naproti + давальний: «навпроти».",
  "kvůli + dativo: \"a causa di\".": "kvůli + давальний: «через».",
  "líbit se + dativo: come in italiano, piace \"a\" qualcuno.": "líbit se + давальний: як і в українській, подобатися кому.",
  "mít rád + accusativo: l'oggetto diretto.": "mít rád + знахідний: прямий додаток.",
  "Oggetto diretto del verbo: accusativo.": "Прямий додаток дієслова: знахідний.",
  "Oggetto diretto. I maschili animati fanno l'accusativo in -a.": "Прямий додаток. Іменники чоловічого роду (істоти) мають у знахідному -a.",
  "Oggetto diretto: i femminili in -a fanno -u.": "Прямий додаток: жіночий рід на -a має -u.",
  "mít + accusativo: oggetto diretto.": "mít + знахідний: прямий додаток.",
  "Oggetto diretto: i neutri restano uguali al nominativo.": "Прямий додаток: середній рід збігається з називним.",
  "potřebovat + accusativo; i maschili inanimati restano uguali.": "potřebovat + знахідний; чоловічий рід (неістоти) не змінюється.",
  "na + accusativo: con il movimento si usa l'accusativo.": "na + знахідний: при русі вживається знахідний.",
  "na + accusativo: movimento verso un luogo.": "na + знахідний: рух до якогось місця.",
  "čekat na + accusativo.": "čekat na + знахідний.",
  "těšit se na + accusativo.": "těšit se na + знахідний.",
  "pro + accusativo: \"per\".": "pro + знахідний: «для».",
  "přes + accusativo: \"attraverso\".": "přes + знахідний: «через».",
  "Quando chiami qualcuno si usa il vocativo.": "Коли звертаєшся до когось, вживаєш кличний.",
  "Vocativo: bratr diventa bratře, come Petr diventa Petře.": "Кличний: bratr стає bratře, так само Petr стає Petře.",
  "Vocativo: i maschili duri fanno spesso -e.": "Кличний: тверді іменники чоловічого роду часто мають -e.",
  "Vocativo: i femminili in -a fanno -o.": "Кличний: жіночий рід на -a має -o.",
  "Vocativo: i nomi in -ek fanno -ku.": "Кличний: слова на -ek мають -ku.",
  "Vocativo: anche il titolo dopo pane si declina.": "Кличний: титул після pane теж відмінюється.",
  "Vocativo: syn fa synu.": "Кличний: syn має форму synu.",
  "v + locativo: stato in luogo.": "v + місцевий: де.",
  "v/ve + locativo: stato in luogo.": "v/ve + місцевий: де.",
  "na + locativo: senza movimento si usa il locativo.": "na + місцевий: без руху вживається місцевий.",
  "na + locativo: stato in luogo, sopra qualcosa.": "na + місцевий: де, на поверхні чогось.",
  "o + locativo: l'argomento di cui si parla.": "o + місцевий: про кого, про що йдеться.",
  "po + locativo: \"dopo\".": "po + місцевий: «після».",
  "s + strumentale: \"insieme a\".": "s + орудний: «разом із».",
  "s/se + strumentale: se davanti a s per facilitare la pronuncia.": "s/se + орудний: se перед s, щоб легше вимовляти.",
  "s/se + strumentale: \"insieme a\".": "s/se + орудний: «разом із».",
  "s + strumentale: \"con\".": "s + орудний: «з».",
  "Mezzo di trasporto senza preposizione: strumentale.": "Транспорт без прийменника: орудний.",
  "před + strumentale: senza movimento, \"davanti a\".": "před + орудний: без руху, «перед».",
  "za + strumentale: senza movimento, \"dietro\".": "za + орудний: без руху, «за».",
  "pod + strumentale: senza movimento, \"sotto\".": "pod + орудний: без руху, «під».",
  "nad + strumentale: \"sopra\".": "nad + орудний: «над».",
  "Questa è la mia scuola.": "Це моя школа.",
  "Dov'è la posta?": "Де пошта?",
  "Ecco il libro.": "Ось книга.",
  "Mia sorella è a casa.": "Моя сестра вдома.",
  "Questa è un'auto.": "Це автомобіль.",
  "Vado a scuola.": "Я йду до школи.",
  "Vado a Praga.": "Я їду до Праги.",
  "Stasera vado al cinema.": "Увечері я йду в кіно.",
  "Andiamo a teatro.": "Ми йдемо до театру.",
  "Torno dal negozio.": "Я повертаюся з магазину.",
  "Vengo via da scuola.": "Я йду зі школи.",
  "Sono di Praga.": "Я з Праги.",
  "Abito da un amico.": "Я живу в друга.",
  "Ci vediamo vicino alla posta.": "Зустрінемося біля пошти.",
  "Bevo il caffè senza latte.": "Я п’ю каву без молока.",
  "Non posso vivere senza caffè.": "Я не можу жити без кави.",
  "Sono accanto a mia sorella.": "Я стою поруч із сестрою.",
  "Ho paura del cane.": "Я боюся собаки.",
  "Ho un bicchiere d'acqua.": "У мене склянка води.",
  "Ho una lettera del dottore.": "У мене лист від лікаря.",
  "Questo regalo è della mamma.": "Цей подарунок від мами.",
  "Vado dal dottore.": "Я йду до лікаря.",
  "Vado da un amico.": "Я їду до друга.",
  "Vado verso il tavolo.": "Я йду до столу.",
  "Telefono alla mamma.": "Я телефоную мамі.",
  "Aiuto mia sorella.": "Я допомагаю сестрі.",
  "Darò un regalo a mio fratello.": "Я дам братові подарунок.",
  "Do un libro a mio figlio.": "Я даю синові книгу.",
  "Compro dei fiori a mia moglie.": "Я купую дружині квіти.",
  "Capisco l'insegnante.": "Я розумію вчителя.",
  "Credo alla mia amica.": "Я вірю подрузі.",
  "Grazie a mia sorella sono qui.": "Завдяки сестрі я тут.",
  "Abito di fronte alla scuola.": "Я живу навпроти школи.",
  "Arriverò tardi per colpa dell'autobus.": "Через автобус я запізнюся.",
  "Quell'auto piace a Petr.": "Той автомобіль подобається Петру.",
  "A Petr piace il caffè.": "Петр любить каву.",
  "Ogni mattina bevo acqua.": "Щоранку я п’ю воду.",
  "Vedo il cane.": "Я бачу собаку.",
  "Conosco Petr.": "Я знаю Петра.",
  "Cerco il libro.": "Я шукаю книгу.",
  "Ho una sorella.": "У мене є сестра.",
  "Amo Praga.": "Я люблю Прагу.",
  "Compro un'auto.": "Я купую автомобіль.",
  "Ho bisogno di un computer.": "Мені потрібен комп’ютер.",
  "Vado alla posta.": "Я йду на пошту.",
  "Andiamo al castello.": "Ми їдемо до замку.",
  "Aspetto l'autobus.": "Я чекаю на автобус.",
  "Non vedo l'ora di vedere la mia amica.": "Я з нетерпінням чекаю на подругу.",
  "Questo regalo è per la mamma.": "Цей подарунок для мами.",
  "Attraverso il parco.": "Я йду через парк.",
  "Ciao, Petr!": "Привіт, Петре!",
  "Ciao, fratello!": "Привіт, брате!",
  "Ciao, amico!": "Привіт, друже!",
  "Ciao, amica!": "Привіт, подруго!",
  "Grazie, mamma!": "Дякую, мамо!",
  "Grazie, sorella!": "Дякую, сестро!",
  "Buonanotte, nonno!": "На добраніч, дідусю!",
  "Buongiorno, signor dottore!": "Добрий день, пане докторе!",
  "Vieni qui, figlio!": "Іди сюди, сину!",
  "Abito a Praga.": "Я живу в Празі.",
  "Sono a scuola.": "Я в школі.",
  "Siamo seduti al cinema.": "Ми сидимо в кінотеатрі.",
  "Lavoro in un ristorante.": "Я працюю в ресторані.",
  "Lavoro in ufficio.": "Я працюю в офісі.",
  "Dormo in hotel.": "Я ночую в готелі.",
  "Siamo in treno.": "Ми в потязі.",
  "Siamo nel parco.": "Ми в парку.",
  "In città c'è molta gente.": "У місті багато людей.",
  "Sono alla posta.": "Я на пошті.",
  "Il libro è sul tavolo.": "Книга на столі.",
  "Sto in strada.": "Я стою на вулиці.",
  "Parliamo di Petr.": "Ми говоримо про Петра.",
  "Leggo un libro sul cane.": "Я читаю книгу про собаку.",
  "Dopo la scuola vado a casa.": "Після школи я йду додому.",
  "Vado al cinema con mio fratello.": "Я йду в кіно з братом.",
  "Parlo con mia sorella.": "Я розмовляю із сестрою.",
  "Abito con un'amica.": "Я живу з подругою.",
  "Parlo con l'insegnante.": "Я розмовляю з учителем.",
  "Con il cane vado al parco.": "Із собакою я ходжу до парку.",
  "Bevo il caffè con il latte.": "Я п’ю каву з молоком.",
  "Viaggio in treno.": "Я їду потягом.",
  "Viaggio in autobus.": "Я їду автобусом.",
  "Vado al lavoro in auto.": "Я їду на роботу автомобілем.",
  "Davanti alla casa c'è un'auto.": "Перед будинком стоїть автомобіль.",
  "Dietro la casa c'è un parco.": "За будинком є парк.",
  "Il gatto è sotto il tavolo.": "Кішка під столом.",
  "Sopra il tavolo c'è una lampada.": "Над столом висить лампа.",
  "Ci vediamo davanti al teatro.": "Зустрінемося перед театром.",
  "Questo è un castello.": "Це замок.",
  "Questo è l'insegnante.": "Це вчитель.",
  "Vado al negozio.": "Я йду до магазину.",
  "Vado in albergo.": "Я їду до готелю.",
  "Torno dal teatro.": "Я повертаюся з театру.",
  "Sono qui senza mio fratello.": "Я тут без брата.",
  "Vado dal nonno.": "Я йду до дідуся.",
  "Aiuto la mamma.": "Я допомагаю мамі.",
  "Darò un regalo a mia sorella.": "Я дам сестрі подарунок.",
  "Telefono al dottore.": "Я телефоную лікареві.",
  "Vedo la mia amica.": "Я бачу подругу.",
  "Conosco il dottore.": "Я знаю лікаря.",
  "Aspetto Petr.": "Я чекаю на Петра.",
  "Questo regalo è per mio fratello.": "Цей подарунок для брата.",
  "Buongiorno, signor maestro!": "Добрий день, пане вчителю!",
  "Vieni qui, cane!": "Іди сюди, псе!",
  "Sono nel negozio.": "Я в магазині.",
  "Sono seduto in macchina.": "Я сиджу в машині.",
  "Parliamo della scuola.": "Ми говоримо про школу.",
  "Vado a passeggio con il nonno.": "Я йду на прогулянку з дідусем.",
  "Il gatto dorme sotto la macchina.": "Кіт спить під машиною."
 }
};

Object.assign(TR.cs, {
 "Chi vaří? Il soggetto sta al nominativo.": "Kdo vaří? Podmět je v 1. pádě.",
 "Il soggetto può stare in fondo: chi è venuto? Nominativo.": "Podmět může stát na konci: kdo přišel? 1. pád.",
 "Na konci ulice è il luogo; chi stojí è il soggetto.": "Na konci ulice je místo; podmět je ten, kdo stojí.",
 "Con líbit se la cosa che piace è il soggetto; la persona è al dativo.": "U líbit se je podmětem to, co se líbí; osoba je ve 3. pádě.",
 "do + genitivo: anche l'aggettivo prende il genitivo, drahé.": "do + 2. pád: i přídavné jméno je ve 2. pádě, drahé.",
 "do + genitivo: malé město diventa malého města.": "do + 2. pád: malého města.",
 "bez + genitivo.": "bez + 2. pád.",
 "vedle + genitivo: attenzione, in italiano si dice «accanto a».": "vedle + 2. pád.",
 "během + genitivo: durante.": "během + 2. pád.",
 "od + genitivo. Starší ha la stessa forma in molti casi: guarda il nome.": "od + 2. pád. Starší má v mnoha pádech stejný tvar: dívej se na jméno.",
 "Bát se vuole il genitivo, senza preposizione.": "Bát se se pojí s 2. pádem, bez předložky.",
 "Volat vuole il dativo: a chi? In italiano invece «chiamare qualcuno».": "Volat se pojí se 3. pádem: komu?",
 "Pomáhat vuole il dativo, non l'accusativo come in italiano.": "Pomáhat se pojí se 3. pádem.",
 "k + dativo: movimento verso qualcosa.": "k + 3. pád: pohyb směrem k něčemu.",
 "díky + dativo: grazie a.": "díky + 3. pád.",
 "kvůli + dativo: a causa di.": "kvůli + 3. pád.",
 "naproti + dativo: di fronte a.": "naproti + 3. pád.",
 "pro + accusativo: milá babička diventa milou babičku.": "pro + 4. pád: milou babičku.",
 "Kolega è maschile ma finisce in -a: all'accusativo nového kolegu.": "Kolega je mužský rod zakončený na -a: 4. pád nového kolegu.",
 "Číst + accusativo: che cosa leggo?": "Číst + 4. pád: co čtu?",
 "Těšit se na + accusativo.": "Těšit se na + 4. pád.",
 "Myslet na + accusativo. Attenzione: naši (accusativo) e naší (altri casi).": "Myslet na + 4. pád. Pozor: naši (4. pád) a naší (ostatní pády).",
 "Starat se o + accusativo, non locativo.": "Starat se o + 4. pád, ne 6. pád.",
 "Ti rivolgi a lui: vocativo. L'aggettivo resta uguale, cambia il nome.": "Oslovuješ ho: 5. pád. Přídavné jméno zůstává, mění se podstatné.",
 "Vocativo: -a diventa -o. L'aggettivo non cambia.": "5. pád: -a se mění na -o. Přídavné jméno se nemění.",
 "Vocativo: cambiano sia pan sia il cognome: pane Nováku.": "5. pád: mění se pan i příjmení: pane Nováku.",
 "v + locativo: stato in luogo.": "v + 6. pád: kde?",
 "Mluvit o + locativo.": "Mluvit o + 6. pád.",
 "v + locativo: seděli jsme indica uno stato.": "v + 6. pád: sedět je stav, ne pohyb.",
 "po + locativo: dopo.": "po + 6. pád.",
 "Přemýšlet o + locativo. Con myslet na invece l'accusativo.": "Přemýšlet o + 6. pád. Ale myslet na + 4. pád.",
 "s + strumentale: con.": "s + 7. pád.",
 "Il mezzo con cui viaggi: strumentale senza preposizione.": "Dopravní prostředek: 7. pád bez předložky.",
 "před + strumentale: nessun movimento.": "před + 7. pád: žádný pohyb.",
 "za + strumentale: dove si trova? Senza movimento.": "za + 7. pád: kde? Bez pohybu.",
 "Stát se + strumentale: diventare.": "Stát se + 7. pád.",
 "se + strumentale: se davanti a s, per la pronuncia.": "se + 7. pád: se před s kvůli výslovnosti.",
 "Trabocchetto: la testa è il soggetto, mě è la persona. Bolí mě hlava.": "Past: hlava je podmět, mě je osoba. Bolí mě hlava.",
 "Trabocchetto: con chybět ciò che manca è il soggetto. Il verbo al femminile lo conferma.": "Past: u chybět je podmětem to, co chybí. Potvrzuje to ženský tvar slovesa.",
 "La frase con kterém ha un suo soggetto: chi raccontava? Nominativo.": "Věta s kterém má vlastní podmět: kdo vyprávěl? 1. pád.",
 "L'oggetto è in testa alla frase e il soggetto in fondo: chi porterà? Nominativo.": "Předmět je na začátku a podmět na konci: kdo přinese? 1. pád.",
 "La frase inizia col dativo: a chi? Quello che cade è il soggetto.": "Věta začíná 3. pádem: komu? To, co spadlo, je podmět.",
 "Bavit: la persona è all'accusativo, ciò che diverte è il soggetto.": "Bavit: osoba je ve 4. pádě, to, co baví, je podmět.",
 "Bez è lontano, ma comanda ancora: genitivo. Tramvaj in ceco è femminile.": "Bez je daleko, ale pořád řídí pád: 2. pád. Tramvaj je ženský rod.",
 "Vedle comanda tutto il gruppo, fino al nome: genitivo.": "Vedle řídí celou skupinu až po jméno: 2. pád.",
 "Místo + genitivo. Podle všech recenzí è solo un inciso.": "Místo + 2. pád. Podle všech recenzí je jen vsuvka.",
 "Všimnout si vuole il genitivo, senza preposizione. E pes perde la e: psa.": "Všimnout si se pojí s 2. pádem. A pes ztrácí e: psa.",
 "Vážit si + genitivo, non dativo: quel si inganna.": "Vážit si + 2. pád, ne 3. pád: si klame.",
 "Zúčastnit se + genitivo, senza na.": "Zúčastnit se + 2. pád, bez na.",
 "Kromě + genitivo: a parte.": "Kromě + 2. pád.",
 "Il verbo è in fondo e decide lui: věřit + dativo.": "Sloveso je na konci a rozhoduje: věřit + 3. pád.",
 "Navzdory + dativo. Déšť cambia radice: dešti.": "Navzdory + 3. pád. Déšť mění kmen: dešti.",
 "Naproti + dativo, anche con due aggettivi in mezzo.": "Naproti + 3. pád, i když jsou mezi tím dvě přídavná jména.",
 "Věnovat se + dativo: a chi mi dedico?": "Věnovat se + 3. pád: komu?",
 "Smát se + dativo: in italiano si dice «ridere di».": "Smát se + 3. pád: komu?",
 "Patřit + dativo: a chi appartiene?": "Patřit + 3. pád: komu?",
 "Trabocchetto: položit è movimento, quindi na + accusativo, non locativo.": "Past: položit je pohyb, proto na + 4. pád, ne 6. pád.",
 "Vylézt è movimento verso l'alto: na + accusativo.": "Vylézt je pohyb nahoru: na + 4. pád.",
 "O ha due casi: opřít o vuole l'accusativo; mluvit o il locativo.": "O má dva pády: opřít o + 4. pád, mluvit o + 6. pád.",
 "Ptát se na + accusativo. Na tom úřadě è un'altra cosa: locativo di luogo.": "Ptát se na + 4. pád. Na tom úřadě je něco jiného: místo, 6. pád.",
 "Zajímat se o + accusativo. Moji (con la i corta) è il segnale.": "Zajímat se o + 4. pád. Signálem je moji.",
 "Trabocchetto: o které riguarda solo la frase interna. Il verbo vero è našel: accusativo.": "Past: o které patří jen do vedlejší věty. Hlavní sloveso je našel: 4. pád.",
 "Ti rivolgi a lei: paní non cambia, doktorka diventa doktorko.": "Oslovuješ ji: paní se nemění, doktorko.",
 "Trabocchetto: vážený resta uguale, ma pan e il cognome vanno al vocativo.": "Past: vážený se nemění, ale pan a příjmení jsou v 5. pádě.",
 "Nomi in -š: il vocativo prende -i, Tomáši.": "Jména na -š: 5. pád má -i, Tomáši.",
 "Ležet è uno stato: na + locativo. Hledali inganna, ma non comanda qui.": "Ležet je stav: na + 6. pád. Hledali klame, ale tady nerozhoduje.",
 "Sedět: nessun movimento, na + locativo. Ch diventa š: střeše.": "Sedět: žádný pohyb, na + 6. pád. Ch se mění na š: střeše.",
 "Po comanda il locativo, anche da lontano.": "Po řídí 6. pád i na dálku.",
 "v + locativo, stato in luogo. Dům cambia: domě.": "v + 6. pád, kde? Dům se mění: domě.",
 "Psát o + locativo. L'inciso naštěstí allontana solo il nome.": "Psát o + 6. pád. Vsuvka naštěstí jen vzdaluje jméno.",
 "Stýskat se po + locativo: in italiano invece «mi manca».": "Stýskat se po + 6. pád.",
 "Mezi + strumentale, per entrambi i nomi: nessun movimento.": "Mezi + 7. pád u obou jmen: žádný pohyb.",
 "za + strumentale: il bosco non si muove, sta lì.": "za + 7. pád: les se nehýbe, je tam.",
 "s + strumentale. O dost è un altro «o», non comanda il nome.": "s + 7. pád. O dost je jiné o, jméno neřídí.",
 "před + strumentale, anche per il tempo. Podle všech è un inciso.": "před + 7. pád i v časovém významu. Podle všech je vsuvka.",
 "Stát se + strumentale. Po dlouhém studiu è un'altra parte della frase.": "Stát se + 7. pád. Po dlouhém studiu je jiná část věty.",
 "Zabývat se + strumentale, senza preposizione.": "Zabývat se + 7. pád, bez předložky.",
 "Livello": "Úroveň",
 "Semplice: frasi brevi, singolare e plurale": "Lehká: krátké věty, jednotné i množné číslo",
 "Medio: aggettivi, verbi e due spazi": "Střední: přídavná jména, slovesa a dvě mezery",
 "Difficile: più spazi, frasi lunghe e trabocchetti": "Těžká: více mezer, dlouhé věty a pasti"
});

Object.assign(TR.uk, {
 "La nostra mamma oggi cucina una minestra di verdure fresche.": "Наша мама сьогодні варить суп зі свіжих овочів.",
 "Chi vaří? Il soggetto sta al nominativo.": "Хто варить? Підмет стоїть у називному.",
 "Ieri sera è venuto da noi un buon amico.": "Учора ввечері до нас прийшов добрий друг.",
 "Il soggetto può stare in fondo: chi è venuto? Nominativo.": "Підмет може стояти в кінці: хто прийшов? Називний.",
 "In fondo alla nostra strada c'è una vecchia casa.": "У кінці нашої вулиці стоїть старий будинок.",
 "Na konci ulice è il luogo; chi stojí è il soggetto.": "Na konci ulice це місце; підмет те, що стоїть.",
 "A mio fratello piace soprattutto la scuola nuova.": "Моєму братові найбільше подобається нова школа.",
 "Con líbit se la cosa che piace è il soggetto; la persona è al dativo.": "З líbit se підмет те, що подобається; особа в давальному.",
 "Dopo pranzo andiamo nel ristorante caro in piazza.": "Після обіду підемо в дорогий ресторан на площі.",
 "do + genitivo: anche l'aggettivo prende il genitivo, drahé.": "do + родовий: прикметник теж у родовому, drahé.",
 "Ogni estate andiamo in una cittadina sul mare.": "Щоліта ми їздимо в маленьке місто біля моря.",
 "do + genitivo: malé město diventa malého města.": "do + родовий: malé město стає malého města.",
 "Senza un buon amico non avrei passato quell'esame.": "Без доброго друга я не склав би цей іспит.",
 "bez + genitivo.": "bez + родовий.",
 "Accanto alla vecchia casa c'è una piccola panetteria.": "Поруч зі старим будинком є маленька пекарня.",
 "vedle + genitivo: attenzione, in italiano si dice «accanto a».": "vedle + родовий: в українській тут інша конструкція.",
 "Durante il lungo viaggio abbiamo chiacchierato molto.": "Під час довгої подорожі ми багато розмовляли.",
 "během + genitivo: durante.": "během + родовий: під час.",
 "Quel regalo l'ho ricevuto dalla sorella maggiore.": "Цей подарунок я отримав від старшої сестри.",
 "od + genitivo. Starší ha la stessa forma in molti casi: guarda il nome.": "od + родовий. Starší має однакову форму в багатьох відмінках: дивись на іменник.",
 "Ho paura dell'esame difficile che ci aspetta venerdì.": "Я боюся важкого іспиту, який чекає на нас у п’ятницю.",
 "Bát se vuole il genitivo, senza preposizione.": "Bát se вимагає родового, без прийменника.",
 "Domani devo chiamare la nostra mamma, è il suo compleanno.": "Завтра я мушу зателефонувати нашій мамі, у неї день народження.",
 "Volat vuole il dativo: a chi? In italiano invece «chiamare qualcuno».": "Volat вимагає давального: кому?",
 "Ogni giorno aiuto il fratello minore con i compiti.": "Щодня я допомагаю молодшому братові з уроками.",
 "Pomáhat vuole il dativo, non l'accusativo come in italiano.": "Pomáhat вимагає давального, як і в українській.",
 "Ci avviciniamo piano alla vecchia casa.": "Ми повільно наближаємося до старого будинку.",
 "k + dativo: movimento verso qualcosa.": "k + давальний: рух до чогось.",
 "Grazie a un buon amico non ci siamo persi per strada.": "Завдяки доброму другові ми не загубилися дорогою.",
 "díky + dativo: grazie a.": "díky + давальний: завдяки.",
 "A causa del lungo viaggio siamo arrivati molto tardi.": "Через довгу дорогу ми приїхали дуже пізно.",
 "kvůli + dativo: a causa di.": "kvůli + давальний: через.",
 "Di fronte al vecchio teatro c'è un parchetto.": "Навпроти старого театру є маленький парк.",
 "naproti + dativo: di fronte a.": "naproti + давальний: навпроти.",
 "Per la cara nonna ho comprato dei fiori.": "Для милої бабусі я купив квіти.",
 "pro + accusativo: milá babička diventa milou babičku.": "pro + знахідний: milá babička стає milou babičku.",
 "Ieri nel corridoio ho incontrato il nuovo collega.": "Учора в коридорі я зустрів нового колегу.",
 "Kolega è maschile ma finisce in -a: all'accusativo nového kolegu.": "Kolega чоловічого роду із закінченням -a: знахідний nového kolegu.",
 "Ogni sera leggo quel vecchio libro.": "Щовечора я читаю ту стару книжку.",
 "Číst + accusativo: che cosa leggo?": "Číst + знахідний: що читаю?",
 "Non vedo l'ora del lungo viaggio in Italia.": "Дуже чекаю на довгу подорож до Італії.",
 "Těšit se na + accusativo.": "Těšit se na + знахідний.",
 "La sera penso spesso alla nostra mamma.": "Увечері я часто думаю про нашу маму.",
 "Myslet na + accusativo. Attenzione: naši (accusativo) e naší (altri casi).": "Myslet na + знахідний. Увага: naši (знахідний) і naší (інші відмінки).",
 "Mi occupo della cara nonna quando è malata.": "Я доглядаю милу бабусю, коли вона хворіє.",
 "Starat se o + accusativo, non locativo.": "Starat se o + знахідний, а не місцевий.",
 "Caro amico, grazie di tutto!": "Добрий друже, дякую тобі за все!",
 "Ti rivolgi a lui: vocativo. L'aggettivo resta uguale, cambia il nome.": "Ти звертаєшся до нього: кличний. Прикметник той самий, змінюється іменник.",
 "Cara nonna, vengo da te domenica.": "Мила бабусю, приїду до тебе в неділю.",
 "Vocativo: -a diventa -o. L'aggettivo non cambia.": "Кличний: -a стає -o. Прикметник не змінюється.",
 "Signor Novák, può aiutarmi per favore?": "Пане Новак, можете мені, будь ласка, допомогти?",
 "Vocativo: cambiano sia pan sia il cognome: pane Nováku.": "Кличний: змінюються і pan, і прізвище: pane Nováku.",
 "Abitiamo in una vecchia casa vicino al centro.": "Ми живемо в старому будинку поблизу центру.",
 "v + locativo: stato in luogo.": "v + місцевий: де?",
 "Del nuovo collega oggi si parla in tutta la scuola.": "Про нового колегу сьогодні говорять у всій школі.",
 "Mluvit o + locativo.": "Mluvit o + місцевий: в українській тут знахідний.",
 "Siamo rimasti a lungo nel ristorante caro.": "Ми довго сиділи в дорогому ресторані.",
 "v + locativo: seděli jsme indica uno stato.": "v + місцевий: сидіти це стан.",
 "Dopo il lungo viaggio ero stanchissimo.": "Після довгої дороги я був страшенно втомлений.",
 "po + locativo: dopo.": "po + місцевий: після.",
 "Nella cittadina non c'è nessun cinema.": "У маленькому місті немає жодного кінотеатру.",
 "Penso spesso alla sorella maggiore.": "Я часто думаю про старшу сестру.",
 "Přemýšlet o + locativo. Con myslet na invece l'accusativo.": "Přemýšlet o + місцевий. А myslet na + знахідний.",
 "Ho parlato con il nuovo collega del lavoro.": "Я говорив із новим колегою про роботу.",
 "s + strumentale: con.": "s + орудний.",
 "Andremo in gita con la macchina grande.": "На екскурсію поїдемо великим автомобілем.",
 "Il mezzo con cui viaggi: strumentale senza preposizione.": "Засіб пересування: орудний без прийменника.",
 "Davanti al vecchio teatro la gente aspetta l'autobus.": "Перед старим театром люди чекають на автобус.",
 "před + strumentale: nessun movimento.": "před + орудний: без руху.",
 "Dietro la vecchia casa comincia il bosco.": "За старим будинком починається ліс.",
 "za + strumentale: dove si trova? Senza movimento.": "za + орудний: де? Без руху.",
 "L'anno scorso mio fratello è diventato insegnante.": "Торік мій брат став учителем.",
 "Stát se + strumentale: diventare.": "Stát se + орудний: стати кимось.",
 "In montagna vado con la sorella maggiore.": "У гори я їду зі старшою сестрою.",
 "se + strumentale: se davanti a s, per la pronuncia.": "se + орудний: se перед s заради вимови.",
 "Dopo quel lungo viaggio in treno mi fa malissimo la testa già da ieri sera.": "Після тієї довгої поїздки потягом мені вже з учорашнього вечора страшенно болить голова.",
 "Trabocchetto: la testa è il soggetto, mě è la persona. Bolí mě hlava.": "Пастка: голова це підмет, mě це особа. Bolí mě hlava.",
 "In quelle due settimane in montagna mi è mancato soprattutto il caffè.": "Усі ті два тижні в горах мені найбільше бракувало кави.",
 "Trabocchetto: con chybět ciò che manca è il soggetto. Il verbo al femminile lo conferma.": "Пастка: з chybět підмет те, чого бракує. Це підтверджує жіноча форма дієслова; в українській тут родовий.",
 "Ieri nel negozio di cui mi parlava sempre mia sorella ho comprato delle scarpe.": "Учора в магазині, про який мені весь час розповідала сестра, я купив взуття.",
 "La frase con kterém ha un suo soggetto: chi raccontava? Nominativo.": "Речення з kterém має свій підмет: хто розповідав? Називний.",
 "Quel libro che mi hai tanto chiesto te lo porterà domani mio fratello.": "Ту книжку, яку ти так у мене просив, завтра тобі принесе брат.",
 "L'oggetto è in testa alla frase e il soggetto in fondo: chi porterà? Nominativo.": "Додаток на початку, а підмет у кінці: хто принесе? Називний.",
 "A quella vecchia signora all'angolo della strada ieri in tram è caduto il libro.": "Тій старій пані на розі вулиці вчора в трамваї впала книжка.",
 "La frase inizia col dativo: a chi? Quello che cade è il soggetto.": "Речення починається з давального: кому? Те, що впало, підмет.",
 "Non capisco perché a mio fratello piaccia sempre così tanto il lavoro.": "Не розумію, чому мого брата так захоплює робота.",
 "Bavit: la persona è all'accusativo, ciò che diverte è il soggetto.": "Bavit: особа в знахідному, а те, що захоплює, підмет.",
 "Senza quel vecchio ma ancora affidabile tram non arriverei al lavoro.": "Без того старого, але досі надійного трамвая я не дістався б на роботу.",
 "Bez è lontano, ma comanda ancora: genitivo. Tramvaj in ceco è femminile.": "Bez далеко, але досі керує відмінком: родовий. Tramvaj у чеській жіночого роду.",
 "Accanto a quel vecchio cinema, chiuso da tempo, hanno costruito un nuovo hotel.": "Поруч із тим старим, давно закритим кінотеатром збудували новий готель.",
 "Vedle comanda tutto il gruppo, fino al nome: genitivo.": "Vedle керує всією групою аж до іменника: родовий.",
 "Invece di quel ristorante caro e, secondo tutte le recensioni, del tutto inutile siamo andati al pub.": "Замість того дорогого й, за всіма відгуками, зовсім непотрібного ресторану ми пішли до пабу.",
 "Místo + genitivo. Podle všech recenzí è solo un inciso.": "Místo + родовий. Podle všech recenzí лише вставка.",
 "Ieri sera tornando a casa hai notato quel cagnolino un po' triste?": "Ти помітила вчора ввечері дорогою додому того маленького, трохи сумного пса?",
 "Všimnout si vuole il genitivo, senza preposizione. E pes perde la e: psa.": "Všimnout si вимагає родового. А pes втрачає e: psa.",
 "La nostra famiglia stima moltissimo da tanti anni quel vecchio dottore.": "Наша родина вже багато років надзвичайно поважає того старого лікаря.",
 "Vážit si + genitivo, non dativo: quel si inganna.": "Vážit si + родовий, а не давальний: si вводить в оману.",
 "Quest'anno parteciperò per la prima volta a quell'esame di stato difficilissimo.": "Цього року я вперше візьму участь у тому найважчому державному іспиті.",
 "Zúčastnit se + genitivo, senza na.": "Zúčastnit se + родовий, без na.",
 "A parte quel lungo e sgradevolissimo temporale abbiamo avuto una bella vacanza.": "Окрім тієї довгої й дуже неприємної грози, ми мали чудову відпустку.",
 "Kromě + genitivo: a parte.": "Kromě + родовий: окрім.",
 "Nonostante tutto quello che dicono di lui al lavoro, credo ancora al capo.": "Попри все, що про нього кажуть на роботі, я й досі вірю шефові.",
 "Il verbo è in fondo e decide lui: věřit + dativo.": "Дієслово в кінці й вирішує воно: věřit + давальний.",
 "Nonostante quella pioggia terribile, durata tutto il giorno, siamo andati in gita.": "Попри той жахливий дощ, що тривав цілий день, ми пішли на прогулянку.",
 "Navzdory + dativo. Déšť cambia radice: dešti.": "Navzdory + давальний. Déšť змінює основу: dešti.",
 "Di fronte a quel grande hotel, appena ristrutturato, abita mia sorella.": "Навпроти того великого, нещодавно відремонтованого готелю живе моя сестра.",
 "Naproti + dativo, anche con due aggettivi in mezzo.": "Naproti + давальний, навіть із двома прикметниками посередині.",
 "Ogni sabato pomeriggio dedico ore intere alla mia vecchia nonna.": "Щосуботи після обіду я цілі години присвячую моїй старій бабусі.",
 "Věnovat se + dativo: a chi mi dedico?": "Věnovat se + давальний: кому?",
 "I ragazzi dopo la scuola ridono sempre di quel nuovo insegnante.": "Хлопці після школи весь час сміються з того нового вчителя.",
 "Smát se + dativo: in italiano si dice «ridere di».": "Smát se + давальний: в українській тут інша конструкція.",
 "Quella bella casa vicino al bosco, che hanno venduto così a lungo, ora appartiene al vicino.": "Той гарний будинок біля лісу, який так довго продавали, тепер належить сусідові.",
 "Patřit + dativo: a chi appartiene?": "Patřit + давальний: кому?",
 "Quando sono arrivato a casa, ho messo la borsa dritta sul tavolo.": "Коли я прийшов додому, поклав сумку просто на стіл.",
 "Trabocchetto: položit è movimento, quindi na + accusativo, non locativo.": "Пастка: položit це рух, тому na + знахідний, а не місцевий.",
 "Il gatto si è arrampicato fino in cima all'albero e non voleva scendere.": "Кішка вилізла на самий верх дерева й не хотіла злазити.",
 "Vylézt è movimento verso l'alto: na + accusativo.": "Vylézt це рух угору: na + знахідний.",
 "La bici l'ho solo appoggiata a quel vecchio muro davanti al negozio.": "Велосипед я лише притулив до тієї старої стіни перед магазином.",
 "O ha due casi: opřít o vuole l'accusativo; mluvit o il locativo.": "O має два відмінки: opřít o + знахідний, mluvit o + місцевий.",
 "In quell'ufficio mi hanno chiesto solo del contratto.": "У тій установі мене питали лише про договір.",
 "Ptát se na + accusativo. Na tom úřadě è un'altra cosa: locativo di luogo.": "Ptát se na + знахідний. Na tom úřadě це інше: місце, місцевий.",
 "Nessuno della nostra famiglia si è mai interessato molto al mio lavoro.": "Ніхто з нашої родини ніколи особливо не цікавився моєю роботою.",
 "Zajímat se o + accusativo. Moji (con la i corta) è il segnale.": "Zajímat se o + знахідний. Сигнал тут moji.",
 "Quel vecchio libro di cui mi hai parlato alla fine l'ho trovato in biblioteca.": "Ту стару книжку, про яку ти мені розповідав, я зрештою знайшов у бібліотеці.",
 "Trabocchetto: o které riguarda solo la frase interna. Il verbo vero è našel: accusativo.": "Пастка: o které стосується лише підрядного речення. Головне дієслово našel: знахідний.",
 "Mi scusi, dottoressa, ancora una domanda, per favore.": "Вибачте, пані лікарко, ще одне запитання, будь ласка.",
 "Ti rivolgi a lei: paní non cambia, doktorka diventa doktorko.": "Ти звертаєшся до неї: paní не змінюється, doktorka стає doktorko.",
 "Egregio signor Novák, Le comunichiamo con piacere che è stato accettato.": "Шановний пане Новак, раді повідомити Вам, що Вас прийнято.",
 "Trabocchetto: vážený resta uguale, ma pan e il cognome vanno al vocativo.": "Пастка: vážený не змінюється, а pan і прізвище в кличному.",
 "Aspettami, Tomáš, vengo con te!": "Зачекай на мене, Томашу, я йду з тобою!",
 "Nomi in -š: il vocativo prende -i, Tomáši.": "Імена на -š: кличний має -i, Tomáši.",
 "Abbiamo cercato le chiavi ovunque, e invece erano sempre state sul tavolo.": "Ми шукали ключі всюди, а вони весь час лежали на столі.",
 "Ležet è uno stato: na + locativo. Hledali inganna, ma non comanda qui.": "Ležet це стан: na + місцевий. Hledali вводить в оману, але тут не вирішує.",
 "Il gatto è rimasto tutto il pomeriggio sul tetto a guardare giù.": "Кішка цілий день сиділа на даху й дивилася вниз.",
 "Sedět: nessun movimento, na + locativo. Ch diventa š: střeše.": "Sedět: без руху, na + місцевий. Ch стає š: střeše.",
 "Dopo quel lungo e stancantissimo viaggio ci siamo addormentati subito.": "Після тієї довгої й страшенно виснажливої подорожі ми одразу заснули.",
 "Po comanda il locativo, anche da lontano.": "Po керує місцевим навіть здалеку.",
 "In quella vecchia casa, ma ben restaurata, abitano solo studenti.": "У тому старому, але гарно відремонтованому будинку живуть лише студенти.",
 "v + locativo, stato in luogo. Dům cambia: domě.": "v + місцевий, де? Dům змінюється: domě.",
 "Di quell'incidente di ieri, per fortuna non grave, hanno scritto anche sui giornali.": "Про ту вчорашню, на щастя, не надто серйозну аварію писали й у газетах.",
 "Psát o + locativo. L'inciso naštěstí allontana solo il nome.": "Psát o + місцевий. Вставка naštěstí лише віддаляє іменник.",
 "Da quando abito a Praga, ogni giorno mi manca la mamma.": "Відколи я живу в Празі, щодня сумую за мамою.",
 "Stýskat se po + locativo: in italiano invece «mi manca».": "Stýskat se po + місцевий: в українській «сумувати за».",
 "Fra quella vecchia casa e il nuovo hotel passa una stradina.": "Між тим старим будинком і новим готелем веде вузька дорога.",
 "Mezi + strumentale, per entrambi i nomi: nessun movimento.": "Mezi + орудний для обох іменників: без руху.",
 "Dietro quel grande castello, abbandonato da tempo, comincia il bosco.": "За тим великим, давно покинутим замком починається ліс.",
 "za + strumentale: il bosco non si muove, sta lì.": "za + орудний: ліс не рухається, він там.",
 "Con quella mia sorella maggiore, molto più intelligente, non litigo mai.": "З тією моєю старшою й набагато розумнішою сестрою я ніколи не сварюся.",
 "s + strumentale. O dost è un altro «o», non comanda il nome.": "s + орудний. O dost це інше o, іменником не керує.",
 "Prima di quell'esame importante e, a sentire tutti, difficilissimo non ho dormito per niente.": "Перед тим важливим і, за словами всіх, страшенно важким іспитом я зовсім не спав.",
 "před + strumentale, anche per il tempo. Podle všech è un inciso.": "před + орудний і в часовому значенні. Podle všech це вставка.",
 "Mio fratello, dopo lunghi studi, è finalmente diventato dottore.": "Мій брат після довгого навчання нарешті став лікарем.",
 "Stát se + strumentale. Po dlouhém studiu è un'altra parte della frase.": "Stát se + орудний. Po dlouhém studiu це інша частина речення.",
 "Tutta la mattina in ufficio mi sono occupato solo di quel nuovo contratto.": "Цілий ранок в установі я займався лише тим новим договором.",
 "Zabývat se + strumentale, senza preposizione.": "Zabývat se + орудний, без прийменника.",
 "Livello": "Рівень",
 "Semplice: frasi brevi, singolare e plurale": "Легкий: короткі речення, однина й множина",
 "Medio: aggettivi, verbi e due spazi": "Середній: прикметники, дієслова й два пропуски",
 "Difficile: più spazi, frasi lunghe e trabocchetti": "Складний: кілька пропусків, довгі речення й пастки"
});

const CASES = {
  1: { name: 'Nominativo', q: 'kdo? co?' },
  2: { name: 'Genitivo', q: 'koho? čeho?' },
  3: { name: 'Dativo', q: 'komu? čemu?' },
  4: { name: 'Accusativo', q: 'koho? co?' },
  5: { name: 'Vocativo', q: 'per chiamare qualcuno' },
  6: { name: 'Locativo', q: 'o kom? o čem?' },
  7: { name: 'Strumentale', q: 'kým? čím?' }
};

/* Declinazioni al singolare: 1 nom, 2 gen, 3 dat, 4 acc, 5 voc, 6 loc, 7 str. "-" = non usato. */
const NOUNS = Object.fromEntries(`žena ženy ženě ženu ženo ženě ženou
škola školy škole školu - škole školou
kniha knihy knize knihu - knize knihou
maminka maminky mamince maminku maminko mamince maminkou
sestra sestry sestře sestru sestro sestře sestrou
kamarádka kamarádky kamarádce kamarádku kamarádko kamarádce kamarádkou
káva kávy kávě kávu - kávě kávou
voda vody vodě vodu - vodě vodou
pošta pošty poště poštu - poště poštou
Praha Prahy Praze Prahu - Praze Prahou
restaurace restaurace restauraci restauraci - restauraci restaurací
ulice ulice ulici ulici - ulici ulicí
kancelář kanceláře kanceláři kancelář - kanceláři kanceláří
Petr Petra Petrovi Petra Petře Petrovi Petrem
bratr bratra bratrovi bratra bratře bratrovi bratrem
kamarád kamaráda kamarádovi kamaráda kamaráde kamarádovi kamarádem
doktor doktora doktorovi doktora doktore doktorovi doktorem
učitel učitele učiteli učitele učiteli učiteli učitelem
syn syna synovi syna synu synovi synem
dědeček dědečka dědečkovi dědečka dědečku dědečkovi dědečkem
pes psa psovi psa pse psovi psem
hrad hradu hradu hrad - hradě hradem
obchod obchodu obchodu obchod - obchodě obchodem
stůl stolu stolu stůl - stole stolem
dům domu domu dům - domě domem
vlak vlaku vlaku vlak - vlaku vlakem
autobus autobusu autobusu autobus - autobusu autobusem
park parku parku park - parku parkem
hotel hotelu hotelu hotel - hotelu hotelem
počítač počítače počítači počítač - počítači počítačem
město města městu město - městě městem
auto auta autu auto - autě autem
kino kina kinu kino - kině kinem
divadlo divadla divadlu divadlo - divadle divadlem
mléko mléka mléku mléko - mléce mlékem`.split('\n').map(line => {
  const forms = line.split(' ');
  return [forms[0], forms];
}));

/* Forme con l'aggettivo, per i livelli medio e difficile. */
for (const line of `hlava;hlavy;hlavě;hlavu;-;hlavě;hlavou
nehoda;nehody;nehodě;nehodu;-;nehodě;nehodou
zkouška;zkoušky;zkoušce;zkoušku;-;zkoušce;zkouškou
práce;práce;práci;práci;-;práci;prací
soused;souseda;sousedovi;souseda;sousede;sousedovi;sousedem
šéf;šéfa;šéfovi;šéfa;šéfe;šéfovi;šéfem
pan Novák;pana Nováka;panu Novákovi;pana Nováka;pane Nováku;panu Novákovi;panem Novákem
paní doktorka;paní doktorky;paní doktorce;paní doktorku;paní doktorko;paní doktorce;paní doktorkou
tramvaj;tramvaje;tramvaji;tramvaj;-;tramvaji;tramvají
zeď;zdi;zdi;zeď;-;zdi;zdí
strom;stromu;stromu;strom;-;stromě;stromem
střecha;střechy;střeše;střechu;-;střeše;střechou
déšť;deště;dešti;déšť;-;dešti;deštěm
bouřka;bouřky;bouřce;bouřku;-;bouřce;bouřkou
cesta;cesty;cestě;cestu;-;cestě;cestou
smlouva;smlouvy;smlouvě;smlouvu;-;smlouvě;smlouvou
babička;babičky;babičce;babičku;babičko;babičce;babičkou
Tomáš;Tomáše;Tomášovi;Tomáše;Tomáši;Tomášovi;Tomášem
starý dům;starého domu;starému domu;starý dům;-;starém domě;starým domem
nová škola;nové školy;nové škole;novou školu;-;nové škole;novou školou
malé město;malého města;malému městu;malé město;-;malém městě;malým městem
drahá restaurace;drahé restaurace;drahé restauraci;drahou restauraci;-;drahé restauraci;drahou restaurací
mladší bratr;mladšího bratra;mladšímu bratrovi;mladšího bratra;mladší bratře;mladším bratrovi;mladším bratrem
starší sestra;starší sestry;starší sestře;starší sestru;starší sestro;starší sestře;starší sestrou
nový kolega;nového kolegy;novému kolegovi;nového kolegu;nový kolego;novém kolegovi;novým kolegou
dobrý kamarád;dobrého kamaráda;dobrému kamarádovi;dobrého kamaráda;dobrý kamaráde;dobrém kamarádovi;dobrým kamarádem
milá babička;milé babičky;milé babičce;milou babičku;milá babičko;milé babičce;milou babičkou
velké auto;velkého auta;velkému autu;velké auto;-;velkém autě;velkým autem
dlouhá cesta;dlouhé cesty;dlouhé cestě;dlouhou cestu;-;dlouhé cestě;dlouhou cestou
těžká zkouška;těžké zkoušky;těžké zkoušce;těžkou zkoušku;-;těžké zkoušce;těžkou zkouškou
naše maminka;naší maminky;naší mamince;naši maminku;-;naší mamince;naší maminkou
ta stará kniha;té staré knihy;té staré knize;tu starou knihu;-;té staré knize;tou starou knihou
to staré divadlo;toho starého divadla;tomu starému divadlu;to staré divadlo;-;tom starém divadle;tím starým divadlem`.split('\n')) {
  const forms = line.split(';');
  NOUNS[forms[0]] = forms;
}

/* frase|nome|caso|traduzione|perché: livello semplice */
const ITEMS = `To je moje ___.|škola|1|Questa è la mia scuola.|Dopo "to je" il nome sta al nominativo: è il soggetto.
Kde je ___?|pošta|1|Dov'è la posta?|"Kde je…?": ciò che cerchi è il soggetto, quindi nominativo.
Tady je ___.|kniha|1|Ecco il libro.|Il libro è il soggetto della frase: nominativo.
Moje ___ je doma.|sestra|1|Mia sorella è a casa.|Chi è a casa? Il soggetto sta al nominativo.
To je ___.|auto|1|Questa è un'auto.|Dopo "to je" il nome sta al nominativo.
Jdu do ___.|škola|2|Vado a scuola.|do + genitivo: movimento verso l'interno di un luogo.
Jedu do ___.|Praha|2|Vado a Praga.|do + genitivo: con le città si usa do.
Večer jdu do ___.|kino|2|Stasera vado al cinema.|do + genitivo: movimento verso un luogo chiuso.
Jdeme do ___.|divadlo|2|Andiamo a teatro.|do + genitivo: movimento verso un luogo chiuso.
Vracím se z ___.|obchod|2|Torno dal negozio.|z + genitivo: provenienza da un luogo.
Jdu ze ___.|škola|2|Vengo via da scuola.|z/ze + genitivo: ze davanti a š per facilitare la pronuncia.
Jsem z ___.|Praha|2|Sono di Praga.|z + genitivo: indica la provenienza.
Bydlím u ___.|kamarád|2|Abito da un amico.|u + genitivo: presso una persona o vicino a un luogo.
Sejdeme se u ___.|pošta|2|Ci vediamo vicino alla posta.|u + genitivo: vicino a un luogo.
Kávu piju bez ___.|mléko|2|Bevo il caffè senza latte.|bez + genitivo: "senza".
Nemůžu žít bez ___.|káva|2|Non posso vivere senza caffè.|bez + genitivo: "senza".
Stojím vedle ___.|sestra|2|Sono accanto a mia sorella.|vedle + genitivo: "accanto a".
Bojím se ___.|pes|2|Ho paura del cane.|bát se + genitivo: si ha paura "di" qualcosa.
Mám sklenici ___.|voda|2|Ho un bicchiere d'acqua.|Quantità o contenitore + genitivo: un bicchiere di…
Mám dopis od ___.|doktor|2|Ho una lettera del dottore.|od + genitivo: da parte di qualcuno.
Ten dárek je od ___.|maminka|2|Questo regalo è della mamma.|od + genitivo: da parte di qualcuno.
Jdu k ___.|doktor|3|Vado dal dottore.|k + dativo: movimento verso una persona.
Jedu ke ___.|kamarád|3|Vado da un amico.|k/ke + dativo: ke davanti a k per facilitare la pronuncia.
Jdu ke ___.|stůl|3|Vado verso il tavolo.|k/ke + dativo: ke davanti a s per facilitare la pronuncia.
Telefonuju ___.|maminka|3|Telefono alla mamma.|telefonovat + dativo: si telefona "a" qualcuno.
Pomáhám ___.|sestra|3|Aiuto mia sorella.|pomáhat + dativo: in ceco si aiuta "a" qualcuno.
Dám ___ dárek.|bratr|3|Darò un regalo a mio fratello.|dát + dativo: chi riceve qualcosa sta al dativo.
Dávám ___ knihu.|syn|3|Do un libro a mio figlio.|dávat + dativo: chi riceve qualcosa sta al dativo.
Kupuju ___ květiny.|žena|3|Compro dei fiori a mia moglie.|Chi riceve qualcosa sta al dativo.
Rozumím ___.|učitel|3|Capisco l'insegnante.|rozumět + dativo: diverso dall'italiano.
Věřím ___.|kamarádka|3|Credo alla mia amica.|věřit + dativo: si crede "a" qualcuno.
Díky ___ jsem tady.|sestra|3|Grazie a mia sorella sono qui.|díky + dativo: "grazie a".
Bydlím naproti ___.|škola|3|Abito di fronte alla scuola.|naproti + dativo: "di fronte a".
Kvůli ___ přijdu pozdě.|autobus|3|Arriverò tardi per colpa dell'autobus.|kvůli + dativo: "a causa di".
To auto se líbí ___.|Petr|3|Quell'auto piace a Petr.|líbit se + dativo: come in italiano, piace "a" qualcuno.
Petr má rád ___.|káva|4|A Petr piace il caffè.|mít rád + accusativo: l'oggetto diretto.
Každé ráno piju ___.|voda|4|Ogni mattina bevo acqua.|Oggetto diretto del verbo: accusativo.
Vidím ___.|pes|4|Vedo il cane.|Oggetto diretto. I maschili animati fanno l'accusativo in -a.
Znám ___.|Petr|4|Conosco Petr.|Oggetto diretto. I maschili animati fanno l'accusativo in -a.
Hledám ___.|kniha|4|Cerco il libro.|Oggetto diretto: i femminili in -a fanno -u.
Mám ___.|sestra|4|Ho una sorella.|mít + accusativo: oggetto diretto.
Miluju ___.|Praha|4|Amo Praga.|Oggetto diretto: i femminili in -a fanno -u.
Kupuju ___.|auto|4|Compro un'auto.|Oggetto diretto: i neutri restano uguali al nominativo.
Potřebuju ___.|počítač|4|Ho bisogno di un computer.|potřebovat + accusativo; i maschili inanimati restano uguali.
Jdu na ___.|pošta|4|Vado alla posta.|na + accusativo: con il movimento si usa l'accusativo.
Jedeme na ___.|hrad|4|Andiamo al castello.|na + accusativo: movimento verso un luogo.
Čekám na ___.|autobus|4|Aspetto l'autobus.|čekat na + accusativo.
Těším se na ___.|kamarádka|4|Non vedo l'ora di vedere la mia amica.|těšit se na + accusativo.
Ten dárek je pro ___.|maminka|4|Questo regalo è per la mamma.|pro + accusativo: "per".
Jdu přes ___.|park|4|Attraverso il parco.|přes + accusativo: "attraverso".
Ahoj, ___!|Petr|5|Ciao, Petr!|Quando chiami qualcuno si usa il vocativo.
Ahoj, ___!|bratr|5|Ciao, fratello!|Vocativo: bratr diventa bratře, come Petr diventa Petře.
Ahoj, ___!|kamarád|5|Ciao, amico!|Vocativo: i maschili duri fanno spesso -e.
Ahoj, ___!|kamarádka|5|Ciao, amica!|Vocativo: i femminili in -a fanno -o.
Děkuju, ___!|maminka|5|Grazie, mamma!|Vocativo: i femminili in -a fanno -o.
Děkuju, ___!|sestra|5|Grazie, sorella!|Vocativo: i femminili in -a fanno -o.
Dobrou noc, ___!|dědeček|5|Buonanotte, nonno!|Vocativo: i nomi in -ek fanno -ku.
Dobrý den, pane ___!|doktor|5|Buongiorno, signor dottore!|Vocativo: anche il titolo dopo pane si declina.
Pojď sem, ___!|syn|5|Vieni qui, figlio!|Vocativo: syn fa synu.
Bydlím v ___.|Praha|6|Abito a Praga.|v + locativo: stato in luogo.
Jsem ve ___.|škola|6|Sono a scuola.|v/ve + locativo: stato in luogo.
Sedíme v ___.|kino|6|Siamo seduti al cinema.|v + locativo: stato in luogo.
Pracuju v ___.|restaurace|6|Lavoro in un ristorante.|v + locativo: stato in luogo.
Pracuju v ___.|kancelář|6|Lavoro in ufficio.|v + locativo: stato in luogo.
Spím v ___.|hotel|6|Dormo in hotel.|v + locativo: stato in luogo.
Jsme ve ___.|vlak|6|Siamo in treno.|v/ve + locativo: stato in luogo.
Jsme v ___.|park|6|Siamo nel parco.|v + locativo: stato in luogo.
Ve ___ je hodně lidí.|město|6|In città c'è molta gente.|v/ve + locativo: stato in luogo.
Jsem na ___.|pošta|6|Sono alla posta.|na + locativo: senza movimento si usa il locativo.
Kniha je na ___.|stůl|6|Il libro è sul tavolo.|na + locativo: stato in luogo, sopra qualcosa.
Stojím na ___.|ulice|6|Sto in strada.|na + locativo: senza movimento si usa il locativo.
Mluvíme o ___.|Petr|6|Parliamo di Petr.|o + locativo: l'argomento di cui si parla.
Čtu knihu o ___.|pes|6|Leggo un libro sul cane.|o + locativo: l'argomento di cui si parla.
Po ___ jdu domů.|škola|6|Dopo la scuola vado a casa.|po + locativo: "dopo".
Jdu do kina s ___.|bratr|7|Vado al cinema con mio fratello.|s + strumentale: "insieme a".
Mluvím se ___.|sestra|7|Parlo con mia sorella.|s/se + strumentale: se davanti a s per facilitare la pronuncia.
Bydlím s ___.|kamarádka|7|Abito con un'amica.|s + strumentale: "insieme a".
Mluvím s ___.|učitel|7|Parlo con l'insegnante.|s + strumentale: "insieme a".
Se ___ chodím do parku.|pes|7|Con il cane vado al parco.|s/se + strumentale: "insieme a".
Piju kávu s ___.|mléko|7|Bevo il caffè con il latte.|s + strumentale: "con".
Jedu ___.|vlak|7|Viaggio in treno.|Mezzo di trasporto senza preposizione: strumentale.
Jedu ___.|autobus|7|Viaggio in autobus.|Mezzo di trasporto senza preposizione: strumentale.
Jedu ___ do práce.|auto|7|Vado al lavoro in auto.|Mezzo di trasporto senza preposizione: strumentale.
Před ___ stojí auto.|dům|7|Davanti alla casa c'è un'auto.|před + strumentale: senza movimento, "davanti a".
Za ___ je park.|dům|7|Dietro la casa c'è un parco.|za + strumentale: senza movimento, "dietro".
Kočka je pod ___.|stůl|7|Il gatto è sotto il tavolo.|pod + strumentale: senza movimento, "sotto".
Nad ___ je lampa.|stůl|7|Sopra il tavolo c'è una lampada.|nad + strumentale: "sopra".
Sejdeme se před ___.|divadlo|7|Ci vediamo davanti al teatro.|před + strumentale: senza movimento, "davanti a".
To je ___.|hrad|1|Questo è un castello.|Dopo "to je" il nome sta al nominativo.
To je ___.|učitel|1|Questo è l'insegnante.|Dopo "to je" il nome sta al nominativo.
Jdu do ___.|obchod|2|Vado al negozio.|do + genitivo: movimento verso l'interno di un luogo.
Jedu do ___.|hotel|2|Vado in albergo.|do + genitivo: movimento verso l'interno di un luogo.
Vracím se z ___.|divadlo|2|Torno dal teatro.|z + genitivo: provenienza da un luogo.
Jsem tady bez ___.|bratr|2|Sono qui senza mio fratello.|bez + genitivo: "senza".
Jdu k ___.|dědeček|3|Vado dal nonno.|k + dativo: movimento verso una persona.
Pomáhám ___.|maminka|3|Aiuto la mamma.|pomáhat + dativo: in ceco si aiuta "a" qualcuno.
Dám ___ dárek.|sestra|3|Darò un regalo a mia sorella.|dát + dativo: chi riceve qualcosa sta al dativo.
Telefonuju ___.|doktor|3|Telefono al dottore.|telefonovat + dativo: si telefona "a" qualcuno.
Vidím ___.|kamarádka|4|Vedo la mia amica.|Oggetto diretto: i femminili in -a fanno -u.
Znám ___.|doktor|4|Conosco il dottore.|Oggetto diretto. I maschili animati fanno l'accusativo in -a.
Čekám na ___.|Petr|4|Aspetto Petr.|čekat na + accusativo.
Ten dárek je pro ___.|bratr|4|Questo regalo è per mio fratello.|pro + accusativo: "per".
Dobrý den, pane ___!|učitel|5|Buongiorno, signor maestro!|Vocativo: anche il titolo dopo pane si declina.
Pojď sem, ___!|pes|5|Vieni qui, cane!|Quando chiami qualcuno si usa il vocativo.
Jsem v ___.|obchod|6|Sono nel negozio.|v + locativo: stato in luogo.
Sedím v ___.|auto|6|Sono seduto in macchina.|v + locativo: stato in luogo.
Mluvíme o ___.|škola|6|Parliamo della scuola.|o + locativo: l'argomento di cui si parla.
Jdu na procházku s ___.|dědeček|7|Vado a passeggio con il nonno.|s + strumentale: "insieme a".
Kočka spí pod ___.|auto|7|Il gatto dorme sotto la macchina.|pod + strumentale: senza movimento, "sotto".`
  .split('\n').map((line, id) => {
    const [text, noun, c, trans, why] = line.split('|');
    return { id, lvl: 1, text, noun, c: Number(c), trans, why, answer: NOUNS[noun][Number(c) - 1] };
  });

/* Livelli 2 e 3: frasi più lunghe, aggettivi, parole lontane e trabocchetti. */
const LONG_ITEMS = [
 {
  "lvl": 2,
  "text": "___ dnes vaří polévku z čerstvé zeleniny.",
  "noun": "naše maminka",
  "c": 1,
  "trans": "La nostra mamma oggi cucina una minestra di verdure fresche.",
  "why": "Chi vaří? Il soggetto sta al nominativo."
 },
 {
  "lvl": 2,
  "text": "Včera večer k nám přišel ___.",
  "noun": "dobrý kamarád",
  "c": 1,
  "trans": "Ieri sera è venuto da noi un buon amico.",
  "why": "Il soggetto può stare in fondo: chi è venuto? Nominativo."
 },
 {
  "lvl": 2,
  "text": "Na konci naší ulice stojí ___.",
  "noun": "starý dům",
  "c": 1,
  "trans": "In fondo alla nostra strada c'è una vecchia casa.",
  "why": "Na konci ulice è il luogo; chi stojí è il soggetto."
 },
 {
  "lvl": 2,
  "text": "Mému bratrovi se nejvíc líbí ___.",
  "noun": "nová škola",
  "c": 1,
  "trans": "A mio fratello piace soprattutto la scuola nuova.",
  "why": "Con líbit se la cosa che piace è il soggetto; la persona è al dativo."
 },
 {
  "lvl": 2,
  "text": "Po obědě půjdeme do ___ na náměstí.",
  "noun": "drahá restaurace",
  "c": 2,
  "trans": "Dopo pranzo andiamo nel ristorante caro in piazza.",
  "why": "do + genitivo: anche l'aggettivo prende il genitivo, drahé."
 },
 {
  "lvl": 2,
  "text": "Každé léto jezdíme do ___ u moře.",
  "noun": "malé město",
  "c": 2,
  "trans": "Ogni estate andiamo in una cittadina sul mare.",
  "why": "do + genitivo: malé město diventa malého města."
 },
 {
  "lvl": 2,
  "text": "Bez ___ bych tu zkoušku neudělal.",
  "noun": "dobrý kamarád",
  "c": 2,
  "trans": "Senza un buon amico non avrei passato quell'esame.",
  "why": "bez + genitivo."
 },
 {
  "lvl": 2,
  "text": "Vedle ___ je malá pekárna.",
  "noun": "starý dům",
  "c": 2,
  "trans": "Accanto alla vecchia casa c'è una piccola panetteria.",
  "why": "vedle + genitivo: attenzione, in italiano si dice «accanto a»."
 },
 {
  "lvl": 2,
  "text": "Během ___ jsme si hodně povídali.",
  "noun": "dlouhá cesta",
  "c": 2,
  "trans": "Durante il lungo viaggio abbiamo chiacchierato molto.",
  "why": "během + genitivo: durante."
 },
 {
  "lvl": 2,
  "text": "Ten dárek jsem dostal od ___.",
  "noun": "starší sestra",
  "c": 2,
  "trans": "Quel regalo l'ho ricevuto dalla sorella maggiore.",
  "why": "od + genitivo. Starší ha la stessa forma in molti casi: guarda il nome."
 },
 {
  "lvl": 2,
  "text": "Bojím se ___, která nás čeká v pátek.",
  "noun": "těžká zkouška",
  "c": 2,
  "trans": "Ho paura dell'esame difficile che ci aspetta venerdì.",
  "why": "Bát se vuole il genitivo, senza preposizione."
 },
 {
  "lvl": 2,
  "text": "Zítra musím zavolat ___, má narozeniny.",
  "noun": "naše maminka",
  "c": 3,
  "trans": "Domani devo chiamare la nostra mamma, è il suo compleanno.",
  "why": "Volat vuole il dativo: a chi? In italiano invece «chiamare qualcuno»."
 },
 {
  "lvl": 2,
  "text": "Každý den pomáhám ___ s úkoly.",
  "noun": "mladší bratr",
  "c": 3,
  "trans": "Ogni giorno aiuto il fratello minore con i compiti.",
  "why": "Pomáhat vuole il dativo, non l'accusativo come in italiano."
 },
 {
  "lvl": 2,
  "text": "Pomalu se blížíme k ___.",
  "noun": "starý dům",
  "c": 3,
  "trans": "Ci avviciniamo piano alla vecchia casa.",
  "why": "k + dativo: movimento verso qualcosa."
 },
 {
  "lvl": 2,
  "text": "Díky ___ jsme se cestou neztratili.",
  "noun": "dobrý kamarád",
  "c": 3,
  "trans": "Grazie a un buon amico non ci siamo persi per strada.",
  "why": "díky + dativo: grazie a."
 },
 {
  "lvl": 2,
  "text": "Kvůli ___ jsme přijeli velmi pozdě.",
  "noun": "dlouhá cesta",
  "c": 3,
  "trans": "A causa del lungo viaggio siamo arrivati molto tardi.",
  "why": "kvůli + dativo: a causa di."
 },
 {
  "lvl": 2,
  "text": "Naproti ___ je malý park.",
  "noun": "to staré divadlo",
  "c": 3,
  "trans": "Di fronte al vecchio teatro c'è un parchetto.",
  "why": "naproti + dativo: di fronte a."
 },
 {
  "lvl": 2,
  "text": "Pro ___ jsem koupil květiny.",
  "noun": "milá babička",
  "c": 4,
  "trans": "Per la cara nonna ho comprato dei fiori.",
  "why": "pro + accusativo: milá babička diventa milou babičku."
 },
 {
  "lvl": 2,
  "text": "Včera jsem na chodbě potkal ___.",
  "noun": "nový kolega",
  "c": 4,
  "trans": "Ieri nel corridoio ho incontrato il nuovo collega.",
  "why": "Kolega è maschile ma finisce in -a: all'accusativo nového kolegu."
 },
 {
  "lvl": 2,
  "text": "Každý večer čtu ___.",
  "noun": "ta stará kniha",
  "c": 4,
  "trans": "Ogni sera leggo quel vecchio libro.",
  "why": "Číst + accusativo: che cosa leggo?"
 },
 {
  "lvl": 2,
  "text": "Moc se těším na ___ do Itálie.",
  "noun": "dlouhá cesta",
  "c": 4,
  "trans": "Non vedo l'ora del lungo viaggio in Italia.",
  "why": "Těšit se na + accusativo."
 },
 {
  "lvl": 2,
  "text": "Večer často myslím na ___.",
  "noun": "naše maminka",
  "c": 4,
  "trans": "La sera penso spesso alla nostra mamma.",
  "why": "Myslet na + accusativo. Attenzione: naši (accusativo) e naší (altri casi)."
 },
 {
  "lvl": 2,
  "text": "Starám se o ___, když je nemocná.",
  "noun": "milá babička",
  "c": 4,
  "trans": "Mi occupo della cara nonna quando è malata.",
  "why": "Starat se o + accusativo, non locativo."
 },
 {
  "lvl": 2,
  "text": "___, děkuju ti za všechno!",
  "noun": "dobrý kamarád",
  "c": 5,
  "trans": "Caro amico, grazie di tutto!",
  "why": "Ti rivolgi a lui: vocativo. L'aggettivo resta uguale, cambia il nome."
 },
 {
  "lvl": 2,
  "text": "___, přijedu k tobě v neděli.",
  "noun": "milá babička",
  "c": 5,
  "trans": "Cara nonna, vengo da te domenica.",
  "why": "Vocativo: -a diventa -o. L'aggettivo non cambia."
 },
 {
  "lvl": 2,
  "text": "___, můžete mi prosím pomoct?",
  "noun": "pan Novák",
  "c": 5,
  "trans": "Signor Novák, può aiutarmi per favore?",
  "why": "Vocativo: cambiano sia pan sia il cognome: pane Nováku."
 },
 {
  "lvl": 2,
  "text": "Bydlíme v ___ blízko centra.",
  "noun": "starý dům",
  "c": 6,
  "trans": "Abitiamo in una vecchia casa vicino al centro.",
  "why": "v + locativo: stato in luogo."
 },
 {
  "lvl": 2,
  "text": "O ___ se dnes mluví v celé škole.",
  "noun": "nový kolega",
  "c": 6,
  "trans": "Del nuovo collega oggi si parla in tutta la scuola.",
  "why": "Mluvit o + locativo."
 },
 {
  "lvl": 2,
  "text": "Seděli jsme dlouho v ___.",
  "noun": "drahá restaurace",
  "c": 6,
  "trans": "Siamo rimasti a lungo nel ristorante caro.",
  "why": "v + locativo: seděli jsme indica uno stato."
 },
 {
  "lvl": 2,
  "text": "Po ___ jsem byl strašně unavený.",
  "noun": "dlouhá cesta",
  "c": 6,
  "trans": "Dopo il lungo viaggio ero stanchissimo.",
  "why": "po + locativo: dopo."
 },
 {
  "lvl": 2,
  "text": "V ___ není žádné kino.",
  "noun": "malé město",
  "c": 6,
  "trans": "Nella cittadina non c'è nessun cinema.",
  "why": "v + locativo: stato in luogo."
 },
 {
  "lvl": 2,
  "text": "Často přemýšlím o ___.",
  "noun": "starší sestra",
  "c": 6,
  "trans": "Penso spesso alla sorella maggiore.",
  "why": "Přemýšlet o + locativo. Con myslet na invece l'accusativo."
 },
 {
  "lvl": 2,
  "text": "Mluvil jsem s ___ o práci.",
  "noun": "nový kolega",
  "c": 7,
  "trans": "Ho parlato con il nuovo collega del lavoro.",
  "why": "s + strumentale: con."
 },
 {
  "lvl": 2,
  "text": "Na výlet pojedeme ___.",
  "noun": "velké auto",
  "c": 7,
  "trans": "Andremo in gita con la macchina grande.",
  "why": "Il mezzo con cui viaggi: strumentale senza preposizione."
 },
 {
  "lvl": 2,
  "text": "Před ___ čekají lidé na autobus.",
  "noun": "to staré divadlo",
  "c": 7,
  "trans": "Davanti al vecchio teatro la gente aspetta l'autobus.",
  "why": "před + strumentale: nessun movimento."
 },
 {
  "lvl": 2,
  "text": "Za ___ začíná les.",
  "noun": "starý dům",
  "c": 7,
  "trans": "Dietro la vecchia casa comincia il bosco.",
  "why": "za + strumentale: dove si trova? Senza movimento."
 },
 {
  "lvl": 2,
  "text": "Loni se můj bratr stal ___.",
  "noun": "učitel",
  "c": 7,
  "trans": "L'anno scorso mio fratello è diventato insegnante.",
  "why": "Stát se + strumentale: diventare."
 },
 {
  "lvl": 2,
  "text": "Na hory jedu se ___.",
  "noun": "starší sestra",
  "c": 7,
  "trans": "In montagna vado con la sorella maggiore.",
  "why": "se + strumentale: se davanti a s, per la pronuncia."
 },
 {
  "lvl": 3,
  "text": "Po té dlouhé cestě vlakem mě už od včerejšího večera strašně bolí ___.",
  "noun": "hlava",
  "c": 1,
  "trans": "Dopo quel lungo viaggio in treno mi fa malissimo la testa già da ieri sera.",
  "why": "Trabocchetto: la testa è il soggetto, mě è la persona. Bolí mě hlava."
 },
 {
  "lvl": 3,
  "text": "Celé ty dva týdny v horách mi nejvíc chyběla ___.",
  "noun": "káva",
  "c": 1,
  "trans": "In quelle due settimane in montagna mi è mancato soprattutto il caffè.",
  "why": "Trabocchetto: con chybět ciò che manca è il soggetto. Il verbo al femminile lo conferma."
 },
 {
  "lvl": 3,
  "text": "Včera jsem v obchodě, o kterém mi pořád vyprávěla ___, koupil boty.",
  "noun": "sestra",
  "c": 1,
  "trans": "Ieri nel negozio di cui mi parlava sempre mia sorella ho comprato delle scarpe.",
  "why": "La frase con kterém ha un suo soggetto: chi raccontava? Nominativo."
 },
 {
  "lvl": 3,
  "text": "Tu knihu, o kterou jsi mě tolik prosil, ti zítra přinese ___.",
  "noun": "bratr",
  "c": 1,
  "trans": "Quel libro che mi hai tanto chiesto te lo porterà domani mio fratello.",
  "why": "L'oggetto è in testa alla frase e il soggetto in fondo: chi porterà? Nominativo."
 },
 {
  "lvl": 3,
  "text": "Té staré paní na rohu ulice včera v tramvaji spadla ___.",
  "noun": "kniha",
  "c": 1,
  "trans": "A quella vecchia signora all'angolo della strada ieri in tram è caduto il libro.",
  "why": "La frase inizia col dativo: a chi? Quello che cade è il soggetto."
 },
 {
  "lvl": 3,
  "text": "Nechápu, proč mého bratra pořád tolik baví ___.",
  "noun": "práce",
  "c": 1,
  "trans": "Non capisco perché a mio fratello piaccia sempre così tanto il lavoro.",
  "why": "Bavit: la persona è all'accusativo, ciò che diverte è il soggetto."
 },
 {
  "lvl": 3,
  "text": "Bez té staré, ale pořád docela spolehlivé ___ bych se do práce nedostal.",
  "noun": "tramvaj",
  "c": 2,
  "trans": "Senza quel vecchio ma ancora affidabile tram non arriverei al lavoro.",
  "why": "Bez è lontano, ma comanda ancora: genitivo. Tramvaj in ceco è femminile."
 },
 {
  "lvl": 3,
  "text": "Vedle toho starého, už dávno zavřeného ___ postavili nový hotel.",
  "noun": "kino",
  "c": 2,
  "trans": "Accanto a quel vecchio cinema, chiuso da tempo, hanno costruito un nuovo hotel.",
  "why": "Vedle comanda tutto il gruppo, fino al nome: genitivo."
 },
 {
  "lvl": 3,
  "text": "Místo té drahé a podle všech recenzí úplně zbytečné ___ jsme šli do hospody.",
  "noun": "restaurace",
  "c": 2,
  "trans": "Invece di quel ristorante caro e, secondo tutte le recensioni, del tutto inutile siamo andati al pub.",
  "why": "Místo + genitivo. Podle všech recenzí è solo un inciso."
 },
 {
  "lvl": 3,
  "text": "Všimla sis včera večer cestou domů toho malého, trochu smutného ___?",
  "noun": "pes",
  "c": 2,
  "trans": "Ieri sera tornando a casa hai notato quel cagnolino un po' triste?",
  "why": "Všimnout si vuole il genitivo, senza preposizione. E pes perde la e: psa."
 },
 {
  "lvl": 3,
  "text": "Naše rodina si už dlouhá léta nesmírně váží toho starého ___.",
  "noun": "doktor",
  "c": 2,
  "trans": "La nostra famiglia stima moltissimo da tanti anni quel vecchio dottore.",
  "why": "Vážit si + genitivo, non dativo: quel si inganna."
 },
 {
  "lvl": 3,
  "text": "Letos se poprvé zúčastním té nejtěžší státní ___.",
  "noun": "zkouška",
  "c": 2,
  "trans": "Quest'anno parteciperò per la prima volta a quell'esame di stato difficilissimo.",
  "why": "Zúčastnit se + genitivo, senza na."
 },
 {
  "lvl": 3,
  "text": "Kromě té dlouhé a velmi nepříjemné ___ jsme měli krásnou dovolenou.",
  "noun": "bouřka",
  "c": 2,
  "trans": "A parte quel lungo e sgradevolissimo temporale abbiamo avuto una bella vacanza.",
  "why": "Kromě + genitivo: a parte."
 },
 {
  "lvl": 3,
  "text": "I přes všechno, co o něm v práci říkají, pořád věřím ___.",
  "noun": "šéf",
  "c": 3,
  "trans": "Nonostante tutto quello che dicono di lui al lavoro, credo ancora al capo.",
  "why": "Il verbo è in fondo e decide lui: věřit + dativo."
 },
 {
  "lvl": 3,
  "text": "Navzdory tomu hroznému a celý den trvajícímu ___ jsme šli na výlet.",
  "noun": "déšť",
  "c": 3,
  "trans": "Nonostante quella pioggia terribile, durata tutto il giorno, siamo andati in gita.",
  "why": "Navzdory + dativo. Déšť cambia radice: dešti."
 },
 {
  "lvl": 3,
  "text": "Naproti tomu velkému, nově opravenému ___ bydlí moje sestra.",
  "noun": "hotel",
  "c": 3,
  "trans": "Di fronte a quel grande hotel, appena ristrutturato, abita mia sorella.",
  "why": "Naproti + dativo, anche con due aggettivi in mezzo."
 },
 {
  "lvl": 3,
  "text": "Každou sobotu odpoledne se celé hodiny věnuju mé staré ___.",
  "noun": "babička",
  "c": 3,
  "trans": "Ogni sabato pomeriggio dedico ore intere alla mia vecchia nonna.",
  "why": "Věnovat se + dativo: a chi mi dedico?"
 },
 {
  "lvl": 3,
  "text": "Kluci se po škole pořád smějí tomu novému ___.",
  "noun": "učitel",
  "c": 3,
  "trans": "I ragazzi dopo la scuola ridono sempre di quel nuovo insegnante.",
  "why": "Smát se + dativo: in italiano si dice «ridere di»."
 },
 {
  "lvl": 3,
  "text": "Ten krásný dům u lesa, který tak dlouho prodávali, teď patří ___.",
  "noun": "soused",
  "c": 3,
  "trans": "Quella bella casa vicino al bosco, che hanno venduto così a lungo, ora appartiene al vicino.",
  "why": "Patřit + dativo: a chi appartiene?"
 },
 {
  "lvl": 3,
  "text": "Když jsem přišel domů, položil jsem tašku rovnou na ___.",
  "noun": "stůl",
  "c": 4,
  "trans": "Quando sono arrivato a casa, ho messo la borsa dritta sul tavolo.",
  "why": "Trabocchetto: položit è movimento, quindi na + accusativo, non locativo."
 },
 {
  "lvl": 3,
  "text": "Kočka vylezla úplně nahoru na ___ a nechtěla slézt.",
  "noun": "strom",
  "c": 4,
  "trans": "Il gatto si è arrampicato fino in cima all'albero e non voleva scendere.",
  "why": "Vylézt è movimento verso l'alto: na + accusativo."
 },
 {
  "lvl": 3,
  "text": "Kolo jsem před obchodem jen opřel o tu starou ___.",
  "noun": "zeď",
  "c": 4,
  "trans": "La bici l'ho solo appoggiata a quel vecchio muro davanti al negozio.",
  "why": "O ha due casi: opřít o vuole l'accusativo; mluvit o il locativo.",
  "singular": true
 },
 {
  "lvl": 3,
  "text": "Na tom úřadě se mě ptali jenom na ___.",
  "noun": "smlouva",
  "c": 4,
  "trans": "In quell'ufficio mi hanno chiesto solo del contratto.",
  "why": "Ptát se na + accusativo. Na tom úřadě è un'altra cosa: locativo di luogo."
 },
 {
  "lvl": 3,
  "text": "Nikdo z naší rodiny se nikdy moc nezajímal o moji ___.",
  "noun": "práce",
  "c": 4,
  "trans": "Nessuno della nostra famiglia si è mai interessato molto al mio lavoro.",
  "why": "Zajímat se o + accusativo. Moji (con la i corta) è il segnale.",
  "singular": true
 },
 {
  "lvl": 3,
  "text": "Tu starou ___, o které jsi mi vyprávěl, jsem nakonec našel v knihovně.",
  "noun": "kniha",
  "c": 4,
  "trans": "Quel vecchio libro di cui mi hai parlato alla fine l'ho trovato in biblioteca.",
  "why": "Trabocchetto: o které riguarda solo la frase interna. Il verbo vero è našel: accusativo."
 },
 {
  "lvl": 3,
  "text": "Promiňte, ___, ještě jednu otázku, prosím.",
  "noun": "paní doktorka",
  "c": 5,
  "trans": "Mi scusi, dottoressa, ancora una domanda, per favore.",
  "why": "Ti rivolgi a lei: paní non cambia, doktorka diventa doktorko."
 },
 {
  "lvl": 3,
  "text": "Vážený ___, s radostí Vám oznamujeme, že jste přijat.",
  "noun": "pan Novák",
  "c": 5,
  "trans": "Egregio signor Novák, Le comunichiamo con piacere che è stato accettato.",
  "why": "Trabocchetto: vážený resta uguale, ma pan e il cognome vanno al vocativo."
 },
 {
  "lvl": 3,
  "text": "Počkej na mě, ___, jdu s tebou!",
  "noun": "Tomáš",
  "c": 5,
  "trans": "Aspettami, Tomáš, vengo con te!",
  "why": "Nomi in -š: il vocativo prende -i, Tomáši."
 },
 {
  "lvl": 3,
  "text": "Hledali jsme klíče všude, a přitom ležely celou dobu na ___.",
  "noun": "stůl",
  "c": 6,
  "trans": "Abbiamo cercato le chiavi ovunque, e invece erano sempre state sul tavolo.",
  "why": "Ležet è uno stato: na + locativo. Hledali inganna, ma non comanda qui."
 },
 {
  "lvl": 3,
  "text": "Kočka celé odpoledne seděla na ___ a dívala se dolů.",
  "noun": "střecha",
  "c": 6,
  "trans": "Il gatto è rimasto tutto il pomeriggio sul tetto a guardare giù.",
  "why": "Sedět: nessun movimento, na + locativo. Ch diventa š: střeše."
 },
 {
  "lvl": 3,
  "text": "Po té dlouhé a strašně únavné ___ jsme okamžitě usnuli.",
  "noun": "cesta",
  "c": 6,
  "trans": "Dopo quel lungo e stancantissimo viaggio ci siamo addormentati subito.",
  "why": "Po comanda il locativo, anche da lontano."
 },
 {
  "lvl": 3,
  "text": "V tom starém, ale krásně opraveném ___ bydlí jen studenti.",
  "noun": "dům",
  "c": 6,
  "trans": "In quella vecchia casa, ma ben restaurata, abitano solo studenti.",
  "why": "v + locativo, stato in luogo. Dům cambia: domě."
 },
 {
  "lvl": 3,
  "text": "O té včerejší, naštěstí nepříliš vážné ___ psali i v novinách.",
  "noun": "nehoda",
  "c": 6,
  "trans": "Di quell'incidente di ieri, per fortuna non grave, hanno scritto anche sui giornali.",
  "why": "Psát o + locativo. L'inciso naštěstí allontana solo il nome."
 },
 {
  "lvl": 3,
  "text": "Od té doby, co bydlím v Praze, se mi každý den stýská po ___.",
  "noun": "maminka",
  "c": 6,
  "trans": "Da quando abito a Praga, ogni giorno mi manca la mamma.",
  "why": "Stýskat se po + locativo: in italiano invece «mi manca»."
 },
 {
  "lvl": 3,
  "text": "Mezi tím starým domem a novým ___ vede úzká cesta.",
  "noun": "hotel",
  "c": 7,
  "trans": "Fra quella vecchia casa e il nuovo hotel passa una stradina.",
  "why": "Mezi + strumentale, per entrambi i nomi: nessun movimento."
 },
 {
  "lvl": 3,
  "text": "Za tím velkým, už dávno opuštěným ___ začíná les.",
  "noun": "hrad",
  "c": 7,
  "trans": "Dietro quel grande castello, abbandonato da tempo, comincia il bosco.",
  "why": "za + strumentale: il bosco non si muove, sta lì."
 },
 {
  "lvl": 3,
  "text": "S tou mou starší a o dost chytřejší ___ se nikdy nehádám.",
  "noun": "sestra",
  "c": 7,
  "trans": "Con quella mia sorella maggiore, molto più intelligente, non litigo mai.",
  "why": "s + strumentale. O dost è un altro «o», non comanda il nome."
 },
 {
  "lvl": 3,
  "text": "Před tou důležitou a podle všech strašně těžkou ___ jsem vůbec nespal.",
  "noun": "zkouška",
  "c": 7,
  "trans": "Prima di quell'esame importante e, a sentire tutti, difficilissimo non ho dormito per niente.",
  "why": "před + strumentale, anche per il tempo. Podle všech è un inciso."
 },
 {
  "lvl": 3,
  "text": "Můj bratr se po dlouhém studiu konečně stal ___.",
  "noun": "doktor",
  "c": 7,
  "trans": "Mio fratello, dopo lunghi studi, è finalmente diventato dottore.",
  "why": "Stát se + strumentale. Po dlouhém studiu è un'altra parte della frase."
 },
 {
  "lvl": 3,
  "text": "Celé dopoledne jsem se na úřadě zabýval jen tou novou ___.",
  "noun": "smlouva",
  "c": 7,
  "trans": "Tutta la mattina in ufficio mi sono occupato solo di quel nuovo contratto.",
  "why": "Zabývat se + strumentale, senza preposizione."
 }
];
LONG_ITEMS.forEach(it => ITEMS.push({ ...it, id: ITEMS.length, answer: NOUNS[it.noun][it.c - 1] }));

/* Plurali: nom gen dat acc voc loc str. Le parole senza plurale nel gioco non sono qui:
   per loro le 7 caselle del plurale restano "-". */
const PLURALS = Object.fromEntries(`žena:ženy;žen;ženám;ženy;ženy;ženách;ženami
škola:školy;škol;školám;školy;-;školách;školami
kniha:knihy;knih;knihám;knihy;-;knihách;knihami
maminka:maminky;maminek;maminkám;maminky;maminky;maminkách;maminkami
sestra:sestry;sester;sestrám;sestry;sestry;sestrách;sestrami
kamarádka:kamarádky;kamarádek;kamarádkám;kamarádky;kamarádky;kamarádkách;kamarádkami
pošta:pošty;pošt;poštám;pošty;-;poštách;poštami
restaurace:restaurace;restaurací;restauracím;restaurace;-;restauracích;restauracemi
ulice:ulice;ulic;ulicím;ulice;-;ulicích;ulicemi
kancelář:kanceláře;kanceláří;kancelářím;kanceláře;-;kancelářích;kancelářemi
bratr:bratři;bratrů;bratrům;bratry;bratři;bratrech;bratry
kamarád:kamarádi;kamarádů;kamarádům;kamarády;kamarádi;kamarádech;kamarády
doktor:doktoři;doktorů;doktorům;doktory;doktoři;doktorech;doktory
učitel:učitelé;učitelů;učitelům;učitele;učitelé;učitelích;učiteli
syn:synové;synů;synům;syny;synové;synech;syny
dědeček:dědečkové;dědečků;dědečkům;dědečky;dědečkové;dědečcích;dědečky
pes:psi;psů;psům;psy;psi;psech;psy
hrad:hrady;hradů;hradům;hrady;-;hradech;hrady
obchod:obchody;obchodů;obchodům;obchody;-;obchodech;obchody
stůl:stoly;stolů;stolům;stoly;-;stolech;stoly
dům:domy;domů;domům;domy;-;domech;domy
vlak:vlaky;vlaků;vlakům;vlaky;-;vlacích;vlaky
autobus:autobusy;autobusů;autobusům;autobusy;-;autobusech;autobusy
park:parky;parků;parkům;parky;-;parcích;parky
hotel:hotely;hotelů;hotelům;hotely;-;hotelích;hotely
počítač:počítače;počítačů;počítačům;počítače;-;počítačích;počítači
město:města;měst;městům;města;-;městech;městy
auto:auta;aut;autům;auta;-;autech;auty
kino:kina;kin;kinům;kina;-;kinech;kiny
divadlo:divadla;divadel;divadlům;divadla;-;divadlech;divadly
hlava:hlavy;hlav;hlavám;hlavy;-;hlavách;hlavami
nehoda:nehody;nehod;nehodám;nehody;-;nehodách;nehodami
zkouška:zkoušky;zkoušek;zkouškám;zkoušky;-;zkouškách;zkouškami
práce:práce;prací;pracím;práce;-;pracích;pracemi
soused:sousedé;sousedů;sousedům;sousedy;sousedé;sousedech;sousedy
šéf:šéfové;šéfů;šéfům;šéfy;šéfové;šéfech;šéfy
tramvaj:tramvaje;tramvají;tramvajím;tramvaje;-;tramvajích;tramvajemi
zeď:zdi;zdí;zdem;zdi;-;zdech;zdmi
strom:stromy;stromů;stromům;stromy;-;stromech;stromy
střecha:střechy;střech;střechám;střechy;-;střechách;střechami
bouřka:bouřky;bouřek;bouřkám;bouřky;-;bouřkách;bouřkami
cesta:cesty;cest;cestám;cesty;-;cestách;cestami
smlouva:smlouvy;smluv;smlouvám;smlouvy;-;smlouvách;smlouvami
babička:babičky;babiček;babičkám;babičky;babičky;babičkách;babičkami
starý dům:staré domy;starých domů;starým domům;staré domy;-;starých domech;starými domy
nová škola:nové školy;nových škol;novým školám;nové školy;-;nových školách;novými školami
malé město:malá města;malých měst;malým městům;malá města;-;malých městech;malými městy
drahá restaurace:drahé restaurace;drahých restaurací;drahým restauracím;drahé restaurace;-;drahých restauracích;drahými restauracemi
mladší bratr:mladší bratři;mladších bratrů;mladším bratrům;mladší bratry;mladší bratři;mladších bratrech;mladšími bratry
starší sestra:starší sestry;starších sester;starším sestrám;starší sestry;starší sestry;starších sestrách;staršími sestrami
nový kolega:noví kolegové;nových kolegů;novým kolegům;nové kolegy;noví kolegové;nových kolezích;novými kolegy
dobrý kamarád:dobří kamarádi;dobrých kamarádů;dobrým kamarádům;dobré kamarády;dobří kamarádi;dobrých kamarádech;dobrými kamarády
milá babička:milé babičky;milých babiček;milým babičkám;milé babičky;milé babičky;milých babičkách;milými babičkami
velké auto:velká auta;velkých aut;velkým autům;velká auta;-;velkých autech;velkými auty
dlouhá cesta:dlouhé cesty;dlouhých cest;dlouhým cestám;dlouhé cesty;-;dlouhých cestách;dlouhými cestami
těžká zkouška:těžké zkoušky;těžkých zkoušek;těžkým zkouškám;těžké zkoušky;-;těžkých zkouškách;těžkými zkouškami
naše maminka:naše maminky;našich maminek;našim maminkám;naše maminky;-;našich maminkách;našimi maminkami
ta stará kniha:ty staré knihy;těch starých knih;těm starým knihám;ty staré knihy;-;těch starých knihách;těmi starými knihami
to staré divadlo:ta stará divadla;těch starých divadel;těm starým divadlům;ta stará divadla;-;těch starých divadlech;těmi starými divadly`
  .split('\n').map(line => {
    const [noun, forms] = line.split(':');
    return [noun, forms.split(';')];
  }));
for (const noun of Object.keys(NOUNS)) NOUNS[noun] = [...NOUNS[noun], ...(PLURALS[noun] || Array(7).fill('-'))];

/* Le frasi di prima hanno un solo spazio, al singolare. */
for (const it of ITEMS) it.gaps = [{ noun: it.noun, c: it.c, pl: false, answer: it.answer }];

/* Frasi nuove: plurale, casi voluti dal verbo (senza preposizione) e più spazi.
   livello|frase|spazi (parola/caso, "p" = plurale)|italiano|ucraino|perché it|perché cs|perché uk */
`1|V Praze je hodně ___.|divadlo/2p|A Praga ci sono molti teatri.|У Празі багато театрів.|hodně + genitivo plurale.|hodně + 2. pád množného čísla.|hodně + родовий множини.
1|Mám pět ___.|kamarád/2p|Ho cinque amici.|У мене п'ять друзів.|Da cinque in su: genitivo plurale.|Od pěti výš: 2. pád množného čísla.|Від п'яти й більше: родовий множини.
1|Mám dvě ___.|sestra/4p|Ho due sorelle.|У мене дві сестри.|Dva, tři, čtyři + accusativo plurale (qui uguale al nominativo).|Dva, tři, čtyři + 4. pád množného čísla (tady stejný jako 1. pád).|Два, три, чотири + знахідний множини (тут такий самий, як називний).
1|Ve městě je šest ___.|hotel/2p|In città ci sono sei alberghi.|У місті шість готелів.|Da cinque in su: genitivo plurale.|Od pěti výš: 2. pád množného čísla.|Від п'яти й більше: родовий множини.
1|Kolik máš ___?|bratr/2p|Quanti fratelli hai?|Скільки в тебе братів?|kolik + genitivo plurale.|kolik + 2. pád množného čísla.|kolik + родовий множини.
1|Děti si hrají v ___.|park/6p|I bambini giocano nei parchi.|Діти граються в парках.|v + locativo: dove? park → v parcích (k diventa c).|v + 6. pád: kde? park → v parcích (k se mění na c).|v + місцевий: де? park → v parcích (k стає c).
1|Píšu dopis ___.|kamarádka/3p|Scrivo una lettera alle amiche.|Я пишу листа подругам.|A chi scrivo? Dativo, senza preposizione.|Komu píšu? 3. pád, bez předložky.|Кому пишу? Давальний, без прийменника.
1|Bydlíme mezi ___.|strom/7p|Abitiamo tra gli alberi.|Ми живемо між деревами.|mezi + strumentale, senza movimento.|mezi + 7. pád, bez pohybu.|mezi + орудний, без руху.
1|Rád chodím po ___.|obchod/6p|Mi piace girare per i negozi.|Я люблю ходити по магазинах.|po + locativo: in giro per.|po + 6. pád: chodit po něčem.|po + місцевий: ходити по чомусь.
1|Večer jdeme k ___.|soused/3p|Stasera andiamo dai vicini.|Увечері ми йдемо до сусідів.|k + dativo: da qualcuno.|k + 3. pád: ke komu.|k + давальний: до когось.
1|Často mluvíme o ___.|učitel/6p|Parliamo spesso degli insegnanti.|Ми часто говоримо про вчителів.|o + locativo; učitel ha il plurale in -ích.|o + 6. pád; učitel má v množném čísle -ích.|o + місцевий; učitel у множині має -ích.
1|Bez ___ nemůžu žít.|kniha/2p|Non posso vivere senza libri.|Я не можу жити без книжок.|bez + genitivo.|bez + 2. pád.|bez + родовий.
1|Rád se dívám na ___.|pes/4p|Mi piace guardare i cani.|Я люблю дивитися на собак.|dívat se na + accusativo.|dívat se na + 4. pád.|dívat se na + знахідний.
1|Před ___ stojí lidé.|dům/7p|Davanti alle case c'è gente.|Перед будинками стоять люди.|před + strumentale, senza movimento.|před + 7. pád, bez pohybu.|před + орудний, без руху.
1|Pomáhám ___ s úkoly.|sestra/3p|Aiuto le mie sorelle con i compiti.|Я допомагаю сестрам з уроками.|pomáhat + dativo, senza preposizione.|pomáhat + 3. pád, bez předložky.|pomáhat + давальний, без прийменника.
1|Ve škole máme nové ___.|počítač/4p|A scuola abbiamo computer nuovi.|У школі в нас нові комп'ютери.|mít + accusativo.|mít + 4. pád.|mít + знахідний.
1|Ten dárek je pro ___.|kamarád/4p|Questo regalo è per gli amici.|Цей подарунок для друзів.|pro + accusativo; kamarádi → pro kamarády.|pro + 4. pád; kamarádi → pro kamarády.|pro + знахідний; kamarádi → pro kamarády.
1|Na náměstí je pět ___.|restaurace/2p|In piazza ci sono cinque ristoranti.|На площі п'ять ресторанів.|Da cinque in su: genitivo plurale.|Od pěti výš: 2. pád množného čísla.|Від п'яти й більше: родовий множини.
1|Ptám se ___ na cestu.|soused/2p|Chiedo la strada ai vicini.|Я питаю сусідів про дорогу.|ptát se + genitivo: chiedere a qualcuno.|ptát se + 2. pád: koho se ptám.|ptát se + родовий: кого питаю.
1|Bojím se ___.|pes/2p|Ho paura dei cani.|Я боюся собак.|bát se + genitivo, senza preposizione.|bát se + 2. pád, bez předložky.|bát se + родовий, без прийменника.
1|S ___ chodím do kina.|kamarádka/7p|Vado al cinema con le amiche.|Я ходжу в кіно з подругами.|s + strumentale: con.|s + 7. pád: s kým.|s + орудний: з ким.
1|Turisté chodí po ___.|ulice/6p|I turisti girano per le strade.|Туристи ходять вулицями.|po + locativo: in giro per.|po + 6. pád: chodit po něčem.|po + місцевий: ходити по чомусь.
1|Děkuju ___ za pomoc.|kamarád/3p|Ringrazio gli amici per l'aiuto.|Я дякую друзям за допомогу.|děkovat + dativo, senza preposizione.|děkovat + 3. pád, bez předložky.|děkovat + давальний, без прийменника.
1|Večer jezdí málo ___.|vlak/2p|La sera passano pochi treni.|Увечері їздить мало поїздів.|málo + genitivo plurale.|málo + 2. pád množného čísla.|málo + родовий множини.
1|V těch ___ se hraje česky.|divadlo/6p|In quei teatri si recita in ceco.|У тих театрах грають чеською.|v + locativo: dove?|v + 6. pád: kde?|v + місцевий: де?
1|Ve městě je hodně ___.|škola/2p|In città ci sono molte scuole.|У місті багато шкіл.|hodně + genitivo plurale.|hodně + 2. pád množného čísla.|hodně + родовий множини.
1|Náš malý syn se bojí ___.|pes/2|Il nostro figlio piccolo ha paura del cane.|Наш маленький син боїться собаки.|bát se + genitivo, senza preposizione.|bát se + 2. pád, bez předložky.|bát se + родовий, без прийменника.
1|Hned zavolám ___.|doktor/3|Chiamo subito il medico.|Я зараз же зателефоную лікареві.|zavolat (al telefono) + dativo: a chi?|zavolat + 3. pád: komu?|zavolat + давальний: кому?
1|Každý den pomáhám ___.|maminka/3|Ogni giorno aiuto la mamma.|Щодня я допомагаю мамі.|pomáhat + dativo, senza preposizione.|pomáhat + 3. pád, bez předložky.|pomáhat + давальний, без прийменника.
1|Zeptám se ___.|učitel/2|Lo chiedo all'insegnante.|Я запитаю вчителя.|zeptat se + genitivo: chiedere a qualcuno.|zeptat se + 2. pád: koho se zeptám.|zeptat se + родовий: кого запитаю.
1|Věřím ___.|kamarád/3|Mi fido del mio amico.|Я вірю другові.|věřit + dativo, senza preposizione.|věřit + 3. pád, bez předložky.|věřit + давальний, без прийменника.
1|Dej to ___.|sestra/3|Dallo a tua sorella.|Дай це сестрі.|dát + dativo: a chi?|dát + 3. pád: komu?|dát + давальний: кому?
1|Včera jsem potkal ___.|Petr/4|Ieri ho incontrato Petr.|Учора я зустрів Петра.|potkat + accusativo; maschile animato: Petra.|potkat + 4. pád; životné: Petra.|potkat + знахідний; істота: Petra.
1|Syn se stal ___.|učitel/7|Il figlio è diventato insegnante.|Син став учителем.|stát se + strumentale.|stát se + 7. pád.|stát se + орудний.
1|Do Brna jedu ___.|vlak/7|A Brno vado in treno.|До Брна я їду поїздом.|Mezzo di trasporto senza preposizione: strumentale.|Dopravní prostředek bez předložky: 7. pád.|Транспорт без прийменника: орудний.
1|Chybí mi ___.|babička/1|Mi manca la nonna.|Я сумую за бабусею.|Trabocchetto: chi manca è il soggetto, nominativo.|Past: ten, kdo chybí, je podmět, 1. pád.|Пастка: той, кого бракує, підмет, називний.
1|Dnes je ___ zima.|babička/3|Oggi la nonna ha freddo.|Сьогодні бабусі холодно.|Je mi zima: chi ha freddo sta al dativo.|Je mi zima: komu je zima, ten je ve 3. pádě.|Je mi zima: кому холодно, той у давальному.
1|Líbí se mi ty ___.|kniha/1p|Mi piacciono quei libri.|Мені подобаються ті книжки.|Trabocchetto: ciò che piace è il soggetto, nominativo.|Past: to, co se líbí, je podmět, 1. pád.|Пастка: те, що подобається, підмет, називний.
1|Bolí mě ___.|hlava/1|Mi fa male la testa.|У мене болить голова.|Trabocchetto: ciò che fa male è il soggetto, nominativo.|Past: to, co bolí, je podmět, 1. pád.|Пастка: те, що болить, підмет, називний.
2|V ___ je mnoho ___.|malé město/6p;restaurace/2p|Nelle piccole città ci sono molti ristoranti.|У малих містах багато ресторанів.|v + locativo; mnoho + genitivo plurale.|v + 6. pád; mnoho + 2. pád množného čísla.|v + місцевий; mnoho + родовий множини.
2|Dal jsem ___ ___.|mladší bratr/3;ta stará kniha/4|Ho dato al fratello minore quel vecchio libro.|Я дав молодшому братові ту стару книжку.|A chi? dativo. Che cosa? accusativo.|Komu? 3. pád. Co? 4. pád.|Кому? давальний. Що? знахідний.
2|Maminka vypráví ___ o ___.|syn/3p;starý dům/6p|La mamma racconta ai figli delle vecchie case.|Мама розповідає синам про старі будинки.|vyprávět + dativo (a chi); o + locativo.|vyprávět + 3. pád (komu); o + 6. pád.|vyprávět + давальний (кому); o + місцевий.
2|Bez ___ nepojedu do ___.|dobrý kamarád/2p;Praha/2|Senza buoni amici non vado a Praga.|Без добрих друзів я не поїду до Праги.|bez + genitivo; do + genitivo.|bez + 2. pád; do + 2. pád.|bez + родовий; do + родовий.
2|Napiš ___ o ___.|soused/3;nehoda/6|Scrivi al vicino dell'incidente.|Напиши сусідові про аварію.|psát + dativo (a chi); o + locativo.|psát + 3. pád (komu); o + 6. pád.|psát + давальний (кому); o + місцевий.
2|Zeptej se ___ na ___.|učitel/2;zkouška/4|Chiedi all'insegnante dell'esame.|Запитай учителя про іспит.|zeptat se + genitivo; na + accusativo.|zeptat se + 2. pád; na + 4. pád.|zeptat se + родовий; na + знахідний.
2|Se ___ jsme šli do ___.|starší sestra/7;divadlo/2|Con la sorella maggiore siamo andati a teatro.|Зі старшою сестрою ми пішли до театру.|se + strumentale; do + genitivo.|se + 7. pád; do + 2. pád.|se + орудний; do + родовий.
2|Pomáhám ___ s ___.|babička/3;práce/7|Aiuto la nonna con il lavoro.|Я допомагаю бабусі з роботою.|pomáhat + dativo; s + strumentale.|pomáhat + 3. pád; s + 7. pád.|pomáhat + давальний; s + орудний.
2|Před ___ čeká hodně ___.|nová škola/7;auto/2p|Davanti alla scuola nuova aspettano molte auto.|Перед новою школою чекає багато машин.|před + strumentale; hodně + genitivo plurale.|před + 7. pád; hodně + 2. pád množného čísla.|před + орудний; hodně + родовий множини.
2|Kolik ___ je v ___?|hotel/2p;Praha/6|Quanti alberghi ci sono a Praga?|Скільки готелів у Празі?|kolik + genitivo plurale; v + locativo.|kolik + 2. pád množného čísla; v + 6. pád.|kolik + родовий множини; v + місцевий.
2|Celý večer jsme si povídali o ___.|dlouhá cesta/6p|Tutta la sera abbiamo parlato dei lunghi viaggi.|Цілий вечір ми говорили про довгі подорожі.|o + locativo plurale: -ých, -ách.|o + 6. pád množného čísla: -ých, -ách.|o + місцевий множини: -ých, -ách.
2|Naše děti se bojí ___.|velké auto/2p|I nostri bambini hanno paura delle macchine grandi.|Наші діти бояться великих машин.|bát se + genitivo, senza preposizione.|bát se + 2. pád, bez předložky.|bát se + родовий, без прийменника.
2|Ve městě letos postavili pět ___.|nová škola/2p|Quest'anno in città hanno costruito cinque scuole nuove.|Цього року в місті збудували п'ять нових шкіл.|Da cinque in su: genitivo plurale.|Od pěti výš: 2. pád množného čísla.|Від п'яти й більше: родовий множини.
2|Na té fotce jsou ___.|starší sestra/1p|In quella foto ci sono le sorelle maggiori.|На тому фото старші сестри.|Chi c'è nella foto? Soggetto plurale, nominativo.|Kdo je na fotce? Podmět v množném čísle, 1. pád.|Хто на фото? Підмет у множині, називний.
2|Děkuju ___ za pomoc.|dobrý kamarád/3p|Ringrazio i buoni amici per l'aiuto.|Я дякую добрим друзям за допомогу.|děkovat + dativo, senza preposizione.|děkovat + 3. pád, bez předložky.|děkovat + давальний, без прийменника.
2|Dlouho jsem nemohl zapomenout na ___.|těžká zkouška/4p|A lungo non sono riuscito a dimenticare gli esami difficili.|Я довго не міг забути про важкі іспити.|zapomenout na + accusativo.|zapomenout na + 4. pád.|zapomenout na + знахідний.
2|Turisté se nejvíc zajímají o ___.|to staré divadlo/4p|I turisti si interessano soprattutto ai vecchi teatri.|Туристи найбільше цікавляться старими театрами.|zajímat se o + accusativo.|zajímat se o + 4. pád.|zajímat se o + знахідний.
2|Raději se vyhýbám ___.|drahá restaurace/3p|Preferisco evitare i ristoranti cari.|Я краще уникаю дорогих ресторанів.|vyhýbat se + dativo, senza preposizione.|vyhýbat se + 3. pád, bez předložky.|vyhýbat se + давальний, без прийменника.
2|Ta firma hledá ___.|nový kolega/4p|Quella ditta cerca nuovi colleghi.|Та фірма шукає нових колег.|hledat + accusativo; noví kolegové → nové kolegy.|hledat + 4. pád; noví kolegové → nové kolegy.|hledat + знахідний; noví kolegové → nové kolegy.
2|Moc nevěřím ___.|soused/3p|Non mi fido molto dei vicini.|Я не дуже довіряю сусідам.|věřit + dativo, senza preposizione.|věřit + 3. pád, bez předložky.|věřit + давальний, без прийменника.
2|Babička peče koláče pro ___.|mladší bratr/4p|La nonna cuoce dolci per i fratelli minori.|Бабуся пече пироги для молодших братів.|pro + accusativo; bratři → pro bratry.|pro + 4. pád; bratři → pro bratry.|pro + знахідний; bratři → pro bratry.
3|Včera jsem ___ ukázal fotky ___ a vyprávěl jsem jí o ___.|milá babička/3;malé město/2p;dlouhá cesta/6|Ieri ho mostrato alla cara nonna le foto delle piccole città e le ho raccontato del lungo viaggio.|Учора я показав милій бабусі фото малих міст і розповів їй про довгу подорож.|ukázat + dativo; fotky + genitivo (di che cosa?); o + locativo.|ukázat + 3. pád; fotky + 2. pád (čeho?); o + 6. pád.|ukázat + давальний; fotky + родовий (чого?); o + місцевий.
3|Můj mladší bratr se bojí ___, ale vůbec se nebojí ___.|pes/2p;bouřka/2|Mio fratello minore ha paura dei cani, ma non ha per niente paura del temporale.|Мій молодший брат боїться собак, але зовсім не боїться грози.|bát se + genitivo, in tutte e due le parti.|bát se + 2. pád, v obou částech.|bát se + родовий, в обох частинах.
3|Šéf poděkoval ___ a s ___ šel na oběd.|nový kolega/3p;dobrý kamarád/7|Il capo ha ringraziato i nuovi colleghi ed è andato a pranzo con un buon amico.|Шеф подякував новим колегам і пішов на обід із добрим другом.|poděkovat + dativo; s + strumentale.|poděkovat + 3. pád; s + 7. pád.|poděkovat + давальний; s + орудний.
3|Kvůli ___ jsme přišli pozdě, protože jsme dlouho čekali na ___.|nehoda/3;tramvaj/4|Per colpa dell'incidente siamo arrivati tardi, perché abbiamo aspettato a lungo il tram.|Через аварію ми запізнилися, бо довго чекали на трамвай.|kvůli + dativo; čekat na + accusativo.|kvůli + 3. pád; čekat na + 4. pád.|kvůli + давальний; čekat na + знахідний.
3|Rodiče se ptali ___, jestli se děti nebojí ___.|učitel/2p;těžká zkouška/2p|I genitori chiedevano agli insegnanti se i bambini non avessero paura degli esami difficili.|Батьки питали вчителів, чи діти не бояться важких іспитів.|ptát se + genitivo; bát se + genitivo.|ptát se + 2. pád; bát se + 2. pád.|ptát se + родовий; bát se + родовий.
3|Pod ___ ležel pes a mezi ___ si hrály děti.|stůl/7;strom/7p|Sotto il tavolo c'era il cane e tra gli alberi giocavano i bambini.|Під столом лежав пес, а між деревами гралися діти.|pod e mezi + strumentale, senza movimento.|pod a mezi + 7. pád, bez pohybu.|pod і mezi + орудний, без руху.
3|Celý týden jsme bydleli v ___ a jezdili jsme ___ po ___.|hotel/6;autobus/7;malé město/6p|Per tutta la settimana abbiamo abitato in albergo e siamo andati in autobus per le piccole città.|Цілий тиждень ми жили в готелі й їздили автобусом по малих містах.|v + locativo; mezzo senza preposizione: strumentale; po + locativo.|v + 6. pád; dopravní prostředek: 7. pád; po + 6. pád.|v + місцевий; транспорт: орудний; po + місцевий.
3|Od té doby, co žije sama, chybějí ___ hlavně ___.|babička/3;dobrý kamarád/1p|Da quando vive da sola, alla nonna mancano soprattutto i buoni amici.|Відколи вона живе сама, бабусі найбільше бракує добрих друзів.|A chi mancano? dativo. Chi manca è il soggetto: nominativo plurale.|Komu chybějí? 3. pád. Kdo chybí, je podmět: 1. pád množného čísla.|Кому бракує? давальний. Хто бракує, той підмет: називний множини.
3|Turistům, kteří se zajímají o ___, doporučujeme prohlídku ___.|to staré divadlo/4p;hrad/2p|Ai turisti che si interessano ai vecchi teatri consigliamo la visita dei castelli.|Туристам, які цікавляться старими театрами, радимо екскурсію замками.|zajímat se o + accusativo; prohlídka + genitivo (di che cosa?).|zajímat se o + 4. pád; prohlídka + 2. pád (čeho?).|zajímat se o + знахідний; prohlídka + родовий (чого?).
3|Bez ___ by ___ tu smlouvu nikdy nepodepsal.|nový kolega/2p;šéf/1|Senza i nuovi colleghi il capo non avrebbe mai firmato quel contratto.|Без нових колег шеф ніколи б не підписав той договір.|bez + genitivo; chi firma è il soggetto: nominativo.|bez + 2. pád; kdo podepisuje, je podmět: 1. pád.|bez + родовий; хто підписує, той підмет: називний.
3|Dědeček dal ___ peníze na ___.|syn/3p;dlouhá cesta/4|Il nonno ha dato ai figli i soldi per il lungo viaggio.|Дідусь дав синам гроші на довгу подорож.|dát + dativo; na + accusativo (scopo).|dát + 3. pád; na + 4. pád (účel).|dát + давальний; na + знахідний (мета).
3|Policie se zeptala ___ na ___.|soused/2p;nehoda/4|La polizia ha chiesto ai vicini dell'incidente.|Поліція запитала сусідів про аварію.|zeptat se + genitivo; na + accusativo.|zeptat se + 2. pád; na + 4. pád.|zeptat se + родовий; na + знахідний.
3|Za ___ teče řeka a před ___ je malý park.|hrad/7;nová škola/7|Dietro il castello scorre un fiume e davanti alla scuola nuova c'è un piccolo parco.|За замком тече річка, а перед новою школою є маленький парк.|za e před + strumentale, senza movimento.|za a před + 7. pád, bez pohybu.|za і před + орудний, без руху.
3|Řekni ___, že se ___ za všechno omlouvám.|sestra/3;kamarád/3p|Di' a tua sorella che mi scuso con gli amici per tutto.|Скажи сестрі, що я за все перепрошую друзів.|říct + dativo; omlouvat se + dativo.|říct + 3. pád; omlouvat se + 3. pád.|říct + давальний; omlouvat se + давальний.
3|Kolik ___ mají v té ___?|počítač/2p;kancelář/6|Quanti computer hanno in quell'ufficio?|Скільки комп'ютерів у тому офісі?|kolik + genitivo plurale; v + locativo.|kolik + 2. pád množného čísla; v + 6. pád.|kolik + родовий множини; v + місцевий.
3|Po ___ jsme šli s ___ do ___.|práce/6;kamarádka/7p;kino/2|Dopo il lavoro siamo andati al cinema con le amiche.|Після роботи ми пішли з подругами в кіно.|po + locativo (tempo); s + strumentale; do + genitivo.|po + 6. pád (čas); s + 7. pád; do + 2. pád.|po + місцевий (час); s + орудний; do + родовий.
3|Učitel se celý den zabýval ___ a večer poslal ___ e-mail.|těžká zkouška/7p;maminka/3p|L'insegnante si è occupato tutto il giorno degli esami difficili e la sera ha mandato una mail alle mamme.|Учитель цілий день займався важкими іспитами, а ввечері надіслав мамам e-mail.|zabývat se + strumentale; poslat + dativo.|zabývat se + 7. pád; poslat + 3. pád.|zabývat se + орудний; poslat + давальний.
3|Mezi ___ a ___ je jen úzká ulice.|pošta/7;nová škola/7|Tra la posta e la scuola nuova c'è solo una strada stretta.|Між поштою і новою школою лише вузька вулиця.|mezi + strumentale, per tutte e due le parole.|mezi + 7. pád, pro obě slova.|mezi + орудний, для обох слів.`
  .split('\n').forEach(line => {
    const [lvl, text, gaps, trans, transUk, why, whyCs, whyUk] = line.split('|');
    const g = gaps.split(';').map(s => {
      const [noun, cn] = s.split('/');
      const pl = cn.endsWith('p');
      const c = parseInt(cn, 10);
      return { noun, c, pl, answer: NOUNS[noun][c - 1 + (pl ? 7 : 0)] };
    });
    ITEMS.push({ id: ITEMS.length, lvl: Number(lvl), text, noun: g[0].noun, c: g[0].c, gaps: g, trans, why, answer: g[0].answer });
    TR.uk[trans] = transUk;
    TR.cs[why] = whyCs;
    TR.uk[why] = whyUk;
  });

Object.assign(TR.cs, { 'singolare': 'jednotné číslo', 'plurale': 'množné číslo', 'Parole:': 'Slova:' });
Object.assign(TR.uk, { 'singolare': 'однина', 'plurale': 'множина', 'Parole:': 'Слова:' });

/* Tutte le forme di un aggettivo, in tutti i generi: servono come risposte sbagliate vere
   (starého, starému, starou... accanto a "starém"). Per "ta stará", "to staré" bastano le forme della tabella. */
function adjForms(a) {
  if (a.includes(' ')) return [];
  if (a === 'naše') return ['náš', 'naše', 'našeho', 'našemu', 'našem', 'naším', 'naši', 'naší', 'našich', 'našim', 'našimi'];
  const stem = a.slice(0, -1);
  const ends = a.endsWith('í') ? ['í', 'ího', 'ímu', 'ím', 'ími', 'ích'] : ['ý', 'ého', 'ému', 'ém', 'ým', 'á', 'é', 'ou', 'ých', 'ými'];
  return ends.map(e => stem + e);
}

/* Aggettivo e nome in due spazi: "starého domu" diventa "starého" + "domu".
   Pan Novák e paní doktorka restano interi: pan e paní non sono aggettivi. */
const WHOLE = new Set(['pan Novák', 'paní doktorka']);
for (const it of ITEMS) {
  const parts = it.text.split('___');
  let text = parts[0];
  const gaps = [];
  it.gaps.forEach((g, k) => {
    const f = NOUNS[g.noun];
    if (g.noun.includes(' ') && !WHOLE.has(g.noun)) {
      const at = s => s.lastIndexOf(' ');
      const adj = f.map(s => s === '-' ? '-' : s.slice(0, at(s)));
      const noun = f.map(s => s === '-' ? '-' : s.slice(at(s) + 1));
      const i = g.c - 1 + (g.pl ? 7 : 0);
      gaps.push({ ...g, kind: 'adj', forms: adj, extra: adjForms(adj[0]), answer: adj[i] });
      gaps.push({ ...g, kind: 'noun', forms: noun, full: g.answer, answer: noun[i] });
      text += '___ ___';
    } else {
      gaps.push({ ...g, forms: f });
      text += '___';
    }
    text += parts[k + 1];
  });
  it.gaps = gaps;
  it.text = text;
}


/* English */
TR.en = {
  "← Menu": "← Menu",
  "Vite": "Lives",
  "Punti": "Points",
  "Quale forma completa la frase?": "Which form completes the sentence?",
  "Il ceco ha sette casi: la desinenza cambia secondo la preposizione o il verbo. Scegli la forma giusta e impara perché.": "Czech has seven cases: the ending changes according to the preposition or the verb. Choose the right form and learn why.",
  "Modalità": "Mode",
  "Allenamento: 15 frasi, senza tempo": "Practice: 15 sentences, no time limit",
  "Sfida: a tempo, 3 vite": "Challenge: timed, 3 lives",
  "Casi da allenare": "Cases to practise",
  "Mostra la traduzione delle frasi": "Show the translation of the sentences",
  "Gioca": "Play",
  "I tuoi risultati finora": "Your results so far",
  "Caso": "Case",
  "Giuste": "Correct",
  "Precisione": "Accuracy",
  "Avanti": "Next",
  "punti": "points",
  "giuste": "correct",
  "precisione": "accuracy",
  "Questa partita": "This game",
  "Gioca ancora": "Play again",
  "Ripassa solo gli errori": "Review only the mistakes",
  "Cambia impostazioni": "Change settings",
  "Nominativo": "Nominative",
  "Genitivo": "Genitive",
  "Dativo": "Dative",
  "Accusativo": "Accusative",
  "Vocativo": "Vocative",
  "Locativo": "Locative",
  "Strumentale": "Instrumental",
  "per chiamare qualcuno": "to call someone",
  "{a} su {b}": "{a} of {b}",
  "Scegli almeno un caso.": "Choose at least one case.",
  "Parola:": "Word:",
  "Tempo scaduto: {a}": "Time's up: {a}",
  "Giusto: {a}": "Correct: {a}",
  "La forma giusta è {a}": "The right form is {a}",
  "{c}. pád, {n} ({q}): {a} → {b}": "{c}. pád, {n} ({q}): {a} → {b}",
  "Vedi risultato": "See result",
  "Record nella sfida: {n}": "Best in the challenge: {n}",
  "Ripasso completato.": "Review complete.",
  "Allenamento completato.": "Practice complete.",
  "Nuovo record!": "New record!",
  "Tutto giusto!": "All correct!",
  "Partita finita": "Game over",
  "Dopo \"to je\" il nome sta al nominativo: è il soggetto.": "After \"to je\" the noun is in the nominative: it is the subject.",
  "\"Kde je…?\": ciò che cerchi è il soggetto, quindi nominativo.": "\"Kde je…?\": what you are looking for is the subject, so nominative.",
  "Il libro è il soggetto della frase: nominativo.": "The book is the subject of the sentence: nominative.",
  "Chi è a casa? Il soggetto sta al nominativo.": "Who is at home? The subject is in the nominative.",
  "Dopo \"to je\" il nome sta al nominativo.": "After \"to je\" the noun is in the nominative.",
  "do + genitivo: movimento verso l'interno di un luogo.": "do + genitive: movement into a place.",
  "do + genitivo: con le città si usa do.": "do + genitive: with towns you use do.",
  "do + genitivo: movimento verso un luogo chiuso.": "do + genitive: movement into an enclosed place.",
  "z + genitivo: provenienza da un luogo.": "z + genitive: coming from a place.",
  "z/ze + genitivo: ze davanti a š per facilitare la pronuncia.": "z/ze + genitive: ze before š to make pronunciation easier.",
  "z + genitivo: indica la provenienza.": "z + genitive: shows where something comes from.",
  "u + genitivo: presso una persona o vicino a un luogo.": "u + genitive: at someone's place or near a place.",
  "u + genitivo: vicino a un luogo.": "u + genitive: near a place.",
  "bez + genitivo: \"senza\".": "bez + genitive: \"without\".",
  "vedle + genitivo: \"accanto a\".": "vedle + genitive: \"next to\".",
  "bát se + genitivo: si ha paura \"di\" qualcosa.": "bát se + genitive: you are afraid \"of\" something.",
  "Quantità o contenitore + genitivo: un bicchiere di…": "Quantity or container + genitive: a glass of…",
  "od + genitivo: da parte di qualcuno.": "od + genitive: from someone.",
  "k + dativo: movimento verso una persona.": "k + dative: movement towards a person.",
  "k/ke + dativo: ke davanti a k per facilitare la pronuncia.": "k/ke + dative: ke before k to make pronunciation easier.",
  "k/ke + dativo: ke davanti a s per facilitare la pronuncia.": "k/ke + dative: ke before s to make pronunciation easier.",
  "telefonovat + dativo: si telefona \"a\" qualcuno.": "telefonovat + dative: you phone \"to\" someone.",
  "pomáhat + dativo: in ceco si aiuta \"a\" qualcuno.": "pomáhat + dative: in Czech you give help \"to\" someone.",
  "dát + dativo: chi riceve qualcosa sta al dativo.": "dát + dative: whoever receives something is in the dative.",
  "dávat + dativo: chi riceve qualcosa sta al dativo.": "dávat + dative: whoever receives something is in the dative.",
  "Chi riceve qualcosa sta al dativo.": "Whoever receives something is in the dative.",
  "rozumět + dativo: diverso dall'italiano.": "rozumět + dative: unlike English \"understand someone\".",
  "věřit + dativo: si crede \"a\" qualcuno.": "věřit + dative: you believe \"to\" someone.",
  "díky + dativo: \"grazie a\".": "díky + dative: \"thanks to\".",
  "naproti + dativo: \"di fronte a\".": "naproti + dative: \"opposite\".",
  "kvůli + dativo: \"a causa di\".": "kvůli + dative: \"because of\".",
  "líbit se + dativo: come in italiano, piace \"a\" qualcuno.": "líbit se + dative: something is pleasing \"to\" someone.",
  "mít rád + accusativo: l'oggetto diretto.": "mít rád + accusative: the direct object.",
  "Oggetto diretto del verbo: accusativo.": "Direct object of the verb: accusative.",
  "Oggetto diretto. I maschili animati fanno l'accusativo in -a.": "Direct object. Masculine animate nouns take -a in the accusative.",
  "Oggetto diretto: i femminili in -a fanno -u.": "Direct object: feminine nouns in -a take -u.",
  "mít + accusativo: oggetto diretto.": "mít + accusative: direct object.",
  "Oggetto diretto: i neutri restano uguali al nominativo.": "Direct object: neuter nouns stay the same as the nominative.",
  "potřebovat + accusativo; i maschili inanimati restano uguali.": "potřebovat + accusative; masculine inanimate nouns stay the same.",
  "na + accusativo: con il movimento si usa l'accusativo.": "na + accusative: with movement you use the accusative.",
  "na + accusativo: movimento verso un luogo.": "na + accusative: movement towards a place.",
  "čekat na + accusativo.": "čekat na + accusative.",
  "těšit se na + accusativo.": "těšit se na + accusative.",
  "pro + accusativo: \"per\".": "pro + accusative: \"for\".",
  "přes + accusativo: \"attraverso\".": "přes + accusative: \"across\".",
  "Quando chiami qualcuno si usa il vocativo.": "When you call someone you use the vocative.",
  "Vocativo: bratr diventa bratře, come Petr diventa Petře.": "Vocative: bratr becomes bratře, just as Petr becomes Petře.",
  "Vocativo: i maschili duri fanno spesso -e.": "Vocative: hard masculine nouns often take -e.",
  "Vocativo: i femminili in -a fanno -o.": "Vocative: feminine nouns in -a take -o.",
  "Vocativo: i nomi in -ek fanno -ku.": "Vocative: nouns in -ek take -ku.",
  "Vocativo: anche il titolo dopo pane si declina.": "Vocative: the title after pane is declined too.",
  "Vocativo: syn fa synu.": "Vocative: syn becomes synu.",
  "v + locativo: stato in luogo.": "v + locative: being in a place.",
  "v/ve + locativo: stato in luogo.": "v/ve + locative: being in a place.",
  "na + locativo: senza movimento si usa il locativo.": "na + locative: without movement you use the locative.",
  "na + locativo: stato in luogo, sopra qualcosa.": "na + locative: being in a place, on top of something.",
  "o + locativo: l'argomento di cui si parla.": "o + locative: the topic you are talking about.",
  "po + locativo: \"dopo\".": "po + locative: \"after\".",
  "s + strumentale: \"insieme a\".": "s + instrumental: \"together with\".",
  "s/se + strumentale: se davanti a s per facilitare la pronuncia.": "s/se + instrumental: se before s to make pronunciation easier.",
  "s/se + strumentale: \"insieme a\".": "s/se + instrumental: \"together with\".",
  "s + strumentale: \"con\".": "s + instrumental: \"with\".",
  "Mezzo di trasporto senza preposizione: strumentale.": "Means of transport without a preposition: instrumental.",
  "před + strumentale: senza movimento, \"davanti a\".": "před + instrumental: without movement, \"in front of\".",
  "za + strumentale: senza movimento, \"dietro\".": "za + instrumental: without movement, \"behind\".",
  "pod + strumentale: senza movimento, \"sotto\".": "pod + instrumental: without movement, \"under\".",
  "nad + strumentale: \"sopra\".": "nad + instrumental: \"above\".",
  "Questa è la mia scuola.": "This is my school.",
  "Dov'è la posta?": "Where is the post office?",
  "Ecco il libro.": "Here is the book.",
  "Mia sorella è a casa.": "My sister is at home.",
  "Questa è un'auto.": "This is a car.",
  "Vado a scuola.": "I'm going to school.",
  "Vado a Praga.": "I'm going to Prague.",
  "Stasera vado al cinema.": "Tonight I'm going to the cinema.",
  "Andiamo a teatro.": "We're going to the theatre.",
  "Torno dal negozio.": "I'm coming back from the shop.",
  "Vengo via da scuola.": "I'm leaving school.",
  "Sono di Praga.": "I'm from Prague.",
  "Abito da un amico.": "I live at a friend's place.",
  "Ci vediamo vicino alla posta.": "See you near the post office.",
  "Bevo il caffè senza latte.": "I drink coffee without milk.",
  "Non posso vivere senza caffè.": "I can't live without coffee.",
  "Sono accanto a mia sorella.": "I'm next to my sister.",
  "Ho paura del cane.": "I'm afraid of the dog.",
  "Ho un bicchiere d'acqua.": "I have a glass of water.",
  "Ho una lettera del dottore.": "I have a letter from the doctor.",
  "Questo regalo è della mamma.": "This present is from Mum.",
  "Vado dal dottore.": "I'm going to the doctor's.",
  "Vado da un amico.": "I'm going to a friend's.",
  "Vado verso il tavolo.": "I'm going towards the table.",
  "Telefono alla mamma.": "I'm phoning Mum.",
  "Aiuto mia sorella.": "I'm helping my sister.",
  "Darò un regalo a mio fratello.": "I'll give my brother a present.",
  "Do un libro a mio figlio.": "I'm giving my son a book.",
  "Compro dei fiori a mia moglie.": "I'm buying my wife some flowers.",
  "Capisco l'insegnante.": "I understand the teacher.",
  "Credo alla mia amica.": "I believe my friend.",
  "Grazie a mia sorella sono qui.": "Thanks to my sister I'm here.",
  "Abito di fronte alla scuola.": "I live opposite the school.",
  "Arriverò tardi per colpa dell'autobus.": "I'll be late because of the bus.",
  "Quell'auto piace a Petr.": "Petr likes that car.",
  "A Petr piace il caffè.": "Petr likes coffee.",
  "Ogni mattina bevo acqua.": "Every morning I drink water.",
  "Vedo il cane.": "I see the dog.",
  "Conosco Petr.": "I know Petr.",
  "Cerco il libro.": "I'm looking for the book.",
  "Ho una sorella.": "I have a sister.",
  "Amo Praga.": "I love Prague.",
  "Compro un'auto.": "I'm buying a car.",
  "Ho bisogno di un computer.": "I need a computer.",
  "Vado alla posta.": "I'm going to the post office.",
  "Andiamo al castello.": "We're going to the castle.",
  "Aspetto l'autobus.": "I'm waiting for the bus.",
  "Non vedo l'ora di vedere la mia amica.": "I'm looking forward to seeing my friend.",
  "Questo regalo è per la mamma.": "This present is for Mum.",
  "Attraverso il parco.": "I'm walking across the park.",
  "Ciao, Petr!": "Hi, Petr!",
  "Ciao, fratello!": "Hi, brother!",
  "Ciao, amico!": "Hi, friend!",
  "Ciao, amica!": "Hi, friend! (to a girl)",
  "Grazie, mamma!": "Thanks, Mum!",
  "Grazie, sorella!": "Thanks, sister!",
  "Buonanotte, nonno!": "Good night, Grandpa!",
  "Buongiorno, signor dottore!": "Good morning, doctor!",
  "Vieni qui, figlio!": "Come here, son!",
  "Abito a Praga.": "I live in Prague.",
  "Sono a scuola.": "I'm at school.",
  "Siamo seduti al cinema.": "We're sitting in the cinema.",
  "Lavoro in un ristorante.": "I work in a restaurant.",
  "Lavoro in ufficio.": "I work in an office.",
  "Dormo in hotel.": "I'm sleeping in a hotel.",
  "Siamo in treno.": "We're on the train.",
  "Siamo nel parco.": "We're in the park.",
  "In città c'è molta gente.": "There are a lot of people in town.",
  "Sono alla posta.": "I'm at the post office.",
  "Il libro è sul tavolo.": "The book is on the table.",
  "Sto in strada.": "I'm standing in the street.",
  "Parliamo di Petr.": "We're talking about Petr.",
  "Leggo un libro sul cane.": "I'm reading a book about a dog.",
  "Dopo la scuola vado a casa.": "After school I go home.",
  "Vado al cinema con mio fratello.": "I'm going to the cinema with my brother.",
  "Parlo con mia sorella.": "I'm talking to my sister.",
  "Abito con un'amica.": "I live with a friend.",
  "Parlo con l'insegnante.": "I'm talking to the teacher.",
  "Con il cane vado al parco.": "I'm going to the park with the dog.",
  "Bevo il caffè con il latte.": "I drink coffee with milk.",
  "Viaggio in treno.": "I'm travelling by train.",
  "Viaggio in autobus.": "I'm travelling by bus.",
  "Vado al lavoro in auto.": "I go to work by car.",
  "Davanti alla casa c'è un'auto.": "There is a car in front of the house.",
  "Dietro la casa c'è un parco.": "There is a park behind the house.",
  "Il gatto è sotto il tavolo.": "The cat is under the table.",
  "Sopra il tavolo c'è una lampada.": "There is a lamp above the table.",
  "Ci vediamo davanti al teatro.": "See you in front of the theatre.",
  "Questo è un castello.": "This is a castle.",
  "Questo è l'insegnante.": "This is the teacher.",
  "Vado al negozio.": "I'm going to the shop.",
  "Vado in albergo.": "I'm going to the hotel.",
  "Torno dal teatro.": "I'm coming back from the theatre.",
  "Sono qui senza mio fratello.": "I'm here without my brother.",
  "Vado dal nonno.": "I'm going to Grandpa's.",
  "Aiuto la mamma.": "I'm helping Mum.",
  "Darò un regalo a mia sorella.": "I'll give my sister a present.",
  "Telefono al dottore.": "I'm phoning the doctor.",
  "Vedo la mia amica.": "I see my friend.",
  "Conosco il dottore.": "I know the doctor.",
  "Aspetto Petr.": "I'm waiting for Petr.",
  "Questo regalo è per mio fratello.": "This present is for my brother.",
  "Buongiorno, signor maestro!": "Good morning, teacher!",
  "Vieni qui, cane!": "Come here, dog!",
  "Sono nel negozio.": "I'm in the shop.",
  "Sono seduto in macchina.": "I'm sitting in the car.",
  "Parliamo della scuola.": "We're talking about school.",
  "Vado a passeggio con il nonno.": "I'm going for a walk with Grandpa.",
  "Il gatto dorme sotto la macchina.": "The cat is sleeping under the car.",
  "La nostra mamma oggi cucina una minestra di verdure fresche.": "Today our mum is cooking a soup of fresh vegetables.",
  "Chi vaří? Il soggetto sta al nominativo.": "Kdo vaří? The subject is in the nominative.",
  "Ieri sera è venuto da noi un buon amico.": "Last night a good friend came to see us.",
  "Il soggetto può stare in fondo: chi è venuto? Nominativo.": "The subject can come at the end: who came? Nominative.",
  "In fondo alla nostra strada c'è una vecchia casa.": "At the end of our street there is an old house.",
  "Na konci ulice è il luogo; chi stojí è il soggetto.": "Na konci ulice is the place; whatever stojí is the subject.",
  "A mio fratello piace soprattutto la scuola nuova.": "My brother especially likes the new school.",
  "Con líbit se la cosa che piace è il soggetto; la persona è al dativo.": "With líbit se the thing that is liked is the subject; the person is in the dative.",
  "Dopo pranzo andiamo nel ristorante caro in piazza.": "After lunch we're going to the expensive restaurant on the square.",
  "do + genitivo: anche l'aggettivo prende il genitivo, drahé.": "do + genitive: the adjective takes the genitive too, drahé.",
  "Ogni estate andiamo in una cittadina sul mare.": "Every summer we go to a little town by the sea.",
  "do + genitivo: malé město diventa malého města.": "do + genitive: malé město becomes malého města.",
  "Senza un buon amico non avrei passato quell'esame.": "Without a good friend I wouldn't have passed that exam.",
  "bez + genitivo.": "bez + genitive.",
  "Accanto alla vecchia casa c'è una piccola panetteria.": "Next to the old house there is a small bakery.",
  "vedle + genitivo: attenzione, in italiano si dice «accanto a».": "vedle + genitive: careful, in English you say just «next to».",
  "Durante il lungo viaggio abbiamo chiacchierato molto.": "During the long journey we chatted a lot.",
  "během + genitivo: durante.": "během + genitive: during.",
  "Quel regalo l'ho ricevuto dalla sorella maggiore.": "I got that present from my older sister.",
  "od + genitivo. Starší ha la stessa forma in molti casi: guarda il nome.": "od + genitive. Starší has the same form in many cases: look at the noun.",
  "Ho paura dell'esame difficile che ci aspetta venerdì.": "I'm afraid of the difficult exam waiting for us on Friday.",
  "Bát se vuole il genitivo, senza preposizione.": "Bát se takes the genitive, without a preposition.",
  "Domani devo chiamare la nostra mamma, è il suo compleanno.": "Tomorrow I have to call our mum, it's her birthday.",
  "Volat vuole il dativo: a chi? In italiano invece «chiamare qualcuno».": "Volat takes the dative: who to? In English you just «call someone».",
  "Ogni giorno aiuto il fratello minore con i compiti.": "Every day I help my younger brother with his homework.",
  "Pomáhat vuole il dativo, non l'accusativo come in italiano.": "Pomáhat takes the dative, not the accusative as in English.",
  "Ci avviciniamo piano alla vecchia casa.": "We slowly approach the old house.",
  "k + dativo: movimento verso qualcosa.": "k + dative: movement towards something.",
  "Grazie a un buon amico non ci siamo persi per strada.": "Thanks to a good friend we didn't get lost on the way.",
  "díky + dativo: grazie a.": "díky + dative: thanks to.",
  "A causa del lungo viaggio siamo arrivati molto tardi.": "Because of the long journey we arrived very late.",
  "kvůli + dativo: a causa di.": "kvůli + dative: because of.",
  "Di fronte al vecchio teatro c'è un parchetto.": "Opposite the old theatre there is a little park.",
  "naproti + dativo: di fronte a.": "naproti + dative: opposite.",
  "Per la cara nonna ho comprato dei fiori.": "I bought some flowers for my dear grandma.",
  "pro + accusativo: milá babička diventa milou babičku.": "pro + accusative: milá babička becomes milou babičku.",
  "Ieri nel corridoio ho incontrato il nuovo collega.": "Yesterday in the corridor I met the new colleague.",
  "Kolega è maschile ma finisce in -a: all'accusativo nového kolegu.": "Kolega is masculine but ends in -a: in the accusative nového kolegu.",
  "Ogni sera leggo quel vecchio libro.": "Every evening I read that old book.",
  "Číst + accusativo: che cosa leggo?": "Číst + accusative: what am I reading?",
  "Non vedo l'ora del lungo viaggio in Italia.": "I'm looking forward to the long trip to Italy.",
  "Těšit se na + accusativo.": "Těšit se na + accusative.",
  "La sera penso spesso alla nostra mamma.": "In the evening I often think of our mum.",
  "Myslet na + accusativo. Attenzione: naši (accusativo) e naší (altri casi).": "Myslet na + accusative. Careful: naši (accusative) and naší (other cases).",
  "Mi occupo della cara nonna quando è malata.": "I look after my dear grandma when she's ill.",
  "Starat se o + accusativo, non locativo.": "Starat se o + accusative, not locative.",
  "Caro amico, grazie di tutto!": "Dear friend, thank you for everything!",
  "Ti rivolgi a lui: vocativo. L'aggettivo resta uguale, cambia il nome.": "You are speaking to him: vocative. The adjective stays the same, the noun changes.",
  "Cara nonna, vengo da te domenica.": "Dear grandma, I'll come and see you on Sunday.",
  "Vocativo: -a diventa -o. L'aggettivo non cambia.": "Vocative: -a becomes -o. The adjective doesn't change.",
  "Signor Novák, può aiutarmi per favore?": "Mr Novák, could you help me, please?",
  "Vocativo: cambiano sia pan sia il cognome: pane Nováku.": "Vocative: both pan and the surname change: pane Nováku.",
  "Abitiamo in una vecchia casa vicino al centro.": "We live in an old house near the centre.",
  "Del nuovo collega oggi si parla in tutta la scuola.": "Today the whole school is talking about the new colleague.",
  "Mluvit o + locativo.": "Mluvit o + locative.",
  "Siamo rimasti a lungo nel ristorante caro.": "We sat for a long time in the expensive restaurant.",
  "v + locativo: seděli jsme indica uno stato.": "v + locative: seděli jsme describes a state.",
  "Dopo il lungo viaggio ero stanchissimo.": "After the long journey I was exhausted.",
  "po + locativo: dopo.": "po + locative: after.",
  "Nella cittadina non c'è nessun cinema.": "There is no cinema in the little town.",
  "Penso spesso alla sorella maggiore.": "I often think about my older sister.",
  "Přemýšlet o + locativo. Con myslet na invece l'accusativo.": "Přemýšlet o + locative. With myslet na, instead, the accusative.",
  "Ho parlato con il nuovo collega del lavoro.": "I talked to the new colleague about work.",
  "s + strumentale: con.": "s + instrumental: with.",
  "Andremo in gita con la macchina grande.": "We'll go on a trip in the big car.",
  "Il mezzo con cui viaggi: strumentale senza preposizione.": "The vehicle you travel by: instrumental without a preposition.",
  "Davanti al vecchio teatro la gente aspetta l'autobus.": "In front of the old theatre people are waiting for the bus.",
  "před + strumentale: nessun movimento.": "před + instrumental: no movement.",
  "Dietro la vecchia casa comincia il bosco.": "Behind the old house the forest begins.",
  "za + strumentale: dove si trova? Senza movimento.": "za + instrumental: where is it? No movement.",
  "L'anno scorso mio fratello è diventato insegnante.": "Last year my brother became a teacher.",
  "Stát se + strumentale: diventare.": "Stát se + instrumental: to become.",
  "In montagna vado con la sorella maggiore.": "I go to the mountains with my older sister.",
  "se + strumentale: se davanti a s, per la pronuncia.": "se + instrumental: se before s, for pronunciation.",
  "Dopo quel lungo viaggio in treno mi fa malissimo la testa già da ieri sera.": "After that long train journey I've had a terrible headache since last night.",
  "Trabocchetto: la testa è il soggetto, mě è la persona. Bolí mě hlava.": "Trick: the head is the subject, mě is the person. Bolí mě hlava.",
  "In quelle due settimane in montagna mi è mancato soprattutto il caffè.": "During those two weeks in the mountains I missed coffee most of all.",
  "Trabocchetto: con chybět ciò che manca è il soggetto. Il verbo al femminile lo conferma.": "Trick: with chybět the thing that is missing is the subject. The feminine verb confirms it.",
  "Ieri nel negozio di cui mi parlava sempre mia sorella ho comprato delle scarpe.": "Yesterday I bought some shoes in the shop my sister always used to tell me about.",
  "La frase con kterém ha un suo soggetto: chi raccontava? Nominativo.": "The clause with kterém has its own subject: who used to tell? Nominative.",
  "Quel libro che mi hai tanto chiesto te lo porterà domani mio fratello.": "My brother will bring you that book you kept asking me for tomorrow.",
  "L'oggetto è in testa alla frase e il soggetto in fondo: chi porterà? Nominativo.": "The object is at the start of the sentence and the subject at the end: who will bring? Nominative.",
  "A quella vecchia signora all'angolo della strada ieri in tram è caduto il libro.": "Yesterday on the tram that old lady from the street corner dropped her book.",
  "La frase inizia col dativo: a chi? Quello che cade è il soggetto.": "The sentence starts with the dative: to whom? What falls is the subject.",
  "Non capisco perché a mio fratello piaccia sempre così tanto il lavoro.": "I don't understand why my brother always enjoys work so much.",
  "Bavit: la persona è all'accusativo, ciò che diverte è il soggetto.": "Bavit: the person is in the accusative, what is enjoyable is the subject.",
  "Senza quel vecchio ma ancora affidabile tram non arriverei al lavoro.": "Without that old but still reliable tram I wouldn't get to work.",
  "Bez è lontano, ma comanda ancora: genitivo. Tramvaj in ceco è femminile.": "Bez is far away, but it still governs: genitive. Tramvaj is feminine in Czech.",
  "Accanto a quel vecchio cinema, chiuso da tempo, hanno costruito un nuovo hotel.": "Next to that old cinema, closed for a long time, they have built a new hotel.",
  "Vedle comanda tutto il gruppo, fino al nome: genitivo.": "Vedle governs the whole group, up to the noun: genitive.",
  "Invece di quel ristorante caro e, secondo tutte le recensioni, del tutto inutile siamo andati al pub.": "Instead of that expensive and, according to all the reviews, completely useless restaurant we went to the pub.",
  "Místo + genitivo. Podle všech recenzí è solo un inciso.": "Místo + genitive. Podle všech recenzí is just an aside.",
  "Ieri sera tornando a casa hai notato quel cagnolino un po' triste?": "Yesterday evening on your way home did you notice that slightly sad little dog?",
  "Všimnout si vuole il genitivo, senza preposizione. E pes perde la e: psa.": "Všimnout si takes the genitive, without a preposition. And pes loses its e: psa.",
  "La nostra famiglia stima moltissimo da tanti anni quel vecchio dottore.": "Our family has greatly respected that old doctor for many years.",
  "Vážit si + genitivo, non dativo: quel si inganna.": "Vážit si + genitive, not dative: that si is misleading.",
  "Quest'anno parteciperò per la prima volta a quell'esame di stato difficilissimo.": "This year for the first time I'll take part in that extremely difficult state exam.",
  "Zúčastnit se + genitivo, senza na.": "Zúčastnit se + genitive, without na.",
  "A parte quel lungo e sgradevolissimo temporale abbiamo avuto una bella vacanza.": "Apart from that long and very unpleasant storm we had a lovely holiday.",
  "Kromě + genitivo: a parte.": "Kromě + genitive: apart from.",
  "Nonostante tutto quello che dicono di lui al lavoro, credo ancora al capo.": "Despite everything they say about him at work, I still believe the boss.",
  "Il verbo è in fondo e decide lui: věřit + dativo.": "The verb is at the end and it decides: věřit + dative.",
  "Nonostante quella pioggia terribile, durata tutto il giorno, siamo andati in gita.": "Despite that terrible rain, which lasted all day, we went on a trip.",
  "Navzdory + dativo. Déšť cambia radice: dešti.": "Navzdory + dative. Déšť changes its stem: dešti.",
  "Di fronte a quel grande hotel, appena ristrutturato, abita mia sorella.": "Opposite that big hotel, just renovated, lives my sister.",
  "Naproti + dativo, anche con due aggettivi in mezzo.": "Naproti + dative, even with two adjectives in between.",
  "Ogni sabato pomeriggio dedico ore intere alla mia vecchia nonna.": "Every Saturday afternoon I spend whole hours with my old grandma.",
  "Věnovat se + dativo: a chi mi dedico?": "Věnovat se + dative: who do I give my time to?",
  "I ragazzi dopo la scuola ridono sempre di quel nuovo insegnante.": "After school the boys always laugh at that new teacher.",
  "Smát se + dativo: in italiano si dice «ridere di».": "Smát se + dative: in English you «laugh at» someone.",
  "Quella bella casa vicino al bosco, che hanno venduto così a lungo, ora appartiene al vicino.": "That beautiful house by the forest, which they spent so long selling, now belongs to the neighbour.",
  "Patřit + dativo: a chi appartiene?": "Patřit + dative: who does it belong to?",
  "Quando sono arrivato a casa, ho messo la borsa dritta sul tavolo.": "When I got home, I put the bag straight on the table.",
  "Trabocchetto: položit è movimento, quindi na + accusativo, non locativo.": "Trick: položit is movement, so na + accusative, not locative.",
  "Il gatto si è arrampicato fino in cima all'albero e non voleva scendere.": "The cat climbed up to the top of the tree and didn't want to come down.",
  "Vylézt è movimento verso l'alto: na + accusativo.": "Vylézt is movement upwards: na + accusative.",
  "La bici l'ho solo appoggiata a quel vecchio muro davanti al negozio.": "I only leaned the bike against that old wall in front of the shop.",
  "O ha due casi: opřít o vuole l'accusativo; mluvit o il locativo.": "O has two cases: opřít o takes the accusative; mluvit o the locative.",
  "In quell'ufficio mi hanno chiesto solo del contratto.": "At that office they only asked me about the contract.",
  "Ptát se na + accusativo. Na tom úřadě è un'altra cosa: locativo di luogo.": "Ptát se na + accusative. Na tom úřadě is something else: locative of place.",
  "Nessuno della nostra famiglia si è mai interessato molto al mio lavoro.": "Nobody in our family has ever been very interested in my work.",
  "Zajímat se o + accusativo. Moji (con la i corta) è il segnale.": "Zajímat se o + accusative. Moji (with a short i) is the signal.",
  "Quel vecchio libro di cui mi hai parlato alla fine l'ho trovato in biblioteca.": "I finally found that old book you told me about in the library.",
  "Trabocchetto: o které riguarda solo la frase interna. Il verbo vero è našel: accusativo.": "Trick: o které belongs only to the inner clause. The real verb is našel: accusative.",
  "Mi scusi, dottoressa, ancora una domanda, per favore.": "Excuse me, doctor, one more question, please.",
  "Ti rivolgi a lei: paní non cambia, doktorka diventa doktorko.": "You are speaking to her: paní doesn't change, doktorka becomes doktorko.",
  "Egregio signor Novák, Le comunichiamo con piacere che è stato accettato.": "Dear Mr Novák, we are pleased to inform you that you have been accepted.",
  "Trabocchetto: vážený resta uguale, ma pan e il cognome vanno al vocativo.": "Trick: vážený stays the same, but pan and the surname go into the vocative.",
  "Aspettami, Tomáš, vengo con te!": "Wait for me, Tomáš, I'm coming with you!",
  "Nomi in -š: il vocativo prende -i, Tomáši.": "Names in -š: the vocative takes -i, Tomáši.",
  "Abbiamo cercato le chiavi ovunque, e invece erano sempre state sul tavolo.": "We looked for the keys everywhere, and they had been on the table all along.",
  "Ležet è uno stato: na + locativo. Hledali inganna, ma non comanda qui.": "Ležet is a state: na + locative. Hledali is misleading, but it doesn't govern here.",
  "Il gatto è rimasto tutto il pomeriggio sul tetto a guardare giù.": "The cat stayed on the roof all afternoon looking down.",
  "Sedět: nessun movimento, na + locativo. Ch diventa š: střeše.": "Sedět: no movement, na + locative. Ch becomes š: střeše.",
  "Dopo quel lungo e stancantissimo viaggio ci siamo addormentati subito.": "After that long and exhausting journey we fell asleep at once.",
  "Po comanda il locativo, anche da lontano.": "Po governs the locative, even from a distance.",
  "In quella vecchia casa, ma ben restaurata, abitano solo studenti.": "In that old but well-restored house only students live.",
  "v + locativo, stato in luogo. Dům cambia: domě.": "v + locative, being in a place. Dům changes: domě.",
  "Di quell'incidente di ieri, per fortuna non grave, hanno scritto anche sui giornali.": "They even wrote in the newspapers about yesterday's accident, which luckily wasn't serious.",
  "Psát o + locativo. L'inciso naštěstí allontana solo il nome.": "Psát o + locative. The aside naštěstí just moves the noun further away.",
  "Da quando abito a Praga, ogni giorno mi manca la mamma.": "Since I've been living in Prague, I miss Mum every day.",
  "Stýskat se po + locativo: in italiano invece «mi manca».": "Stýskat se po + locative: in English you just say «I miss».",
  "Fra quella vecchia casa e il nuovo hotel passa una stradina.": "A little street runs between that old house and the new hotel.",
  "Mezi + strumentale, per entrambi i nomi: nessun movimento.": "Mezi + instrumental, for both nouns: no movement.",
  "Dietro quel grande castello, abbandonato da tempo, comincia il bosco.": "Behind that big castle, abandoned long ago, the forest begins.",
  "za + strumentale: il bosco non si muove, sta lì.": "za + instrumental: the forest doesn't move, it is just there.",
  "Con quella mia sorella maggiore, molto più intelligente, non litigo mai.": "I never argue with that older sister of mine, who is much cleverer.",
  "s + strumentale. O dost è un altro «o», non comanda il nome.": "s + instrumental. O dost is a different «o», it doesn't govern the noun.",
  "Prima di quell'esame importante e, a sentire tutti, difficilissimo non ho dormito per niente.": "Before that important and, according to everyone, extremely difficult exam I didn't sleep at all.",
  "před + strumentale, anche per il tempo. Podle všech è un inciso.": "před + instrumental, for time too. Podle všech is an aside.",
  "Mio fratello, dopo lunghi studi, è finalmente diventato dottore.": "After long studies my brother has finally become a doctor.",
  "Stát se + strumentale. Po dlouhém studiu è un'altra parte della frase.": "Stát se + instrumental. Po dlouhém studiu is another part of the sentence.",
  "Tutta la mattina in ufficio mi sono occupato solo di quel nuovo contratto.": "All morning at the office I dealt only with that new contract.",
  "Zabývat se + strumentale, senza preposizione.": "Zabývat se + instrumental, without a preposition.",
  "Livello": "Level",
  "Semplice: frasi brevi, singolare e plurale": "Easy: short sentences, singular and plural",
  "Medio: aggettivi, verbi e due spazi": "Medium: adjectives, verbs and two gaps",
  "Difficile: più spazi, frasi lunghe e trabocchetti": "Hard: more gaps, long sentences and tricks",
  "A Praga ci sono molti teatri.": "There are many theatres in Prague.",
  "hodně + genitivo plurale.": "hodně + genitive plural.",
  "Ho cinque amici.": "I have five friends.",
  "Da cinque in su: genitivo plurale.": "From five upwards: genitive plural.",
  "Ho due sorelle.": "I have two sisters.",
  "Dva, tři, čtyři + accusativo plurale (qui uguale al nominativo).": "Dva, tři, čtyři + accusative plural (here the same as the nominative).",
  "In città ci sono sei alberghi.": "There are six hotels in town.",
  "Quanti fratelli hai?": "How many brothers do you have?",
  "kolik + genitivo plurale.": "kolik + genitive plural.",
  "I bambini giocano nei parchi.": "The children play in the parks.",
  "v + locativo: dove? park → v parcích (k diventa c).": "v + locative: where? park → v parcích (k becomes c).",
  "Scrivo una lettera alle amiche.": "I'm writing a letter to my friends.",
  "A chi scrivo? Dativo, senza preposizione.": "Who am I writing to? Dative, without a preposition.",
  "Abitiamo tra gli alberi.": "We live among the trees.",
  "mezi + strumentale, senza movimento.": "mezi + instrumental, without movement.",
  "Mi piace girare per i negozi.": "I like going round the shops.",
  "po + locativo: in giro per.": "po + locative: around.",
  "Stasera andiamo dai vicini.": "Tonight we're going to the neighbours'.",
  "k + dativo: da qualcuno.": "k + dative: to someone's place.",
  "Parliamo spesso degli insegnanti.": "We often talk about the teachers.",
  "o + locativo; učitel ha il plurale in -ích.": "o + locative; učitel has the plural in -ích.",
  "Non posso vivere senza libri.": "I can't live without books.",
  "Mi piace guardare i cani.": "I like watching dogs.",
  "dívat se na + accusativo.": "dívat se na + accusative.",
  "Davanti alle case c'è gente.": "There are people in front of the houses.",
  "před + strumentale, senza movimento.": "před + instrumental, without movement.",
  "Aiuto le mie sorelle con i compiti.": "I help my sisters with their homework.",
  "pomáhat + dativo, senza preposizione.": "pomáhat + dative, without a preposition.",
  "A scuola abbiamo computer nuovi.": "We have new computers at school.",
  "mít + accusativo.": "mít + accusative.",
  "Questo regalo è per gli amici.": "This present is for our friends.",
  "pro + accusativo; kamarádi → pro kamarády.": "pro + accusative; kamarádi → pro kamarády.",
  "In piazza ci sono cinque ristoranti.": "There are five restaurants on the square.",
  "Chiedo la strada ai vicini.": "I ask the neighbours the way.",
  "ptát se + genitivo: chiedere a qualcuno.": "ptát se + genitive: to ask someone.",
  "Ho paura dei cani.": "I'm afraid of dogs.",
  "bát se + genitivo, senza preposizione.": "bát se + genitive, without a preposition.",
  "Vado al cinema con le amiche.": "I'm going to the cinema with my friends.",
  "I turisti girano per le strade.": "The tourists walk around the streets.",
  "Ringrazio gli amici per l'aiuto.": "I thank my friends for their help.",
  "děkovat + dativo, senza preposizione.": "děkovat + dative, without a preposition.",
  "La sera passano pochi treni.": "In the evening few trains run.",
  "málo + genitivo plurale.": "málo + genitive plural.",
  "In quei teatri si recita in ceco.": "In those theatres they perform in Czech.",
  "v + locativo: dove?": "v + locative: where?",
  "In città ci sono molte scuole.": "There are many schools in town.",
  "Il nostro figlio piccolo ha paura del cane.": "Our little son is afraid of the dog.",
  "Chiamo subito il medico.": "I'll call the doctor right away.",
  "zavolat (al telefono) + dativo: a chi?": "zavolat (on the phone) + dative: who to?",
  "Ogni giorno aiuto la mamma.": "Every day I help Mum.",
  "Lo chiedo all'insegnante.": "I'll ask the teacher.",
  "zeptat se + genitivo: chiedere a qualcuno.": "zeptat se + genitive: to ask someone.",
  "Mi fido del mio amico.": "I trust my friend.",
  "věřit + dativo, senza preposizione.": "věřit + dative, without a preposition.",
  "Dallo a tua sorella.": "Give it to your sister.",
  "dát + dativo: a chi?": "dát + dative: who to?",
  "Ieri ho incontrato Petr.": "Yesterday I met Petr.",
  "potkat + accusativo; maschile animato: Petra.": "potkat + accusative; masculine animate: Petra.",
  "Il figlio è diventato insegnante.": "The son became a teacher.",
  "stát se + strumentale.": "stát se + instrumental.",
  "A Brno vado in treno.": "I'm going to Brno by train.",
  "Mi manca la nonna.": "I miss Grandma.",
  "Trabocchetto: chi manca è il soggetto, nominativo.": "Trick: whoever is missed is the subject, nominative.",
  "Oggi la nonna ha freddo.": "Grandma is cold today.",
  "Je mi zima: chi ha freddo sta al dativo.": "Je mi zima: whoever is cold is in the dative.",
  "Mi piacciono quei libri.": "I like those books.",
  "Trabocchetto: ciò che piace è il soggetto, nominativo.": "Trick: what is liked is the subject, nominative.",
  "Mi fa male la testa.": "I have a headache.",
  "Trabocchetto: ciò che fa male è il soggetto, nominativo.": "Trick: what hurts is the subject, nominative.",
  "Nelle piccole città ci sono molti ristoranti.": "There are many restaurants in the small towns.",
  "v + locativo; mnoho + genitivo plurale.": "v + locative; mnoho + genitive plural.",
  "Ho dato al fratello minore quel vecchio libro.": "I gave my younger brother that old book.",
  "A chi? dativo. Che cosa? accusativo.": "Who to? dative. What? accusative.",
  "La mamma racconta ai figli delle vecchie case.": "Mum tells the children about the old houses.",
  "vyprávět + dativo (a chi); o + locativo.": "vyprávět + dative (who to); o + locative.",
  "Senza buoni amici non vado a Praga.": "Without good friends I'm not going to Prague.",
  "bez + genitivo; do + genitivo.": "bez + genitive; do + genitive.",
  "Scrivi al vicino dell'incidente.": "Write to the neighbour about the accident.",
  "psát + dativo (a chi); o + locativo.": "psát + dative (who to); o + locative.",
  "Chiedi all'insegnante dell'esame.": "Ask the teacher about the exam.",
  "zeptat se + genitivo; na + accusativo.": "zeptat se + genitive; na + accusative.",
  "Con la sorella maggiore siamo andati a teatro.": "We went to the theatre with our older sister.",
  "se + strumentale; do + genitivo.": "se + instrumental; do + genitive.",
  "Aiuto la nonna con il lavoro.": "I help Grandma with the work.",
  "pomáhat + dativo; s + strumentale.": "pomáhat + dative; s + instrumental.",
  "Davanti alla scuola nuova aspettano molte auto.": "Lots of cars are waiting in front of the new school.",
  "před + strumentale; hodně + genitivo plurale.": "před + instrumental; hodně + genitive plural.",
  "Quanti alberghi ci sono a Praga?": "How many hotels are there in Prague?",
  "kolik + genitivo plurale; v + locativo.": "kolik + genitive plural; v + locative.",
  "Tutta la sera abbiamo parlato dei lunghi viaggi.": "All evening we talked about long journeys.",
  "o + locativo plurale: -ých, -ách.": "o + locative plural: -ých, -ách.",
  "I nostri bambini hanno paura delle macchine grandi.": "Our children are afraid of big cars.",
  "Quest'anno in città hanno costruito cinque scuole nuove.": "This year they built five new schools in town.",
  "In quella foto ci sono le sorelle maggiori.": "In that photo there are the older sisters.",
  "Chi c'è nella foto? Soggetto plurale, nominativo.": "Who is in the photo? Plural subject, nominative.",
  "Ringrazio i buoni amici per l'aiuto.": "I thank my good friends for their help.",
  "A lungo non sono riuscito a dimenticare gli esami difficili.": "For a long time I couldn't forget the difficult exams.",
  "zapomenout na + accusativo.": "zapomenout na + accusative.",
  "I turisti si interessano soprattutto ai vecchi teatri.": "The tourists are especially interested in the old theatres.",
  "zajímat se o + accusativo.": "zajímat se o + accusative.",
  "Preferisco evitare i ristoranti cari.": "I'd rather avoid expensive restaurants.",
  "vyhýbat se + dativo, senza preposizione.": "vyhýbat se + dative, without a preposition.",
  "Quella ditta cerca nuovi colleghi.": "That company is looking for new colleagues.",
  "hledat + accusativo; noví kolegové → nové kolegy.": "hledat + accusative; noví kolegové → nové kolegy.",
  "Non mi fido molto dei vicini.": "I don't really trust the neighbours.",
  "La nonna cuoce dolci per i fratelli minori.": "Grandma bakes cakes for the younger brothers.",
  "pro + accusativo; bratři → pro bratry.": "pro + accusative; bratři → pro bratry.",
  "Ieri ho mostrato alla cara nonna le foto delle piccole città e le ho raccontato del lungo viaggio.": "Yesterday I showed my dear grandma the photos of the small towns and told her about the long journey.",
  "ukázat + dativo; fotky + genitivo (di che cosa?); o + locativo.": "ukázat + dative; fotky + genitive (of what?); o + locative.",
  "Mio fratello minore ha paura dei cani, ma non ha per niente paura del temporale.": "My younger brother is afraid of dogs, but he's not afraid of the storm at all.",
  "bát se + genitivo, in tutte e due le parti.": "bát se + genitive, in both parts.",
  "Il capo ha ringraziato i nuovi colleghi ed è andato a pranzo con un buon amico.": "The boss thanked the new colleagues and went to lunch with a good friend.",
  "poděkovat + dativo; s + strumentale.": "poděkovat + dative; s + instrumental.",
  "Per colpa dell'incidente siamo arrivati tardi, perché abbiamo aspettato a lungo il tram.": "Because of the accident we arrived late, because we waited a long time for the tram.",
  "kvůli + dativo; čekat na + accusativo.": "kvůli + dative; čekat na + accusative.",
  "I genitori chiedevano agli insegnanti se i bambini non avessero paura degli esami difficili.": "The parents asked the teachers whether the children were afraid of the difficult exams.",
  "ptát se + genitivo; bát se + genitivo.": "ptát se + genitive; bát se + genitive.",
  "Sotto il tavolo c'era il cane e tra gli alberi giocavano i bambini.": "The dog was under the table and the children were playing among the trees.",
  "pod e mezi + strumentale, senza movimento.": "pod and mezi + instrumental, without movement.",
  "Per tutta la settimana abbiamo abitato in albergo e siamo andati in autobus per le piccole città.": "For the whole week we stayed in a hotel and went round the small towns by bus.",
  "v + locativo; mezzo senza preposizione: strumentale; po + locativo.": "v + locative; vehicle without a preposition: instrumental; po + locative.",
  "Da quando vive da sola, alla nonna mancano soprattutto i buoni amici.": "Since she has been living alone, Grandma misses her good friends most of all.",
  "A chi mancano? dativo. Chi manca è il soggetto: nominativo plurale.": "Who misses them? dative. Whoever is missed is the subject: nominative plural.",
  "Ai turisti che si interessano ai vecchi teatri consigliamo la visita dei castelli.": "To tourists who are interested in old theatres we recommend a tour of the castles.",
  "zajímat se o + accusativo; prohlídka + genitivo (di che cosa?).": "zajímat se o + accusative; prohlídka + genitive (of what?).",
  "Senza i nuovi colleghi il capo non avrebbe mai firmato quel contratto.": "Without the new colleagues the boss would never have signed that contract.",
  "bez + genitivo; chi firma è il soggetto: nominativo.": "bez + genitive; whoever signs is the subject: nominative.",
  "Il nonno ha dato ai figli i soldi per il lungo viaggio.": "Grandpa gave the children the money for the long journey.",
  "dát + dativo; na + accusativo (scopo).": "dát + dative; na + accusative (purpose).",
  "La polizia ha chiesto ai vicini dell'incidente.": "The police asked the neighbours about the accident.",
  "Dietro il castello scorre un fiume e davanti alla scuola nuova c'è un piccolo parco.": "Behind the castle a river flows and in front of the new school there is a small park.",
  "za e před + strumentale, senza movimento.": "za and před + instrumental, without movement.",
  "Di' a tua sorella che mi scuso con gli amici per tutto.": "Tell your sister that I apologise to our friends for everything.",
  "říct + dativo; omlouvat se + dativo.": "říct + dative; omlouvat se + dative.",
  "Quanti computer hanno in quell'ufficio?": "How many computers do they have in that office?",
  "Dopo il lavoro siamo andati al cinema con le amiche.": "After work we went to the cinema with our friends.",
  "po + locativo (tempo); s + strumentale; do + genitivo.": "po + locative (time); s + instrumental; do + genitive.",
  "L'insegnante si è occupato tutto il giorno degli esami difficili e la sera ha mandato una mail alle mamme.": "The teacher spent the whole day dealing with the difficult exams and in the evening sent an email to the mums.",
  "zabývat se + strumentale; poslat + dativo.": "zabývat se + instrumental; poslat + dative.",
  "Tra la posta e la scuola nuova c'è solo una strada stretta.": "Between the post office and the new school there is just a narrow street.",
  "mezi + strumentale, per tutte e due le parole.": "mezi + instrumental, for both words.",
  "singolare": "singular",
  "plurale": "plural",
  "Parole:": "Words:"
};
