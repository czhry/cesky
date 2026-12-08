'use strict';

/* Lunedì: le storie di prima (data/rodina.js) più Tomáš, il fratello grande. */
NPCS.push({ id: 'trener', name: 'Trenér Bureš', look: 'coach', scene: 'park', x: 5, y: 9 });

STORIES.push(
  { id: 'po_snidane', day: 'po', trigger: { at: 450 }, title: ['La colazione di Tomáš', 'Tomášova snídaně', 'Сніданок Томаша', 'Tomáš’s breakfast'],
    steps: [{ who: 'tomas', target: { member: 'babicka' }, node: 'po_sn1', goal: ['Colazione con la nonna, in cucina', 'Snídaně s babičkou v kuchyni', 'Сніданок із бабусею на кухні', 'Breakfast with Grandma in the kitchen'] }] },
  { id: 'po_gympl', day: 'po', trigger: { after: 'po_snidane' }, title: ['Lunedì al liceo', 'Pondělí na gymnáziu', 'Понеділок у гімназії', 'Monday at the grammar school'],
    steps: [
      { who: 'tomas', target: { npc: 'hruby' }, node: 'po_gy1', goal: ['Al liceo: il professor Hrubý vuole i compiti', 'Na gymplu: profesor Hrubý chce úkol', 'У гімназії: професор Груби хоче домашнє завдання', 'At school: Professor Hrubý wants the homework'] },
      { who: 'tomas', target: { npc: 'ondra' }, node: 'po_on1', after: 600, goal: ['Dalle 10: intervallo con Ondra', 'Od 10: přestávka s Ondrou', 'Після 10: перерва з Ондрою', 'From 10: break with Ondra'] }
    ] },
  { id: 'po_trenink', day: 'po', trigger: { afterStep: ['po_gympl', 0] }, title: ['L’allenamento di calcio', 'Fotbalový trénink', 'Футбольне тренування', 'Football practice'],
    steps: [
      { who: 'tomas', target: { npc: 'trener' }, node: 'po_tr1', after: 960, goal: ['Alle 16: allenamento al parco', 'V 16: trénink v parku', 'О 16: тренування в парку', 'At 4 pm: practice in the park'] }
    ] },
  { id: 'po_sklad', day: 'po', trigger: { at: 870 }, title: ['Una mano a papà', 'Pomoc tátovi', 'Допомога татові', 'A hand for Dad'],
    steps: [
      { who: 'tata', target: { member: 'tomas' }, node: 'po_sk1', goal: ['Chiedi a Tomáš di aiutarti col furgone', 'Popros Tomáše o pomoc s dodávkou', 'Попроси Томаша допомогти з фургоном', 'Ask Tomáš to help with the van'] },
      { who: 'tomas', target: { place: 'sklad' }, node: 'po_sk2', goal: ['Porta le casse al magazzino del negozio', 'Odnes bedny do skladu obchodu', 'Віднеси ящики на склад крамниці', 'Take the crates to the shop storeroom'] }
    ] }
);

Object.assign(NODES, {
  po_sn1: Q('Babička', 'Tomáši, co si dáš k snídani? Chleba s máslem, nebo míchaná vajíčka?',
    ['Tomáš, cosa prendi per colazione? Pane e burro o uova strapazzate?', 'Томаше, що будеш на сніданок? Хліб із маслом чи яєчню?', 'Tomáš, what will you have for breakfast? Bread and butter, or scrambled eggs?'],
    ['Vuoi le uova strapazzate.', 'Chceš míchaná vajíčka.', 'Ти хочеш яєчню.', 'You want scrambled eggs.'],
    ['Dám si míchaná vajíčka, prosím.', ['Prendo le uova strapazzate, per favore.', 'Я буду яєчню, будь ласка.', 'I’ll have scrambled eggs, please.'],
      ['Vajíčka è neutro plurale: l’aggettivo finisce in -á, míchaná.', 'Vajíčka jsou střední rod, množné číslo: míchaná.', 'Vajíčka — середній рід, множина: прикметник míchaná.', 'Vajíčka is neuter plural: the adjective ends in -á, míchaná.'], { next: 'po_sn2' }],
    ['Dám si míchané vajíčka, prosím.', ['Míchané va con il femminile plurale (míchané brambory); vajíčka è neutro: míchaná.', 'Míchané je pro ženský rod; vajíčka jsou střední rod: míchaná.', 'Míchané — для жіночого роду; vajíčka — середній: míchaná.', 'Míchané goes with feminine plurals; vajíčka is neuter: míchaná.']],
    ['Dám si míchaná vajíčko, prosím.', ['Vajíčko è singolare: con míchaná ci vuole il plurale vajíčka.', 'Vajíčko je jednotné číslo; míchaná vajíčka.', 'Vajíčko — однина; треба míchaná vajíčka.', 'Vajíčko is singular: with míchaná you need the plural vajíčka.']]),
  po_sn2: Q('Babička', 'A nezapomeň si svačinu! Je v ledničce.',
    ['E non dimenticare la merenda! È in frigo.', 'І не забудь перекус! Він у холодильнику.', 'And don’t forget your snack! It’s in the fridge.'],
    ['Rispondi che ce l’hai già nello zaino.', 'Odpověz, že už ji máš v batohu.', 'Відповідай, що він уже в рюкзаку.', 'Say you already have it in your backpack.'],
    ['Neboj, už ji mám v batohu.', ['Tranquilla, ce l’ho già nello zaino.', 'Не хвилюйся, він уже в мене в рюкзаку.', 'Don’t worry, I’ve already got it in my backpack.'],
      ['Svačina è femminile: la sostituisce ji. V batohu: v + locativo.', 'Svačina je ženský rod: ji. V batohu: 6. pád.', 'Svačina — жіночий рід: ji. V batohu — місцевий відмінок.', 'Svačina is feminine: ji replaces it. V batohu: v + locative.']],
    ['Neboj, už ho mám v batohu.', ['Ho è maschile; svačina è femminile: ji.', 'Ho je mužský rod; svačina: ji.', 'Ho — чоловічий рід; svačina — ji.', 'Ho is masculine; svačina is feminine: ji.']],
    ['Neboj, už ji mám v batoh.', ['Dopo v (dove si trova) serve il locativo: v batohu.', 'Kde? V batohu (6. pád).', 'Де? V batohu (місцевий).', 'After v (where something is) you need the locative: v batohu.']]),

  po_gy1: Q('Profesor Hrubý', 'Dobré ráno. Nováku, máte domácí úkol?',
    ['Buongiorno. Novák, ha i compiti?', 'Доброго ранку. Новаку, у вас є домашнє завдання?', 'Good morning. Novák, do you have your homework?'],
    ['Sì, li hai qui. Al professore ci si rivolge col vocativo.', 'Ano, máš ho tady. Profesora oslovuješ 5. pádem.', 'Так, воно тут. До професора звертаються в кличному відмінку.', 'Yes, it’s here. You address the teacher in the vocative.'],
    ['Ano, pane profesore, mám ho tady.', ['Sì, professore, ce l’ho qui.', 'Так, пане професоре, воно в мене тут.', 'Yes, sir, I have it here.'],
      ['Vocativo: pane profesore. Úkol è maschile: ho.', 'Oslovení: pane profesore (5. pád). Úkol: ho.', 'Кличний: pane profesore. Úkol — чоловічий рід: ho.', 'Vocative: pane profesore. Úkol is masculine: ho.'], { next: 'po_gy2' }],
    ['Ano, pan profesor, mám ho tady.', ['Quando chiami qualcuno serve il vocativo: pane profesore.', 'Při oslovení je 5. pád: pane profesore.', 'При звертанні — кличний: pane profesore.', 'When you address someone you need the vocative: pane profesore.']],
    ['Ano, pane profesore, mám ji tady.', ['Ji è femminile; úkol è maschile: ho.', 'Ji je ženský rod; úkol: ho.', 'Ji — жіночий рід; úkol — ho.', 'Ji is feminine; úkol is masculine: ho.']]),
  po_gy2: QL('Profesor Hrubý', 'Na zítřek si přečtěte kapitolu o Karlu Čtvrtém.',
    ['Per domani leggete il capitolo su Carlo IV.', 'На завтра прочитайте розділ про Карла Четвертого.', 'For tomorrow, read the chapter about Charles IV.'],
    ['Cosa bisogna leggere per domani?', 'Co si máte přečíst na zítřek?', 'Що треба прочитати на завтра?', 'What do you have to read for tomorrow?'],
    ['Kapitolu o Karlu Čtvrtém.', ['Il capitolo su Carlo IV.', 'Розділ про Карла Четвертого.', 'The chapter about Charles IV.'],
      ['O + locativo: o Karlu Čtvrtém. Carlo IV fondò l’università di Praga.', 'O + 6. pád: o Karlu Čtvrtém.', 'O + місцевий: o Karlu Čtvrtém. Карл IV заснував Празький університет.', 'O + locative: o Karlu Čtvrtém. Charles IV founded Prague’s university.']],
    ['Kapitolu o Janu Husovi.', ['Ha detto Karlu Čtvrtém, non Janu Husovi.', 'Řekl Karlu Čtvrtém, ne Janu Husovi.', 'Він сказав Karlu Čtvrtém, а не Janu Husovi.', 'He said Karlu Čtvrtém, not Janu Husovi.']],
    ['Celou knihu o Karlu Čtvrtém.', ['Ha detto kapitolu (un capitolo), non celou knihu (tutto il libro).', 'Řekl kapitolu, ne celou knihu.', 'Він сказав kapitolu (розділ), а не celou knihu.', 'He said kapitolu (a chapter), not celou knihu (the whole book).']]),

  po_on1: Q('Ondra', 'Čau, Tome! Hele, nemáš na mě dvacku? Zapomněl jsem peněženku.',
    ['Ciao, Tom! Senti, non hai venti corone per me? Ho dimenticato il portafoglio.', 'Привіт, Томе! Слухай, нема в тебе для мене двадцятки? Забув гаманець.', 'Hi, Tom! Hey, have you got a twenty for me? I forgot my wallet.'],
    ['Sì, gliele presti. Ondra è un amico: tu.', 'Jasně, půjčíš mu je. Ondrovi tykáš.', 'Так, позичиш. Ондра — друг: на «ти».', 'Yes, you lend it to him. Ondra is a friend: use ty.'],
    ['Jasně, tady máš dvacku.', ['Certo, eccoti venti corone.', 'Звісно, ось тобі двадцятка.', 'Sure, here’s a twenty.'],
      ['Dvacka (colloquiale per dvacetikoruna) all’accusativo: dvacku. Con un amico: máš.', 'Dvacka (hovorově) ve 4. pádě: dvacku. Kamarádovi tykáš: máš.', 'Dvacka (розм.) у знахідному: dvacku. З другом: máš.', 'Dvacka (colloquial for a twenty-crown coin), accusative dvacku. With a friend: máš.'], { pay: 20, next: 'po_on2' }],
    ['Jasně, tady máte dvacku.', ['Máte è il lei: con un compagno si dà del tu, máš.', 'Máte je vykání; kamarádovi tykáš: máš.', 'Máte — ввічлива форма; з другом: máš.', 'Máte is formal: with a classmate you say máš.']],
    ['Jasně, tady máš dvacka.', ['Dopo máš serve l’accusativo: dvacku.', 'Máš co? 4. pád: dvacku.', 'Після máš — знахідний: dvacku.', 'After máš you need the accusative: dvacku.']]),
  po_on2: Q('Ondra', 'Díky, vrátím ti ji zítra. Jdeš odpoledne na trénink?',
    ['Grazie, te le ridò domani. Vieni all’allenamento oggi pomeriggio?', 'Дякую, поверну тобі завтра. Ти йдеш по обіді на тренування?', 'Thanks, I’ll give it back tomorrow. Are you going to practice this afternoon?'],
    ['Sì, alle quattro al parco.', 'Jo, ve čtyři v parku.', 'Так, о четвертій у парку.', 'Yes, at four in the park.'],
    ['Jo, ve čtyři v parku.', ['Sì, alle quattro al parco.', 'Ага, о четвертій у парку.', 'Yeah, at four in the park.'],
      ['L’ora: v + accusativo; davanti a čt- si dice ve: ve čtyři.', 'Čas: v + 4. pád; před čt- je ve: ve čtyři.', 'Час: v + знахідний; перед čt- — ve: ve čtyři.', 'Time: v + accusative; before čt- it becomes ve: ve čtyři.']],
    ['Jo, v čtyři v parku.', ['Davanti a čt- la preposizione diventa ve: ve čtyři.', 'Před čt- je ve: ve čtyři.', 'Перед čt- прийменник — ve: ve čtyři.', 'Before čt- the preposition becomes ve: ve čtyři.']],
    ['Jo, ve čtyřech v parku.', ['Ve čtyřech vuol dire «in quattro» (persone). L’ora è ve čtyři.', 'Ve čtyřech = čtyři lidé. Čas: ve čtyři.', 'Ve čtyřech — «учотирьох». Час: ve čtyři.', 'Ve čtyřech means «the four of us». The time is ve čtyři.']]),

  po_tr1: Q('Trenér Bureš', 'Tomáši, dneska budeš chytat v bráně. Máš rukavice?',
    ['Tomáš, oggi stai in porta. Hai i guanti?', 'Томаше, сьогодні будеш на воротах. Маєш рукавиці?', 'Tomáš, today you’re in goal. Have you got your gloves?'],
    ['Sì, sono nella borsa.', 'Ano, jsou v tašce.', 'Так, вони в сумці.', 'Yes, they’re in the bag.'],
    ['Mám, jsou v tašce.', ['Sì, sono nella borsa.', 'Маю, вони в сумці.', 'I have, they’re in the bag.'],
      ['Rukavice è plurale: jsou. V tašce: taška al locativo (k → c).', 'Rukavice: množné číslo, jsou. V tašce: 6. pád (k → c).', 'Rukavice — множина: jsou. V tašce — місцевий (k → c).', 'Rukavice is plural: jsou. V tašce: taška in the locative (k → c).'], { next: 'po_tr2' }],
    ['Mám, je v tašce.', ['Rukavice (i guanti) è plurale: jsou.', 'Rukavice jsou v množném čísle: jsou.', 'Rukavice — множина: jsou.', 'Rukavice (gloves) is plural: jsou.']],
    ['Mám, jsou v taška.', ['Dopo v (dove) serve il locativo: v tašce.', 'Kde? V tašce (6. pád).', 'Де? V tašce (місцевий).', 'After v (where) you need the locative: v tašce.']]),
  po_tr2: QP('Trenér Bureš', 'Než začneme, pomoz mi s věcmi.',
    ['Prima di cominciare, aiutami con le cose.', 'Перш ніж почнемо, допоможи мені з речами.', 'Before we start, help me with the things.'],
    ['L’allenatore ti chiede le cose all’accusativo: dai quella giusta.', 'Trenér chce věci ve 4. pádě: podej tu správnou.', 'Тренер просить речі в знахідному: подай правильну.', 'The coach asks for things in the accusative: hand over the right one.'],
    { ask: 'Podej mi {acc}, prosím.', items: [
      { nom: 'míč', acc: 'míč', icon: '⚽', tr: ['il pallone', 'м’яч', 'the ball'] },
      { nom: 'medaile', acc: 'medaili', icon: '🏅', tr: ['la medaglia', 'медаль', 'the medal'] },
      { nom: 'čepice', acc: 'čepici', icon: '🧢', tr: ['il berretto', 'кепка', 'the cap'] },
      { nom: 'láhev', acc: 'láhev', icon: '🥤', tr: ['la borraccia', 'пляшка', 'the bottle'] },
      { nom: 'mikina', acc: 'mikinu', icon: '🧥', tr: ['la felpa', 'кофта', 'the sweatshirt'] },
      { nom: 'dres', acc: 'dres', icon: '👕', tr: ['la maglia', 'футболка команди', 'the jersey'] },
      { nom: 'rukavice', acc: 'rukavice', icon: '🧤', tr: ['i guanti', 'рукавиці', 'the gloves'] },
      { nom: 'kopačky', acc: 'kopačky', icon: '👟', tr: ['le scarpe da calcio', 'бутси', 'the football boots'] }
    ] }),

  po_sk1: Q('Táta Pavel', 'Tomáši, pomůžeš mi vyložit dodávku? Mám tam deset beden.',
    ['Tomáš, mi aiuti a scaricare il furgone? Ci sono dieci casse.', 'Томаше, допоможеш мені розвантажити фургон? Там десять ящиків.', 'Tomáš, will you help me unload the van? There are ten crates.'],
    ['Certo, papà: arrivi subito.', 'Jasně, tati, hned jsi tam.', 'Звісно, тату, зараз будеш.', 'Sure, Dad: you’re coming right away.'],
    ['Jasně, tati, hned jsem tam.', ['Certo, papà, arrivo subito.', 'Звісно, тату, зараз буду.', 'Sure, Dad, I’ll be right there.'],
      ['Tati è il vocativo di táta. Jsem: io.', 'Tati je 5. pád od táta. Jsem: já.', 'Tati — кличний від táta. Jsem — я.', 'Tati is the vocative of táta. Jsem: I.']],
    ['Jasně, táta, hned jsem tam.', ['Chiamando qualcuno si usa il vocativo: tati.', 'Při oslovení: tati.', 'При звертанні: tati.', 'When calling someone, use the vocative: tati.']],
    ['Jasně, tati, hned jsi tam.', ['Jsi è «tu sei»: di te stesso dici jsem.', 'Jsi je 2. osoba; o sobě: jsem.', 'Jsi — «ти є»; про себе: jsem.', 'Jsi means «you are»: about yourself you say jsem.']]),
  po_sk2: QO('Táta Pavel', 'Kam mám dát ty bedny?',
    ['Dove metto le casse?', 'Куди поставити ящики?', 'Where shall I put the crates?'],
    ['Rispondi: «Mettile nel magazzino vicino al frigo.» Metti le parole in ordine.', 'Odpověz: Dej je do skladu vedle lednice.', 'Відповідай: «Постав їх на склад біля холодильника». Упорядкуй слова.', 'Answer: «Put them in the storeroom next to the fridge.» Put the words in order.'],
    'Dej je do skladu vedle lednice.',
    ['Mettile nel magazzino vicino al frigo.', 'Постав їх на склад біля холодильника.', 'Put them in the storeroom next to the fridge.'],
    ['Je (le) sta subito dopo il verbo, al secondo posto. Do e vedle vogliono il genitivo: skladu, lednice.', 'Je stojí hned za slovesem. Do a vedle + 2. pád.', 'Je стоїть одразу після дієслова. Do та vedle — з родовим.', 'Je (them) comes right after the verb, in second position. Do and vedle take the genitive: skladu, lednice.'],
    { alts: ['Dej je vedle lednice do skladu.'] })
});

/* Le chiacchiere col tempo nuovo e la settimana. */
SMALLTALK.push(
  { say: 'To je ale slota, že? Celý den prší.', it: ['Che tempaccio, vero? Piove tutto il giorno.', 'Ну й негода, правда? Цілий день дощ.', 'What awful weather, isn’t it? It’s raining all day.'], w: ['rain'],
    task: ['Sì: hai dimenticato l’ombrello a casa.', 'Ano: zapomněla jsi deštník doma.', 'Так: ти забула парасольку вдома.', 'Yes: you forgot your umbrella at home.'],
    ch: [
      { t: 'Ano, a já jsem nechala deštník doma.', tr: ['Sì, e io ho lasciato l’ombrello a casa.', 'Так, а я залишила парасольку вдома.', 'Yes, and I left my umbrella at home.'], ok: true,
        why: ['Jana è una donna: nechala. Deštník (l’ombrello) all’accusativo resta uguale.', 'Jana je žena: nechala. Deštník ve 4. pádě je stejný.', 'Яна — жінка: nechala. Deštník у знахідному не змінюється.', 'Jana is a woman: nechala. Deštník stays the same in the accusative.'] },
      { t: 'Ano, a já jsem nechal deštník doma.', why: ['Nechal è maschile: Jana dice nechala.', 'Nechal je mužský rod; Jana řekne nechala.', 'Nechal — чоловічий рід; Яна каже nechala.', 'Nechal is masculine: Jana says nechala.'] },
      { t: 'Ano, a já jsem nechala deštníku doma.', why: ['Deštníku è dativo o locativo: qui serve l’accusativo deštník.', 'Deštníku je 3. nebo 6. pád; tady 4. pád: deštník.', 'Deštníku — давальний або місцевий; тут знахідний: deštník.', 'Deštníku is dative or locative: here you need the accusative deštník.'] }
    ] },
  { say: 'Hlavně že neprší, co? Ale je pod mrakem.', it: ['Almeno non piove, eh? Ma è nuvoloso.', 'Головне, що не дощить, еге ж? Але хмарно.', 'At least it isn’t raining, eh? But it’s cloudy.'], w: ['cloud'],
    task: ['Sì, ma forse nel pomeriggio esce il sole.', 'Ano, ale odpoledne možná vysvitne slunce.', 'Так, але по обіді, може, вийде сонце.', 'Yes, but maybe the sun will come out this afternoon.'],
    ch: [
      { t: 'Ano, ale odpoledne možná vysvitne slunce.', tr: ['Sì, ma nel pomeriggio forse esce il sole.', 'Так, але по обіді, може, вигляне сонце.', 'Yes, but maybe the sun will come out this afternoon.'], ok: true,
        why: ['Vysvitne: perfettivo al presente, vale come futuro.', 'Vysvitne: dokonavé sloveso, význam budoucí.', 'Vysvitne — доконаний вид, значення майбутнього.', 'Vysvitne: a perfective verb in the present, meaning future.'] },
      { t: 'Ano, ale odpoledne možná vysvitlo slunce.', why: ['Vysvitlo è passato: per il pomeriggio che verrà serve vysvitne.', 'Vysvitlo je minulý čas; tady budoucnost: vysvitne.', 'Vysvitlo — минулий час; тут майбутнє: vysvitne.', 'Vysvitlo is past: for this afternoon you need vysvitne.'] },
      { t: 'Ano, ale odpoledne možná vysvitne sluncem.', why: ['Il soggetto va al nominativo: slunce.', 'Podmět je v 1. pádě: slunce.', 'Підмет у називному: slunce.', 'The subject is in the nominative: slunce.'] }
    ] },
  { say: 'Už se těšíte na sobotu? Bude posvícení!', it: ['Non vede l’ora che arrivi sabato? C’è la festa del paese!', 'Чекаєте на суботу? Буде свято!', 'Looking forward to Saturday? It’s the village fair!'], notDays: ['so'],
    task: ['Sì, prepari i koláče per la festa.', 'Ano, pečeš na posvícení koláče.', 'Так, ти печеш на свято колачі.', 'Yes, you’re baking koláče for the fair.'],
    ch: [
      { t: 'Moc! Peču na posvícení koláče.', tr: ['Tantissimo! Preparo i koláče per la festa.', 'Дуже! Печу на свято колачі.', 'Very much! I’m baking koláče for the fair.'], ok: true,
        why: ['Péct: peču, pečeš, peče. Na + accusativo: na posvícení.', 'Péct: peču, pečeš, peče. Na co? Na posvícení.', 'Péct: peču, pečeš, peče. Na + знахідний: na posvícení.', 'Péct: peču, pečeš, peče. Na + accusative: na posvícení.'] },
      { t: 'Moc! Pečem na posvícení koláče.', why: ['Pečem è colloquiale per pečeme (noi): Jana parla di sé, peču.', 'Pečem = pečeme (my); Jana o sobě: peču.', 'Pečem — розм. «печемо» (ми); Яна про себе: peču.', 'Pečem is colloquial for pečeme (we): Jana speaks about herself, peču.'] },
      { t: 'Moc! Peču na posvícení koláčů.', why: ['Koláčů è genitivo plurale (dopo pět, hodně…): qui serve l’accusativo koláče.', 'Koláčů je 2. pád; peču co? 4. pád: koláče.', 'Koláčů — родовий множини; тут знахідний: koláče.', 'Koláčů is genitive plural (after pět, hodně…): here the accusative koláče.'] }
    ] },
  { say: 'Slyšela jste, že se ztratil Mourek pana Kříže?', it: ['Ha sentito che si è perso Mourek, il gatto del signor Kříž?', 'Ви чули, що зник Мурко пана Кржіжа?', 'Have you heard that Mr Kříž’s Mourek has gone missing?'], notDays: ['po'],
    task: ['Sì, l’hai sentito: povero signor Kříž.', 'Ano, slyšela: chudák pan Kříž.', 'Так, ти чула: бідний пан Кржіж.', 'Yes, you heard: poor Mr Kříž.'],
    ch: [
      { t: 'Ano, slyšela. Chudák pan Kříž.', tr: ['Sì, l’ho sentito. Povero signor Kříž.', 'Так, чула. Бідолашний пан Кржіж.', 'Yes, I heard. Poor Mr Kříž.'], ok: true,
        why: ['Slyšela: Jana è una donna. Chudák pan Kříž = povero signor Kříž.', 'Slyšela: Jana je žena. Chudák pan Kříž.', 'Slyšela: Яна — жінка. Chudák pan Kříž — бідолашний пан Кржіж.', 'Slyšela: Jana is a woman. Chudák pan Kříž = poor Mr Kříž.'] },
      { t: 'Ano, slyšel. Chudák pan Kříž.', why: ['Slyšel è maschile: Jana dice slyšela.', 'Slyšel je mužský rod; Jana: slyšela.', 'Slyšel — чоловічий рід; Яна: slyšela.', 'Slyšel is masculine: Jana says slyšela.'] },
      { t: 'Ano, slyšela. Chudáka pan Kříž.', why: ['Qui pan Kříž è soggetto: chudák al nominativo.', 'Tady je 1. pád: chudák pan Kříž.', 'Тут називний: chudák pan Kříž.', 'Here it’s the nominative: chudák pan Kříž.'] }
    ] }
);

/* Lunedì sera: Tomáš aiuta Klárka coi compiti (in ceco parlato: ségra, jednoduchý). */
STORIES.push(
  { id: 'po_vecer', day: 'po', trigger: { at: 990 }, title: ['I compiti con il fratello', 'Úkoly s bráchou', 'Уроки з братом', 'Homework with my brother'],
    steps: [{ who: 'klarka', target: { member: 'tomas' }, node: 'po_ve1', after: 1010, goal: ['La sera: chiedi aiuto a Tomáš per i compiti', 'Večer: popros Tomáše o pomoc s úkolem', 'Увечері: попроси Томаша допомогти з уроками', 'In the evening: ask Tomáš to help with homework'] }] }
);
Object.assign(NODES, {
  po_ve1: QL('Tomáš', 'Hele, ségra, to je jednoduchý. Sedm krát osm je padesát šest. A osm krát osm je šedesát čtyři.',
    ['Senti, sorellina, è facile. Sette per otto fa cinquantasei. E otto per otto fa sessantaquattro.', 'Слухай, сестричко, це просто. Сім на вісім — п’ятдесят шість. А вісім на вісім — шістдесят чотири.', 'Look, sis, it’s easy. Seven times eight is fifty-six. And eight times eight is sixty-four.'],
    ['Quanto fa sette per otto?', 'Kolik je sedm krát osm?', 'Скільки буде сім на вісім?', 'What is seven times eight?'],
    ['Padesát šest.', ['Cinquantasei.', 'П’ятдесят шість.', 'Fifty-six.'],
      ['Sedm krát osm = 56. Ségra è «sorella» in ceco parlato; jednoduchý invece di jednoduché è colloquiale.', '7 × 8 = 56. Ségra, jednoduchý: obecná čeština.', '7 × 8 = 56. Ségra, jednoduchý — розмовна чеська.', 'Seven times eight = 56. Ségra is colloquial for «sister»; jednoduchý instead of jednoduché is spoken Czech.']],
    ['Šedesát čtyři.', ['Šedesát čtyři (64) è otto per otto.', '64 je osm krát osm.', '64 — це вісім на вісім.', 'Šedesát čtyři (64) is eight times eight.']],
    ['Čtyřicet osm.', ['Čtyřicet osm è 48 (sei per otto): ha detto padesát šest.', '48 je šest krát osm.', '48 — це шість на вісім.', 'Čtyřicet osm is 48 (six times eight): he said padesát šest.']])
});
