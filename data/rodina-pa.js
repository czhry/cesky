'use strict';

/* Venerdì: freddo. Si prepara la festa: il palco coi pompieri, i koláče, Tomáš cameriere, e Klárka risolve il giallo. */
STORIES.push(
  { id: 'pa_plakat', day: 'pa', trigger: { at: 450 }, title: ['Il manifesto della festa', 'Plakát na posvícení', 'Афіша свята', 'The fair poster'],
    steps: [{ who: 'klarka', target: { npc: 'kuba' }, node: 'pa_pk1', after: 480, goal: ['A scuola: il manifesto con Kuba', 'Ve škole: plakát s Kubou', 'У школі: афіша з Кубою', 'At school: the poster with Kuba'] }] },
  { id: 'pa_auto', day: 'pa', unless: 'dodavka', trigger: { at: 570 }, start: { flag: { slow: true } }, title: ['Di nuovo una gomma bucata!', 'Zase píchlá guma!', 'Знову пробите колесо!', 'Another flat tyre!'],
    steps: [{ who: 'tata', target: { npc: 'mechanik' }, node: 'pa_au1', effect: { flag: { slow: false } }, goal: ['Il furgone va piano: dal meccanico', 'Dodávka jede pomalu: k mechanikovi', 'Фургон їде повільно: до механіка', 'The van is slow: to the mechanic'] }] },
  { id: 'pa_lavice', day: 'pa', trigger: { at: 600 }, title: ['Il palco per la festa', 'Pódium na posvícení', 'Сцена на свято', 'The stage for the fair'],
    steps: [{ who: 'tata', target: { npc: 'hasic' }, node: 'pa_la1', after: 840, goal: ['Dalle 14: aiuta i pompieri col palco', 'Od 14: pomoz hasičům s pódiem', 'Після 14: допоможи пожежникам зі сценою', 'From 2 pm: help the firemen with the stage'] }] },
  { id: 'pa_kolace', day: 'pa', trigger: { at: 720 }, title: ['I koláče della nonna', 'Babiččiny koláče', 'Бабусині колачі', 'Grandma’s koláče'],
    steps: [
      { who: 'babicka', target: { place: 'kuchyn' }, node: 'pa_ko1', goal: ['A casa: prepara i koláče per sabato', 'Doma: upeč koláče na sobotu', 'Удома: спечи колачі на суботу', 'At home: bake the koláče for Saturday'] },
      { who: 'tomas', target: { npc: 'starosta' }, node: 'pa_ko3', after: 930, goal: ['Porta i koláče alla moglie del sindaco', 'Odnes koláče paní starostové', 'Віднеси колачі дружині старости', 'Take the koláče to the mayor’s wife'] }
    ] },
  { id: 'pa_brigada', day: 'pa', trigger: { at: 780 }, title: ['Tomáš fa il cameriere', 'Tomáš na brigádě', 'Томаш на підробітку', 'Tomáš waits tables'],
    steps: [
      { who: 'tomas', target: { npc: 'hospodsky' }, node: 'pa_br1', goal: ['All’osteria: Franta cerca un aiuto', 'V hospodě: Franta hledá pomocníka', 'У корчмі: Франта шукає помічника', 'At the pub: Franta needs a helper'] },
      { who: 'tomas', target: { npc: 'vacek' }, node: 'pa_br2', goal: ['Prendi l’ordinazione del signor Vacek', 'Vezmi objednávku od pana Vacka', 'Прийми замовлення в пана Вацека', 'Take Mr Vacek’s order'] },
      { who: 'tomas', target: { npc: 'hospodsky' }, node: 'pa_br4', goal: ['Fine del turno: dal capo', 'Konec směny: za šéfem', 'Кінець зміни: до шефа', 'End of shift: to the boss'] }
    ] },
  { id: 'pa_patrani', day: 'pa', trigger: { at: 900, clues: 3 }, title: ['Klárka la detective', 'Detektivka Klárka', 'Детективка Кларка', 'Klárka the detective'],
    steps: [{ who: 'klarka', target: { npc: 'kriz' }, node: 'pa_pt1', goal: ['Con gli indizi del quaderno, vai dal signor Kříž', 'Se stopami ze sešitu jdi za panem Křížem', 'Із підказками із зошита йди до пана Кржіжа', 'With the clues in the notebook, go to Mr Kříž'] }] },
  { id: 'pa_caj', day: 'pa', trigger: { at: 660 }, title: ['Un raffreddore', 'Rýma', 'Нежить', 'A cold'],
    steps: [{ who: 'mama', target: { customer: { name: 'Paní Horáková', look: 'granny2' } }, node: 'pa_cj1', goal: ['Una cliente col raffreddore', 'Zákaznice s rýmou', 'Клієнтка з нежиттю', 'A customer with a cold'] }],
    fail: ['La signora Horáková è andata in farmacia.', 'Paní Horáková šla do lékárny.', 'Пані Горакова пішла в аптеку.', 'Mrs Horáková went to the pharmacy.'] },
  { id: 'pa_vecere', day: 'pa', trigger: { at: 990 }, title: ['Cena in famiglia', 'Rodinná večeře', 'Сімейна вечеря', 'Family dinner'],
    steps: [{ who: 'klarka', target: { member: 'babicka' }, node: 'pa_ve1', goal: ['Cosa c’è per cena? Chiedi alla nonna', 'Co je k večeři? Zeptej se babičky', 'Що на вечерю? Спитай бабусю', 'What’s for dinner? Ask Grandma'] }] }
);

Object.assign(NODES, {
  pa_pk1: QS('Kuba', 'Klárko, píšeme plakát na posvícení. Kdy to je?',
    ['Klárka, scriviamo il manifesto della festa. Quand’è?', 'Кларко, пишемо афішу свята. Коли воно?', 'Klárka, we’re writing the fair poster. When is it?'],
    ['Sabato: i giorni vogliono v + accusativo.', 'V sobotu: v + 4. pád.', 'У суботу: v + знахідний.', 'On Saturday: days take v + accusative.'],
    'Posvícení bude v ___.', 'sobotu', ['sabato', 'суботу', 'Saturday'],
    ['V + accusativo con i giorni: v sobotu.', 'Kdy? V sobotu (4. pád).', 'Коли? V sobotu (знахідний).', 'V + accusative with days: v sobotu.'],
    [['sobotě', ['V sobotě è antiquato o vuol dire «dentro il sabato»: si dice v sobotu.', 'Říká se v sobotu.', 'Кажуть v sobotu.', 'People say v sobotu.']], ['sobota', ['Sobota è il nominativo: dopo v serve sobotu.', 'V + 4. pád: sobotu.', 'Після v — sobotu.', 'Sobota is the nominative: after v you need sobotu.']]],
    { next: 'pa_pk2' }),
  pa_pk2: QS('Kuba', 'A v kolik hodin to začíná?',
    ['E a che ora comincia?', 'А о котрій годині починається?', 'And what time does it start?'],
    ['Alle due: con 2, 3, 4 si dice hodiny.', 'Ve dvě: po 2, 3, 4 hodiny.', 'О другій: після 2, 3, 4 — hodiny.', 'At two: with 2, 3, 4 you say hodiny.'],
    'Začátek ve dvě ___.', 'hodiny', ['ore', 'години', 'o’clock'],
    ['Ve dvě hodiny: dopo dvě, tři, čtyři si usa hodiny.', 'Dvě, tři, čtyři hodiny; pět hodin.', 'Dvě, tři, čtyři hodiny; pět hodin.', 'Ve dvě hodiny: after dvě, tři, čtyři you use hodiny.'],
    [['hodin', ['Hodin da cinque in su (pět hodin); con dvě: hodiny.', 'Hodin až od pěti.', 'Hodin — від п’яти.', 'Hodin from five up (pět hodin); with dvě: hodiny.']], ['hodina', ['Hodina è singolare (jedna hodina); con dvě: hodiny.', 'Jedna hodina, dvě hodiny.', 'Jedna hodina, dvě hodiny.', 'Hodina is singular (jedna hodina); with dvě: hodiny.']]]),

  pa_au1: Q('Automechanik', 'Zase vy, pane Nováku? Zase píchlá guma?',
    ['Di nuovo lei, signor Novák? Di nuovo una gomma bucata?', 'Знову ви, пане Новаку? Знову пробите колесо?', 'You again, Mr Novák? Another flat tyre?'],
    ['Sì, purtroppo: e ti serve per oggi pomeriggio.', 'Bohužel ano: a potřebuješ ji do odpoledne.', 'На жаль, так: і тобі треба до обіду.', 'Yes, unfortunately: and you need it by this afternoon.'],
    ['Bohužel ano. Stihnete to do odpoledne?', ['Purtroppo sì. Ce la fa per oggi pomeriggio?', 'На жаль, так. Встигнете до обіду?', 'I’m afraid so. Can you manage it by this afternoon?'],
      ['Stihnout = fare in tempo. Do + genitivo: do odpoledne.', 'Stihnout. Do odpoledne (2. pád).', 'Stihnout — встигнути. Do odpoledne.', 'Stihnout = to manage in time. Do + genitive: do odpoledne.']],
    ['Bohužel ano. Stihnete to do odpoledni?', ['Do + genitivo: odpoledne resta odpoledne.', 'Do odpoledne.', 'Do odpoledne.', 'Do + genitive: odpoledne stays odpoledne.']],
    ['Bohužel ano. Stihneš to do odpoledne?', ['Al meccanico si dà del lei: stihnete.', 'Mechanikovi vykáš: stihnete.', 'До механіка на «ви»: stihnete.', 'With the mechanic use the formal: stihnete.']]),

  pa_la1: QP('Hasič Láďa', 'Pane Nováku, díky, že jste přišel! Stavíme pódium. Budete mi podávat nářadí?',
    ['Signor Novák, grazie di essere venuto! Montiamo il palco. Mi passa gli attrezzi?', 'Пане Новаку, дякую, що прийшли! Ставимо сцену. Подаватимете мені інструменти?', 'Mr Novák, thanks for coming! We’re building the stage. Will you hand me the tools?'],
    ['Passa l’attrezzo che ti chiede (all’accusativo).', 'Podej nářadí, které chce (4. pád).', 'Подай інструмент, який просить (знахідний).', 'Hand over the tool he asks for (accusative).'],
    { ask: 'Podejte mi {acc}!', next: 'pa_la2', items: [
      { nom: 'kladivo', acc: 'kladivo', icon: '🔨', tr: ['il martello', 'молоток', 'the hammer'] },
      { nom: 'klíč', acc: 'klíč', icon: '🔧', tr: ['la chiave inglese', 'ключ', 'the spanner'] },
      { nom: 'metr', acc: 'metr', icon: '📏', tr: ['il metro', 'метр', 'the tape measure'] },
      { nom: 'nůžky', acc: 'nůžky', icon: '✂️', tr: ['le forbici', 'ножиці', 'the scissors'] },
      { nom: 'baterka', acc: 'baterku', icon: '🔦', tr: ['la torcia', 'ліхтарик', 'the torch'] },
      { nom: 'helma', acc: 'helmu', icon: '⛑️', tr: ['il casco', 'каска', 'the helmet'] },
      { nom: 'sekera', acc: 'sekeru', icon: '🪓', tr: ['l’ascia', 'сокира', 'the axe'] }
    ] }),
  pa_la2: Q('Hasič Láďa', 'Hotovo! Pódium stojí. Zítra tu bude hrát muzika až do večera.',
    ['Fatto! Il palco è in piedi. Domani qui suonerà la musica fino a sera.', 'Готово! Сцена стоїть. Завтра тут гратиме музика до вечора.', 'Done! The stage is up. Tomorrow the band will play here until the evening.'],
    ['Dite che sarà una bella festa.', 'Řekni, že to bude krásné posvícení.', 'Скажи, що буде гарне свято.', 'Say it will be a lovely fair.'],
    ['To bude krásné posvícení!', ['Sarà una festa bellissima!', 'Це буде гарне свято!', 'It’ll be a lovely fair!'],
      ['Posvícení è neutro: krásné. To bude: futuro di být.', 'Posvícení: krásné (střední rod).', 'Posvícení — середній рід: krásné.', 'Posvícení is neuter: krásné. To bude: future of být.'], { earn: 200 }],
    ['To bude krásný posvícení!', ['Krásný è maschile; posvícení è neutro: krásné.', 'Posvícení je střední rod: krásné.', 'Posvícení — середній рід: krásné.', 'Krásný is masculine; posvícení is neuter: krásné.']],
    ['To byl krásné posvícení!', ['Byl è passato: la festa è domani, bude.', 'Zítra: bude.', 'Завтра: bude.', 'Byl is past: the fair is tomorrow, bude.']]),

  pa_ko1: QS('Babička', 'Tak, koláče. Nejdřív těsto: kolik mouky?',
    ['Allora, i koláče. Prima l’impasto: quanta farina?', 'Отже, колачі. Спочатку тісто: скільки борошна?', 'Right, koláče. First the dough: how much flour?'],
    ['Mezzo chilo di farina: dopo půl kila, genitivo.', 'Půl kila mouky: 2. pád.', 'Пів кіло борошна: родовий.', 'Half a kilo of flour: genitive after půl kila.'],
    'Do těsta dám půl kila ___.', 'mouky', ['di farina', 'борошна', 'of flour'],
    ['Půl kila di cosa? Genitivo: mouky.', 'Půl kila čeho? mouky.', 'Пів кіло чого? mouky.', 'Half a kilo of what? Genitive: mouky.'],
    [['mouka', ['Mouka è il nominativo: di cosa? mouky.', 'Čeho? mouky.', 'Чого? mouky.', 'Mouka is nominative: of what? mouky.']], ['mouku', ['Mouku è accusativo: dopo půl kila serve il genitivo mouky.', 'Půl kila + 2. pád.', 'Пів кіло + родовий.', 'Mouku is accusative: after půl kila you need the genitive mouky.']]],
    { next: 'pa_ko2' }),
  pa_ko2: QO('Babička', 'A teď popořadě, ať nic nezapomenu.',
    ['E ora in ordine, così non dimentico niente.', 'А тепер по порядку, щоб нічого не забути.', 'And now in order, so I don’t forget anything.'],
    ['Metti in ordine i passi dei koláče.', 'Seřaď kroky na koláče.', 'Упорядкуй кроки для колачів.', 'Put the koláče steps in order.'],
    'Uhněť těsto a nech ho vykynout.|Udělej z těsta malé placky.|Doprostřed dej tvaroh, mák nebo povidla.|Peč koláče dvacet minut.',
    ['Impasta e lascia lievitare. Fai dei dischetti di pasta. In mezzo metti ricotta, papavero o marmellata. Cuoci i koláče venti minuti.', 'Замісити тісто й дати підійти. Зробити з тіста маленькі коржики. Посередині покласти сир, мак або повидло. Пекти колачі двадцять хвилин.', 'Knead the dough and let it rise. Make small rounds of dough. Put curd cheese, poppy seed or plum jam in the middle. Bake for twenty minutes.'],
    ['Prima l’impasto, poi la forma, il ripieno e il forno. Doprostřed = nel mezzo.', 'Těsto, placky, náplň, trouba.', 'Тісто, коржики, начинка, піч.', 'First the dough, then the shape, the filling and the oven. Doprostřed = into the middle.']),
  pa_ko3: Q('Pan starosta', 'Á, koláče od paní Novákové! Manželka bude mít radost.',
    ['Ah, i koláče della signora Nováková! Mia moglie sarà contenta.', 'О, колачі від пані Новакової! Дружина зрадіє.', 'Ah, koláče from Mrs Nováková! My wife will be delighted.'],
    ['Saluta la moglie del sindaco da parte tua.', 'Pozdravuj paní starostovou.', 'Передай вітання дружині старости.', 'Send your regards to the mayor’s wife.'],
    ['Pozdravujte paní starostovou!', ['Mi saluti la signora!', 'Передавайте вітання пані старостовій!', 'Give my regards to your wife!'],
      ['Pozdravujte + accusativo: paní starostovou (aggettivo femminile).', 'Pozdravujte koho: paní starostovou.', 'Pozdravujte кого: paní starostovou.', 'Pozdravujte + accusative: paní starostovou (feminine adjective form).'], { earn: 300 }],
    ['Pozdravujte paní starostová!', ['Dopo pozdravujte serve l’accusativo: starostovou.', '4. pád: starostovou.', 'Знахідний: starostovou.', 'After pozdravujte you need the accusative: starostovou.']],
    ['Pozdravuj paní starostovou!', ['Al sindaco si dà del lei: pozdravujte.', 'Starostovi vykáš: pozdravujte.', 'До старости на «ви»: pozdravujte.', 'With the mayor use the formal: pozdravujte.']]),

  pa_br1: Q('Hospodský Franta', 'Tome, dneska je tu plno. Pomůžeš mi? Zaplatím ti.',
    ['Tom, oggi è pieno. Mi aiuti? Ti pago.', 'Томе, сьогодні тут повно. Допоможеш? Я тобі заплачу.', 'Tom, it’s packed today. Will you help me? I’ll pay you.'],
    ['Certo, volentieri: cosa devi fare?', 'Jasně, rád: co mám dělat?', 'Звісно, залюбки: що робити?', 'Sure, gladly: what should you do?'],
    ['Jasně, rád. Co mám dělat?', ['Certo, volentieri. Cosa devo fare?', 'Звісно, залюбки. Що мені робити?', 'Sure, gladly. What should I do?'],
      ['Rád: Tomáš è un ragazzo. Co mám dělat? = cosa devo fare?', 'Rád (muž). Co mám dělat?', 'Rád — хлопець. Co mám dělat?', 'Rád: Tomáš is a boy. Co mám dělat? = what should I do?']],
    ['Jasně, ráda. Co mám dělat?', ['Ráda è femminile: Tomáš dice rád.', 'Tomáš: rád.', 'Томаш: rád.', 'Ráda is feminine: Tomáš says rád.']],
    ['Jasně, rád. Co máš dělat?', ['Máš è «tu devi»: chiedi per te, mám.', 'Máš = ty; o sobě: mám.', 'Máš — ти; про себе: mám.', 'Máš means «you should»: about yourself, mám.']]),
  pa_br2: Q('Pan Vacek', 'Mladej, přines mi jedno pivo a utopence.',
    ['Ragazzo, portami una birra e gli utopenci.', 'Хлопче, принеси мені одне пиво й утопенці.', 'Young man, bring me a beer and some utopenci.'],
    ['Ripeti l’ordinazione: arriva subito.', 'Zopakuj objednávku: hned to bude.', 'Повтори замовлення: зараз буде.', 'Repeat the order: coming right up.'],
    ['Jedno pivo a utopence, hned to bude.', ['Una birra e gli utopenci, arrivano subito.', 'Одне пиво й утопенці, зараз буде.', 'One beer and utopenci, coming right up.'],
      ['Pivo è neutro: jedno pivo. Gli utopenci sono salsicce sottaceto.', 'Pivo: jedno. Utopenci = nakládané buřty.', 'Pivo — середній рід: jedno. Утопенці — мариновані ковбаски.', 'Pivo is neuter: jedno pivo. Utopenci are pickled sausages.'], { next: 'pa_br3' }],
    ['Jeden pivo a utopence, hned to bude.', ['Pivo è neutro: jedno, non jeden.', 'Pivo je střední rod: jedno.', 'Pivo — середній рід: jedno.', 'Pivo is neuter: jedno, not jeden.']],
    ['Jedna pivo a utopence, hned to bude.', ['Jedna è femminile; pivo è neutro: jedno.', 'Pivo: jedno.', 'Pivo: jedno.', 'Jedna is feminine; pivo is neuter: jedno.']]),
  pa_br3: QC('Pan Vacek', 'Tak a platím. Tady máš dvoustovku, mladej.',
    ['E pago. Ecco duecento corone, ragazzo.', 'Ну, плачу. Ось тобі двохсотка, хлопче.', 'Right, I’m paying. Here’s a two-hundred, young man.'],
    ['Il conto è 87 corone: dai il resto della dvoustovka.', 'Účet je 87 korun: vrať z dvoustovky.', 'Рахунок — 87 крон: дай решту з двохсотки.', 'The bill is 87 crowns: give change from the two-hundred.'],
    87, 200),
  pa_br4: Q('Hospodský Franta', 'Dobrá práce, Tome! Tady máš čtyři stovky za dnešek.',
    ['Bel lavoro, Tom! Ecco quattrocento corone per oggi.', 'Гарна робота, Томе! Ось тобі чотири сотні за сьогодні.', 'Good job, Tom! Here’s four hundred for today.'],
    ['Ringrazia il capo.', 'Poděkuj šéfovi.', 'Подякуй шефові.', 'Thank the boss.'],
    ['Díky, šéfe!', ['Grazie, capo!', 'Дякую, шефе!', 'Thanks, boss!'],
      ['Vocativo: šéf → šéfe.', 'Oslovení: šéfe.', 'Кличний: šéfe.', 'Vocative: šéf → šéfe.'], { earn: 400 }],
    ['Díky, šéf!', ['Chiamando qualcuno si usa il vocativo: šéfe.', 'Oslovení: šéfe.', 'Звертання: šéfe.', 'When addressing someone use the vocative: šéfe.']],
    ['Díky, šéfa!', ['Šéfa è accusativo o genitivo: il vocativo è šéfe.', 'Šéfa je 2. nebo 4. pád; oslovení šéfe.', 'Šéfa — родовий/знахідний; кличний šéfe.', 'Šéfa is accusative or genitive: the vocative is šéfe.']]),

  pa_pt1: Q('Pan Kříž', 'Klárko, babička říkala, že hledáš mého Mourka. Už víš, kde by mohl být?',
    ['Klárka, la nonna dice che cerchi il mio Mourek. Sai già dove potrebbe essere?', 'Кларко, бабуся казала, що ти шукаєш мого Мурка. Уже знаєш, де він може бути?', 'Klárka, Grandma says you’re looking for my Mourek. Do you know where he might be?'],
    ['Guarda gli indizi nel quaderno 📒: dov’è Mourek?', 'Podívej se na stopy v sešitě 📒: kde je Mourek?', 'Подивися підказки в зошиті 📒: де Мурко?', 'Look at the clues in the notebook 📒: where is Mourek?'],
    ['Myslím, že je ve sklepě v hospodě.', ['Penso che sia nella cantina dell’osteria.', 'Думаю, він у льоху в корчмі.', 'I think he’s in the pub cellar.'],
      ['È scappato dalla stazione verso il paese; all’oste spariscono i pesci; in cantina qualcosa miagola. Ve sklepě, v hospodě: locativo.', 'Utekl k vesnici, hospodskému mizí ryby, ve sklepě něco mňouká.', 'Утік до села, у корчмаря зникає риба, у льоху щось нявкає.', 'He ran from the station to the village; fish vanish from the innkeeper; something meows in the cellar. Ve sklepě, v hospodě: locative.'], { wflag: { tip: true }, next: 'pa_pt2' }],
    ['Myslím, že odjel vlakem do Prahy.', ['Il capostazione ha detto che sul treno non è salito.', 'Výpravčí řekl, že do vlaku nenastoupil.', 'Черговий сказав, що в потяг він не сів.', 'The station master said he didn’t get on the train.']],
    ['Myslím, že je u rybníka u dědy Lojzy.', ['Nonno Lojza ha detto che a lui nessuno prende i pesci.', 'Děda Lojza řekl, že jemu ryby nikdo nebere.', 'Дід Лойза сказав, що в нього рибу ніхто не бере.', 'Grandpa Lojza said nobody takes his fish.']]),
  pa_pt2: Q('Pan Kříž', 'Ve sklepě? No jistě, Mourek miluje uzené ryby! Zítra ráno tam spolu půjdeme.',
    ['In cantina? Ma certo, Mourek adora il pesce affumicato! Domattina ci andiamo insieme.', 'У льоху? Ну звісно, Мурко обожнює копчену рибу! Завтра вранці підемо туди разом.', 'In the cellar? Of course, Mourek loves smoked fish! Tomorrow morning we’ll go there together.'],
    ['Sì: domattina andate insieme.', 'Ano: zítra ráno půjdete spolu.', 'Так: завтра вранці підете разом.', 'Yes: tomorrow morning you’ll go together.'],
    ['Dobře, zítra ráno spolu půjdeme do hospody.', ['Va bene, domattina andiamo insieme all’osteria.', 'Добре, завтра вранці разом підемо до корчми.', 'OK, tomorrow morning we’ll go to the pub together.'],
      ['Půjdeme: futuro di jít. Do + genitivo: do hospody.', 'Půjdeme (budoucnost). Do hospody.', 'Půjdeme — майбутнє. Do hospody.', 'Půjdeme: future of jít. Do + genitive: do hospody.']],
    ['Dobře, zítra ráno spolu jdeme do hospodě.', ['Do vuole il genitivo: do hospody.', 'Do + 2. pád: hospody.', 'Do + родовий: hospody.', 'Do takes the genitive: do hospody.']],
    ['Dobře, zítra ráno spolu šli do hospody.', ['Šli è passato: per domattina serve půjdeme.', 'Zítra: půjdeme.', 'Завтра: půjdeme.', 'Šli is past: for tomorrow you need půjdeme.']]),

  pa_cj1: Q('Paní Horáková', 'Dobrý den… Mám rýmu a bolí mě v krku. Co mi doporučíte?',
    ['Buongiorno… Ho il raffreddore e mi fa male la gola. Cosa mi consiglia?', 'Добрий день… У мене нежить і болить горло. Що порадите?', 'Hello… I’ve got a cold and a sore throat. What do you recommend?'],
    ['Consiglia un tè con miele e limone.', 'Doporuč čaj s medem a citronem.', 'Порадь чай із медом і лимоном.', 'Recommend tea with honey and lemon.'],
    ['Doporučila bych vám čaj s medem a citronem.', ['Le consiglierei un tè con miele e limone.', 'Я б порадила вам чай із медом і лимоном.', 'I’d recommend tea with honey and lemon.'],
      ['Doporučit + dativo: vám. S + strumentale: s medem, s citronem.', 'Doporučit komu: vám. S medem a citronem.', 'Doporučit кому: vám. S medem a citronem.', 'Doporučit + dative: vám. S + instrumental: s medem, s citronem.'], { earn: 89 }],
    ['Doporučila bych vás čaj s medem a citronem.', ['A chi? Dativo: vám.', 'Komu? vám.', 'Кому? vám.', 'To whom? Dative: vám.']],
    ['Doporučila bych vám čaj s med a citron.', ['Dopo s serve lo strumentale: s medem a citronem.', 'S + 7. pád.', 'S + орудний.', 'After s you need the instrumental: s medem a citronem.']]),

  pa_ve1: Q('Babička', 'Klárko, k večeři budou bramboráky, nebo smažák. Co chceš?',
    ['Klárka, per cena ci sono le frittelle di patate o il formaggio fritto. Cosa vuoi?', 'Кларко, на вечерю будуть деруни або смажений сир. Що хочеш?', 'Klárka, for dinner there’ll be potato pancakes or fried cheese. What do you want?'],
    ['Vuoi le frittelle di patate, con tanto aglio.', 'Chceš bramboráky, s hodně česnekem.', 'Хочеш деруни, з великою кількістю часнику.', 'You want potato pancakes, with lots of garlic.'],
    ['Bramboráky, prosím! S hodně česnekem.', ['Le frittelle di patate, per favore! Con tanto aglio.', 'Деруни, будь ласка! З великою кількістю часнику.', 'Potato pancakes, please! With lots of garlic.'],
      ['S + strumentale: s česnekem. Hodně non cambia il caso.', 'S česnekem (7. pád).', 'S česnekem — орудний.', 'S + instrumental: s česnekem. Hodně doesn’t change the case.'], { collect: 'r_bramboraky' }],
    ['Bramboráky, prosím! S hodně česneku.', ['Dopo s serve lo strumentale: s česnekem.', 'S + 7. pád: česnekem.', 'Після s — орудний: česnekem.', 'After s you need the instrumental: s česnekem.']],
    ['Bramboráků, prosím! S hodně česnekem.', ['Bramboráků è genitivo plurale: chiedi bramboráky.', 'Chci co? bramboráky.', 'Хочу що? bramboráky.', 'Bramboráků is genitive plural: ask for bramboráky.']])
});

/* Venerdì, in più: il costume per la festa e il regalo del signor Kříž (se siete amici). */
STORIES.push(
  { id: 'pa_kroj', day: 'pa', trigger: { at: 600 }, title: ['Il costume per la festa', 'Kroj na posvícení', 'Костюм на свято', 'A costume for the fair'],
    steps: [{ who: 'klarka', target: { npc: 'ema' }, node: 'pa_kr1', after: 600, goal: ['Dalle 10: Ema vuole sapere cosa metti sabato', 'Od 10: Ema se ptá, co si vezmeš v sobotu', 'Після 10: Ема питає, що ти вдягнеш у суботу', 'From 10: Ema asks what you’ll wear on Saturday'] }] },
  { id: 'pa_jablka', day: 'pa', trigger: { at: 690, friend: ['kriz', 2] }, title: ['Le mele del signor Kříž', 'Jablka od pana Kříže', 'Яблука від пана Кржіжа', 'Apples from Mr Kříž'],
    steps: [{ who: 'babicka', target: { npc: 'kriz' }, node: 'pa_jb1', effect: { stock: { jablka: 5 } }, goal: ['Il signor Kříž ha un regalo per te', 'Pan Kříž má pro tebe dárek', 'Пан Кржіж має для тебе подарунок', 'Mr Kříž has a present for you'] }] }
);
Object.assign(NODES, {
  pa_kr1: Q('Ema', 'Klárko, co si vezmeš na sebe na posvícení? Já budu mít nové šaty.',
    ['Klárka, cosa ti metti per la festa? Io avrò un vestito nuovo.', 'Кларко, що ти вдягнеш на свято? У мене буде нова сукня.', 'Klárka, what will you wear to the fair? I’ll have a new dress.'],
    ['Metti il costume tradizionale che ti ha cucito la nonna.', 'Vezmeš si kroj, který ti ušila babička.', 'Ти вдягнеш народний костюм, який пошила бабуся.', 'You’ll wear the folk costume Grandma sewed for you.'],
    ['Vezmu si kroj, který mi ušila babička.', ['Metto il costume che mi ha cucito la nonna.', 'Я вдягну народний костюм, який мені пошила бабуся.', 'I’ll wear the folk costume Grandma sewed for me.'],
      ['Kroj è maschile: který. Ušila: il soggetto è la nonna (femminile).', 'Kroj, který. Babička ušila.', 'Kroj — який (který). Бабуся ušila.', 'Kroj is masculine: který. Ušila: the subject is Grandma (feminine).']],
    ['Vezmu si kroj, která mi ušila babička.', ['Kroj è maschile: který, non která.', 'Kroj: který.', 'Kroj — který.', 'Kroj is masculine: který, not která.']],
    ['Vezmu si kroj, který mi ušil babička.', ['Il soggetto è babička: ušila.', 'Babička ušila.', 'Бабуся — ušila.', 'The subject is babička: ušila.']]),
  pa_jb1: Q('Pan Kříž', 'Marie, vy jste mi tak pomáhala s Mourkem. Tady máte košík jablek ze zahrady, na koláče.',
    ['Marie, mi ha aiutato tanto con Mourek. Ecco un cesto di mele del giardino, per i koláče.', 'Маріє, ви мені так допомагали з Мурком. Ось вам кошик яблук із саду, на колачі.', 'Marie, you helped me so much with Mourek. Here’s a basket of apples from the garden, for the koláče.'],
    ['Ringrazia: è molto gentile da parte sua.', 'Poděkuj: je to od něj moc milé.', 'Подякуй: це дуже мило з його боку.', 'Thank him: it’s very kind of him.'],
    ['To je od vás moc milé, děkuju!', ['È molto gentile da parte sua, grazie!', 'Це дуже мило з вашого боку, дякую!', 'That’s very kind of you, thank you!'],
      ['To je milé: neutro, si riferisce a to. Od + genitivo: od vás.', 'To je milé. Od vás.', 'To je milé. Od vás.', 'To je milé: neuter, agreeing with to. Od + genitive: od vás.']],
    ['To je od vás moc milý, děkuju!', ['Il soggetto è to: milé, al neutro.', 'To: milé.', 'To — milé.', 'The subject is to: milé, neuter.']],
    ['To je od vám moc milé, děkuju!', ['Od vuole il genitivo: od vás.', 'Od + 2. pád: vás.', 'Od + родовий: vás.', 'Od takes the genitive: od vás.']])
});

/* Venerdì, in più: le panche stanno alla parrocchia, il sindaco spiega la strada. */
STORIES.push(
  { id: 'pa_fara', day: 'pa', trigger: { at: 720 }, title: ['Le panche della parrocchia', 'Lavice z fary', 'Лавки з парафії', 'The benches from the parish'],
    steps: [{ who: 'tata', target: { npc: 'starosta' }, node: 'pa_fa1', goal: ['Il sindaco ti cerca al municipio', 'Pan starosta tě hledá na úřadě', 'Староста шукає тебе в сільраді', 'The mayor is looking for you at the town hall'] }] }
);
Object.assign(NODES, {
  pa_fa1: QR('Pan starosta', 'Lavice máme na faře. Z návsi jeďte doprava, pak pořád rovně a hned za mostem doleva.',
    ['Le panche sono alla parrocchia. Dalla piazza vada a destra, poi sempre dritto e subito dopo il ponte a sinistra.', 'Лавки в нас на парафії. Із площі їдьте праворуч, потім весь час прямо, а одразу за мостом ліворуч.', 'The benches are at the parish house. From the green go right, then straight on and left just after the bridge.'],
    ['Componi il percorso per la parrocchia.', 'Slož cestu na faru.', 'Склади маршрут до парафії.', 'Build the route to the parish house.'],
    ['doprava', 'rovně', 'doleva'],
    ['Pořád rovně = sempre dritto. Za mostem = dopo il ponte (za + strumentale).', 'Pořád rovně. Za mostem (7. pád).', 'Pořád rovně — весь час прямо. Za mostem — за мостом.', 'Pořád rovně = keep straight on. Za mostem = after the bridge (za + instrumental).'],
    { listen: true, next: 'pa_fa2' }),
  pa_fa2: Q('Pan starosta', 'Výborně. A kolik lavic se vám vejde do dodávky?',
    ['Ottimo. E quante panche le entrano nel furgone?', 'Чудово. А скільки лавок влізе у ваш фургон?', 'Great. And how many benches fit in your van?'],
    ['Ne entrano sei.', 'Vejde se jich šest.', 'Влізе шість.', 'Six fit.'],
    ['Vejde se jich šest.', ['Ne entrano sei.', 'Влізе шість.', 'Six of them fit.'],
      ['Jich = di esse (genitivo). Da cinque in su il verbo è singolare: vejde se.', 'Vejde se jich šest (od pěti: jednotné číslo).', 'Jich — родовий; від п’яти — однина: vejde se.', 'Jich = of them (genitive). From five up the verb is singular: vejde se.'], { earn: 150 }],
    ['Vejdou se jich šest.', ['Con šest il verbo resta singolare: vejde se.', 'Šest: vejde se.', 'Šest — vejde se.', 'With šest the verb stays singular: vejde se.']],
    ['Vejde se je šest.', ['Con i numeri si usa il genitivo: jich.', 'Jich (2. pád).', 'Jich — родовий.', 'With numbers you use the genitive: jich.']])
});
