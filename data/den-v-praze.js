'use strict';

/* Testi e contenuti del gioco. */
const TR = {
 "cs": {
  "← Menu": "← Menu",
  "Umore": "Nálada",
  "Una giornata a Praga": "Den v Praze",
  "Hai mille corone e un giorno intero. Ordina al bar, compra il biglietto, chiedi la strada. Ogni scelta cambia la tua giornata: se sbagli frase nessuno ti capisce e il tuo umore scende.": "Máš tisíc korun a celý den. Objednej si v kavárně, kup si jízdenku, zeptej se na cestu. Každá volba změní tvůj den: když vybereš špatnou větu, nikdo ti nerozumí a nálada ti klesne.",
  "Parli di te al": "O sobě mluvíš v rodě",
  "Maschile: byl jsem": "Mužský: byl jsem",
  "Femminile: byla jsem": "Ženský: byla jsem",
  "Mostra subito l'italiano": "Zobrazit překlad hned",
  "Inizia la giornata": "Začít den",
  "Avanti": "Dál",
  "al primo colpo": "napoprvé",
  "umore": "nálada",
  "Kč rimaste": "Kč zbývá",
  "Da ripassare": "K zopakování",
  "Le frasi della tua giornata": "Věty z tvého dne",
  "Rivivi la giornata": "Prožít den znovu",
  "Traduci": "Přeložit",
  "Luoghi visti finora: {a} su {b}": "Dosud navštívená místa: {a} z {b}",
  "Hai speso {n} Kč.": "{Utratil|Utratila} jsi {n} Kč.",
  "Fine della giornata": "Konec dne",
  "Sei sopravvissut{o|a} a Praga": "{Přežil|Přežila} jsi Prahu",
  "Quasi {un praghese|una praghese}!": "Skoro {Pražan|Pražanka}!",
  "Ottim{o|a} turista": "{Výborný turista|Výborná turistka}",
  "al Castello": "na Hradě",
  "al Museo Nazionale": "v Národním muzeu",
  "un gulasch al ristorante": "guláš v restauraci",
  "un hot dog al chiosco": "párek v rohlíku v bufetu",
  "un salto in farmacia": "zastávka v lékárně",
  "una tazza come souvenir": "hrnek jako suvenýr",
  "Mattina {m}, pranzo con {l}, {a} e la sera in hospoda con Eva.": "Ráno {m}, k obědu {l}, {a} a večer v hospodě s Evou.",
  "Avevi scelto \"{w}\". {y}": "Tvoje volba: „{w}“. {y}",
  "Ti restano {n} luoghi da vedere: la prossima volta scegli strade diverse.": "Zbývající místa: {n}. Příště zkus jiné cesty.",
  "Hai visto tutti i luoghi della giornata.": "Všechna místa dne už znáš.",
  "Il tuo programma": "Tvůj program",
  "Al ristorante: più caro e con calma.": "Dražší a v klidu.",
  "Al chiosco: veloce ed economico.": "Rychlé a levné.",
  "Ordina un caffè con latte.": "Objednej si kávu s mlékem.",
  "Decidi tu: solo il caffè, o anche un dolce (koláč)?": "Rozhodni se: jen kávu, nebo i koláč?",
  "Paga con la carta.": "Zaplať kartou.",
  "Dove vuoi andare?": "Kam chceš jít?",
  "Compra un biglietto del tram.": "Kup si jízdenku na tramvaj.",
  "Il viaggio è breve: prendi quello da 30 minuti.": "Cesta je krátká: vezmi si jízdenku na 30 minut.",
  "Chiedi a una signora se questo tram va al Castello.": "Zeptej se paní, jestli tahle tramvaj jede na Hrad.",
  "Fra quante fermate devi scendere?": "Za kolik zastávek máš vystoupit?",
  "È il controllore: mostra il biglietto.": "Je to revizor: ukaž jízdenku.",
  "Non trovi la cattedrale: chiedi a un signore.": "Nemůžeš najít katedrálu: zeptej se pána.",
  "Da che parte vai?": "Kudy půjdeš?",
  "Compra un biglietto.": "Kup si lístek.",
  "Quanto devi pagare?": "Kolik máš zaplatit?",
  "Vuoi lasciare il cappotto (šatna = guardaroba). Da che parte vai?": "Chceš si odložit kabát v šatně. Kudy půjdeš?",
  "Dove mangi?": "Kde se najíš?",
  "Non hai prenotato: chiedi un tavolo per una persona.": "Nemáš rezervaci: požádej o stůl pro jednu osobu.",
  "Scegli da bere.": "Vyber si pití.",
  "Ordina il gulasch con i canederli (knedlík).": "Objednej si guláš s knedlíkem.",
  "Hai finito: chiedi il conto.": "{Dojedl|Dojedla} jsi: požádej o účet.",
  "Quanto paghi?": "Kolik zaplatíš?",
  "Ordina un hot dog (párek v rohlíku).": "Objednej si párek v rohlíku.",
  "Scegli la senape (hořčice).": "Vyber si hořčici.",
  "Come passi il pomeriggio?": "Jak strávíš odpoledne?",
  "Dì che ti fa male la testa.": "Řekni, že tě bolí hlava.",
  "Quando devi prendere le pastiglie?": "Kdy máš brát prášky?",
  "Vedi una bella tazza (hrnek): chiedi quanto costa.": "Vidíš hezký hrnek: zeptej se, kolik stojí.",
  "La prendi.": "Vezmeš si ho.",
  "Eva è un'amica: rispondi e chiedi come sta.": "Eva je kamarádka: odpověz a zeptej se, jak se má.",
  "Racconta dove sei {stato|stata} stamattina.": "Řekni, kde jsi dnes ráno {byl|byla}.",
  "Rispondi con quello che hai mangiato davvero.": "Odpověz podle toho, co jsi opravdu {jedl|jedla}.",
  "Decidi tu.": "Rozhodni se.",
  "Salutala.": "Rozluč se s ní.",
  "Fra tre fermate": "Za tři zastávky",
  "Fra due fermate": "Za dvě zastávky",
  "Fra cinque fermate": "Za pět zastávek",
  "Dritto, poi a sinistra": "Rovně a potom doleva",
  "Dritto, poi a destra": "Rovně a potom doprava",
  "A sinistra, poi dritto": "Doleva a potom rovně",
  "200 corone": "200 korun",
  "20 corone": "20 korun",
  "2000 corone": "2000 korun",
  "A sinistra": "Vlevo",
  "A destra": "Vpravo",
  "Sempre dritto": "Pořád rovně",
  "350 corone": "350 korun",
  "150 corone": "150 korun",
  "530 corone": "530 korun",
  "60 corone": "60 korun",
  "16 corone": "16 korun",
  "600 corone": "600 korun",
  "Dopo mangiato": "Po jídle",
  "Prima di mangiare": "Před jídlem",
  "Durante la notte": "V noci",
  "kartou è lo strumentale di karta: \"con la carta\".": "Kartou je 7. pád od karta: čím platíš.",
  "Serve il mezzo con cui paghi: lo strumentale kartou, non il nominativo.": "Je potřeba říct, čím platíš: 7. pád kartou, ne 1. pád.",
  "Con l'accusativo sembra che tu stia chiedendo una carta.": "Se 4. pádem to zní, jako bys {žádal|žádala} o kartu.",
  "Per ordinare si usa l'accusativo: káva diventa kávu.": "Při objednávání se používá 4. pád: z káva je kávu.",
  "Hai detto \"sono un caffè con latte\". Jsem vuol dire \"sono\".": "Tohle znamená, že ty jsi káva s mlékem. Jsem je tvar slovesa být.",
  "Hai detto \"ho un caffè con latte\": il barista pensa che ce l'hai già.": "Tohle znamená, že kávu už máš, a barista si to tak i myslí.",
  "To je všechno: frase utilissima alla cassa.": "To je všechno: velmi užitečná věta u pokladny.",
  "Ještě jeden: \"ancora uno\". Il dolce ti mette di buon umore.": "Ještě jeden: ještě jeden kus. Koláč ti zlepší náladu.",
  "Dobrou noc è \"buonanotte\": sono le otto di mattina.": "Dobrou noc se říká večer: je osm hodin ráno.",
  "Accusativo: jedna jízdenka diventa jednu jízdenku.": "4. pád: z jedna jízdenka je jednu jízdenku.",
  "Hai detto \"voglio un tram\". Purtroppo non li vendono.": "Tohle znamená, že chceš koupit tramvaj. Ty se tu bohužel neprodávají.",
  "Così è solo un pezzo di frase: serve l'accusativo e prosím.": "To je jen kus věty: je potřeba 4. pád a prosím.",
  "na + accusativo indica la durata prevista.": "na + 4. pád vyjadřuje plánovanou dobu.",
  "Za třicet minut significa \"fra trenta minuti\".": "Za třicet minut znamená, že to bude až po třiceti minutách.",
  "La frase è giusta, ma hai chiesto quello da novanta minuti.": "Věta je správně, ale tohle je jízdenka na devadesát minut.",
  "Promiňte per chiedere con gentilezza; na Hrad è movimento, quindi accusativo.": "Promiňte je zdvořilý začátek otázky; na Hrad je pohyb, proto 4. pád.",
  "Non ha senso, e con jsi le dai del tu.": "Nedává to smysl a jsi je tykání.",
  "Mancano la preposizione e il soggetto giusto: jedu vuol dire \"vado io\".": "Chybí předložka a správný podmět: jedu znamená „já jedu“.",
  "za + accusativo per il futuro: za tři zastávky.": "za + 4. pád o budoucnosti: za tři zastávky.",
  "Due si dice dvě. Ha detto tři.": "Paní řekla tři, ne dvě.",
  "Cinque si dice pět. Ha detto tři.": "Paní řekla tři, ne pět.",
  "Tady je: \"eccolo, è qui\".": "Tady je: ukazuješ, kde jízdenka je.",
  "Hai detto \"sono un biglietto\".": "Tohle znamená, že ty jsi jízdenka.",
  "Hai detto \"grazie, non voglio\": il controllore non offre nulla.": "Tohle znamená, že něco odmítáš, ale revizor nic nenabízí.",
  "Kde je…? è la domanda base per trovare un posto.": "Kde je…? je základní otázka, když hledáš místo.",
  "Hai detto \"dove sono io cattedrale\". Per un luogo serve je.": "Jsem je 1. osoba („já“). U místa je potřeba je.",
  "Kam vuol dire \"verso dove\", con il movimento. Per trovare un luogo si dice kde.": "Kam se ptá na směr pohybu. Když hledáš místo, řekneš kde.",
  "rovně = dritto, doleva = a sinistra, doprava = a destra.": "Rovně, doleva a doprava jsou základní směry.",
  "A destra sarebbe doprava. Ha detto doleva, a sinistra.": "Pán řekl doleva, ne doprava.",
  "Ha detto prima rovně, dritto, e poi doleva.": "Pán řekl nejdřív rovně a potom doleva.",
  "Lístek è maschile inanimato: all'accusativo non cambia.": "Lístek je mužský neživotný: ve 4. pádě se nemění.",
  "Lístku non è la forma giusta qui: basta jeden lístek.": "Lístku tady není správný tvar: stačí jeden lístek.",
  "Sto vuol dire \"cento\": hai chiesto cento biglietti.": "Sto lístků je příliš mnoho: chceš jen jeden.",
  "dvě stě = duecento.": "Dvě stě je 200.",
  "Venti si dice dvacet.": "Dvacet je 20, paní řekla dvě stě.",
  "Duemila si dice dva tisíce.": "2000 se řekne dva tisíce.",
  "vlevo = a sinistra, vpravo = a destra.": "Šatna je vlevo. Vlevo a vpravo říkají, kde něco je.",
  "A destra ci sono i bagni: vpravo. La šatna è vlevo.": "Vpravo jsou toalety. Šatna je vlevo.",
  "Dritto sarebbe rovně. Ha detto vlevo.": "Paní neřekla rovně, řekla vlevo.",
  "pro + accusativo: \"per\".": "pro + 4. pád.",
  "Hai detto \"sì, sono una prenotazione\".": "Tohle znamená, že ty jsi rezervace.",
  "Hai detto solo \"non ho un tavolo\": non hai chiesto niente.": "Tohle jen říká, že stůl nemáš: o nic nežádáš.",
  "Pivo è neutro: all'accusativo non cambia.": "Pivo je středního rodu: ve 4. pádě se nemění.",
  "Perlivá voda è frizzante, neperlivá è naturale. Accusativo: vodu.": "Voda je perlivá, nebo neperlivá. 4. pád: vodu.",
  "Pít non vuole se: frase senza senso.": "Sloveso pít nemá se: věta nedává smysl.",
  "s + strumentale: knedlík diventa knedlíkem.": "s + 7. pád: z knedlík je knedlíkem.",
  "Dopo s serve lo strumentale: knedlíkem.": "Po s je potřeba 7. pád: knedlíkem.",
  "Hai detto \"sono un gulasch\".": "Tohle znamená, že ty jsi guláš.",
  "Zaplatím è la frase standard per chiedere il conto.": "Zaplatím je běžná věta, když chceš účet.",
  "Molto maleducato: dej dà del tu e kluk vuol dire \"ragazzo\".": "Velmi nezdvořilé: dej je tykání a kluku se číšníkovi neříká.",
  "Hai chiesto che ore sono.": "Tohle je otázka na čas.",
  "tři sta = trecento, padesát = cinquanta.": "Tři sta padesát je 350.",
  "Centocinquanta si dice sto padesát.": "150 se řekne sto padesát.",
  "Cinquecentotrenta si dice pět set třicet.": "530 se řekne pět set třicet.",
  "v + locativo: la salsiccia è dentro il panino, v rohlíku.": "v + 6. pád: párek je uvnitř rohlíku.",
  "Senza movimento, dopo v serve il locativo: v rohlíku.": "Bez pohybu je po v potřeba 6. pád: v rohlíku.",
  "Hai detto \"sono una salsiccia\".": "Tohle znamená, že ty jsi párek.",
  "s + strumentale: hořčice diventa hořčicí.": "s + 7. pád: z hořčice je hořčicí.",
  "Dopo s nel senso di \"con\" serve lo strumentale: hořčicí.": "Po s je tady potřeba 7. pád: hořčicí.",
  "Grammatica giusta, ma significa \"senza senape\".": "Gramaticky správně, ale ty hořčici chceš.",
  "šedesát = sessanta. Attenzione a šestnáct, sedici.": "Šedesát je 60. Pozor na šestnáct, to je 16.",
  "Sedici si dice šestnáct.": "16 se řekne šestnáct.",
  "Seicento si dice šest set.": "600 se řekne šest set.",
  "Il soggetto è hlava, la parte che fa male. Mě è la persona.": "Podmět je hlava, tedy to, co bolí. Mě je osoba.",
  "Bolím vorrebbe dire \"io faccio male\". Il soggetto è hlava: bolí mě hlava.": "Bolím by znamenalo, že bolíš ty. Podmět je hlava: bolí mě hlava.",
  "Hai detto \"ho una testa\". Vero, ma non aiuta.": "Hlavu máš, to je pravda, ale nepomůže to.",
  "po + locativo: po jídle, \"dopo il pasto\".": "po + 6. pád: po jídle.",
  "Prima di mangiare sarebbe před jídlem.": "Paní řekla po jídle, ne před jídlem.",
  "Di notte sarebbe v noci. Ha detto po jídle.": "Paní neřekla v noci, řekla po jídle.",
  "Kolik stojí…? è la domanda base per il prezzo.": "Kolik stojí…? je základní otázka na cenu.",
  "Hai chiesto alla commessa \"quanto costa lei?\".": "Tohle je otázka, kolik stojí prodavačka.",
  "Hai chiesto dov'è la tazza, ma ce l'hai davanti.": "Tohle je otázka, kde hrnek je, ale máš ho před sebou.",
  "Hrnek è maschile in ceco, quindi ho. In italiano \"tazza\" è femminile.": "Hrnek je mužského rodu, proto ho.",
  "Ji è femminile, ma hrnek è maschile: ho.": "Ji je ženský rod, ale hrnek je mužský: ho.",
  "Vzít si vuole si, non se: si prende qualcosa per sé.": "Vzít si má si, ne se: bereš něco pro sebe.",
  "Con gli amici si dà del tu: ahoj, a ty?": "S kamarády si tykáme: ahoj, a ty?",
  "Troppo formale: è un'amica, si usa ahoj e il tu.": "Příliš formální: Eva je kamarádka, řekneš ahoj a tykáš.",
  "Calco dall'italiano: \"sto bene\" si dice mám se dobře.": "Tak se to česky neříká: správně je mám se dobře.",
  "být + na + locativo: Pražský hrad diventa Pražském hradě.": "být + na + 6. pád: z Pražský hrad je Pražském hradě.",
  "být + v + locativo: Národní muzeum diventa Národním muzeu.": "být + v + 6. pád: z Národní muzeum je Národním muzeu.",
  "Do indica movimento. Con být serve il locativo: v muzeu.": "Do vyjadřuje pohyb. Se slovesem být je potřeba 6. pád: v muzeu.",
  "Frase corretta, ma vuol dire \"sono stato sulla Luna\".": "Věta je správně, ale na Měsíci jsi dnes {nebyl|nebyla}.",
  "Mít è il modo normale di dire cosa hai mangiato.": "Mít je běžný způsob, jak říct, co jsi {jedl|jedla}.",
  "È al presente: \"ho il pranzo\". Eva chiede del passato.": "To je přítomný čas, ale Eva se ptá na minulost.",
  "È al futuro: \"mangerò\".": "To je budoucí čas, ale Eva se ptá na minulost.",
  "Rád per un uomo, ráda per una donna.": "Rád říká muž, ráda říká žena.",
  "Musím jít: \"devo andare\". Domů è \"a casa\", con il movimento.": "Musím jít je potřeba odejít. Domů se říká při pohybu.",
  "Hai detto \"no, sono una birra\".": "Tohle znamená, že ty jsi pivo.",
  "Ahoj si usa anche per salutare quando te ne vai.": "Ahoj se říká i při loučení.",
  "Formale e al maschile: pane vuol dire \"signore\".": "Formální a mužský rod: Eva není pán.",
  "Dobré ráno è \"buongiorno\", di mattina presto.": "Dobré ráno se říká brzy ráno, a teď je večer."
 },
 "uk": {
  "← Menu": "← Меню",
  "Umore": "Настрій",
  "Una giornata a Praga": "День у Празі",
  "Hai mille corone e un giorno intero. Ordina al bar, compra il biglietto, chiedi la strada. Ogni scelta cambia la tua giornata: se sbagli frase nessuno ti capisce e il tuo umore scende.": "У тебе тисяча крон і цілий день. Замов каву, купи квиток, запитай дорогу. Кожен вибір змінює твій день: якщо помилишся у фразі, тебе не зрозуміють і настрій погіршиться.",
  "Parli di te al": "Про себе говориш у роді",
  "Maschile: byl jsem": "Чоловічий: byl jsem",
  "Femminile: byla jsem": "Жіночий: byla jsem",
  "Mostra subito l'italiano": "Одразу показувати українську",
  "Inizia la giornata": "Почати день",
  "Avanti": "Далі",
  "al primo colpo": "з першої спроби",
  "umore": "настрій",
  "Kč rimaste": "Kč залишилося",
  "Da ripassare": "Варто повторити",
  "Le frasi della tua giornata": "Фрази твого дня",
  "Rivivi la giornata": "Прожити день знову",
  "Traduci": "Перекласти",
  "Luoghi visti finora: {a} su {b}": "Відвідано місць: {a} з {b}",
  "Hai speso {n} Kč.": "Ти {витратив|витратила} {n} Kč.",
  "Fine della giornata": "Кінець дня",
  "Sei sopravvissut{o|a} a Praga": "Ти {вижив|вижила} в Празі",
  "Quasi {un praghese|una praghese}!": "Майже {празянин|празянка}!",
  "Ottim{o|a} turista": "{Чудовий турист|Чудова туристка}",
  "al Castello": "у Празькому граді",
  "al Museo Nazionale": "у Національному музеї",
  "un gulasch al ristorante": "гуляш у ресторані",
  "un hot dog al chiosco": "хот-дог у кіоску",
  "un salto in farmacia": "похід до аптеки",
  "una tazza come souvenir": "чашка на згадку",
  "Mattina {m}, pranzo con {l}, {a} e la sera in hospoda con Eva.": "Зранку {m}, на обід {l}, {a}, а ввечері пивниця з Євою.",
  "Avevi scelto \"{w}\". {y}": "Твій вибір: «{w}». {y}",
  "Ti restano {n} luoghi da vedere: la prossima volta scegli strade diverse.": "Залишилося місць: {n}. Наступного разу вибери інші шляхи.",
  "Hai visto tutti i luoghi della giornata.": "Усі місця цього дня вже відвідано.",
  "Il tuo programma": "Твій план",
  "Al ristorante: più caro e con calma.": "У ресторан: дорожче й без поспіху.",
  "Al chiosco: veloce ed economico.": "У кіоск: швидко й дешево.",
  "Ordina un caffè con latte.": "Замов каву з молоком.",
  "Decidi tu: solo il caffè, o anche un dolce (koláč)?": "Вирішуй: лише каву чи ще й солодке (koláč)?",
  "Paga con la carta.": "Заплати карткою.",
  "Dove vuoi andare?": "Куди хочеш піти?",
  "Compra un biglietto del tram.": "Купи квиток на трамвай.",
  "Il viaggio è breve: prendi quello da 30 minuti.": "Поїздка коротка: візьми квиток на 30 хвилин.",
  "Chiedi a una signora se questo tram va al Castello.": "Запитай у пані, чи цей трамвай їде до Граду.",
  "Fra quante fermate devi scendere?": "Через скільки зупинок тобі виходити?",
  "È il controllore: mostra il biglietto.": "Це контролер: покажи квиток.",
  "Non trovi la cattedrale: chiedi a un signore.": "Ти не можеш знайти собор: запитай у пана.",
  "Da che parte vai?": "Куди ти підеш?",
  "Compra un biglietto.": "Купи квиток.",
  "Quanto devi pagare?": "Скільки треба заплатити?",
  "Vuoi lasciare il cappotto (šatna = guardaroba). Da che parte vai?": "Хочеш залишити пальто (šatna = гардероб). Куди ти підеш?",
  "Dove mangi?": "Де ти поїси?",
  "Non hai prenotato: chiedi un tavolo per una persona.": "У тебе немає бронювання: попроси столик на одну особу.",
  "Scegli da bere.": "Вибери напій.",
  "Ordina il gulasch con i canederli (knedlík).": "Замов гуляш із кнедликом (knedlík).",
  "Hai finito: chiedi il conto.": "Ти {поїв|поїла}: попроси рахунок.",
  "Quanto paghi?": "Скільки ти платиш?",
  "Ordina un hot dog (párek v rohlíku).": "Замов хот-дог (párek v rohlíku).",
  "Scegli la senape (hořčice).": "Вибери гірчицю (hořčice).",
  "Come passi il pomeriggio?": "Як ти проведеш пообіддя?",
  "Dì che ti fa male la testa.": "Скажи, що в тебе болить голова.",
  "Quando devi prendere le pastiglie?": "Коли треба приймати пігулки?",
  "Vedi una bella tazza (hrnek): chiedi quanto costa.": "Ти бачиш гарну чашку (hrnek): запитай, скільки вона коштує.",
  "La prendi.": "Ти береш її.",
  "Eva è un'amica: rispondi e chiedi come sta.": "Єва твоя подруга: дай відповідь і запитай, як у неї справи.",
  "Racconta dove sei {stato|stata} stamattina.": "Розкажи, де ти {був|була} зранку.",
  "Rispondi con quello che hai mangiato davvero.": "Дай відповідь про те, що ти справді {їв|їла}.",
  "Decidi tu.": "Вирішуй.",
  "Salutala.": "Попрощайся з нею.",
  "Fra tre fermate": "Через три зупинки",
  "Fra due fermate": "Через дві зупинки",
  "Fra cinque fermate": "Через п’ять зупинок",
  "Dritto, poi a sinistra": "Прямо, потім ліворуч",
  "Dritto, poi a destra": "Прямо, потім праворуч",
  "A sinistra, poi dritto": "Ліворуч, потім прямо",
  "200 corone": "200 крон",
  "20 corone": "20 крон",
  "2000 corone": "2000 крон",
  "A sinistra": "Ліворуч",
  "A destra": "Праворуч",
  "Sempre dritto": "Весь час прямо",
  "350 corone": "350 крон",
  "150 corone": "150 крон",
  "530 corone": "530 крон",
  "60 corone": "60 крон",
  "16 corone": "16 крон",
  "600 corone": "600 крон",
  "Dopo mangiato": "Після їжі",
  "Prima di mangiare": "Перед їжею",
  "Durante la notte": "Уночі",
  "kartou è lo strumentale di karta: \"con la carta\".": "Kartou це орудний від karta: чим платиш.",
  "Serve il mezzo con cui paghi: lo strumentale kartou, non il nominativo.": "Треба сказати, чим платиш: орудний kartou, а не називний.",
  "Con l'accusativo sembra che tu stia chiedendo una carta.": "Зі знахідним здається, що ти просиш картку.",
  "Per ordinare si usa l'accusativo: káva diventa kávu.": "Замовляючи, вживають знахідний: káva стає kávu.",
  "Hai detto \"sono un caffè con latte\". Jsem vuol dire \"sono\".": "Це означає «я кава з молоком». Jsem означає «я є».",
  "Hai detto \"ho un caffè con latte\": il barista pensa che ce l'hai già.": "Це означає «у мене є кава з молоком»: бариста подумає, що вона в тебе вже є.",
  "To je všechno: frase utilissima alla cassa.": "To je všechno: дуже корисна фраза біля каси.",
  "Ještě jeden: \"ancora uno\". Il dolce ti mette di buon umore.": "Ještě jeden: «ще один». Солодке покращує настрій.",
  "Dobrou noc è \"buonanotte\": sono le otto di mattina.": "Dobrou noc означає «на добраніч», а зараз восьма ранку.",
  "Accusativo: jedna jízdenka diventa jednu jízdenku.": "Знахідний: jedna jízdenka стає jednu jízdenku.",
  "Hai detto \"voglio un tram\". Purtroppo non li vendono.": "Це означає «я хочу трамвай». На жаль, їх тут не продають.",
  "Così è solo un pezzo di frase: serve l'accusativo e prosím.": "Це лише шматок фрази: потрібен знахідний і prosím.",
  "na + accusativo indica la durata prevista.": "na + знахідний означає запланований час.",
  "Za třicet minut significa \"fra trenta minuti\".": "Za třicet minut означає «через тридцять хвилин».",
  "La frase è giusta, ma hai chiesto quello da novanta minuti.": "Фраза правильна, але це квиток на дев’яносто хвилин.",
  "Promiňte per chiedere con gentilezza; na Hrad è movimento, quindi accusativo.": "Promiňte для ввічливого запитання; na Hrad це рух, тому знахідний.",
  "Non ha senso, e con jsi le dai del tu.": "Це не має сенсу, а jsi це звертання на «ти».",
  "Mancano la preposizione e il soggetto giusto: jedu vuol dire \"vado io\".": "Бракує прийменника й правильного підмета: jedu означає «я їду».",
  "za + accusativo per il futuro: za tři zastávky.": "za + знахідний про майбутнє: za tři zastávky.",
  "Due si dice dvě. Ha detto tři.": "«Дві» це dvě. Вона сказала tři.",
  "Cinque si dice pět. Ha detto tři.": "«П’ять» це pět. Вона сказала tři.",
  "Tady je: \"eccolo, è qui\".": "Tady je: «ось він, тут».",
  "Hai detto \"sono un biglietto\".": "Це означає «я квиток».",
  "Hai detto \"grazie, non voglio\": il controllore non offre nulla.": "Це означає «дякую, не хочу»: контролер нічого не пропонує.",
  "Kde je…? è la domanda base per trovare un posto.": "Kde je…? це базове запитання, щоб знайти місце.",
  "Hai detto \"dove sono io cattedrale\". Per un luogo serve je.": "Це означає «де я собор». Для місця потрібно je.",
  "Kam vuol dire \"verso dove\", con il movimento. Per trovare un luogo si dice kde.": "Kam означає «куди», з рухом. Щоб знайти місце, кажуть kde.",
  "rovně = dritto, doleva = a sinistra, doprava = a destra.": "rovně = прямо, doleva = ліворуч, doprava = праворуч.",
  "A destra sarebbe doprava. Ha detto doleva, a sinistra.": "«Праворуч» це doprava. Він сказав doleva, ліворуч.",
  "Ha detto prima rovně, dritto, e poi doleva.": "Він сказав спочатку rovně, прямо, а потім doleva.",
  "Lístek è maschile inanimato: all'accusativo non cambia.": "Lístek чоловічого роду, неістота: у знахідному не змінюється.",
  "Lístku non è la forma giusta qui: basta jeden lístek.": "Lístku тут неправильна форма: достатньо jeden lístek.",
  "Sto vuol dire \"cento\": hai chiesto cento biglietti.": "Sto означає «сто»: це сто квитків.",
  "dvě stě = duecento.": "dvě stě = двісті.",
  "Venti si dice dvacet.": "«Двадцять» це dvacet.",
  "Duemila si dice dva tisíce.": "«Дві тисячі» це dva tisíce.",
  "vlevo = a sinistra, vpravo = a destra.": "vlevo = ліворуч, vpravo = праворуч.",
  "A destra ci sono i bagni: vpravo. La šatna è vlevo.": "Праворуч туалети: vpravo. Šatna vlevo.",
  "Dritto sarebbe rovně. Ha detto vlevo.": "«Прямо» це rovně. Вона сказала vlevo.",
  "pro + accusativo: \"per\".": "pro + знахідний: «для».",
  "Hai detto \"sì, sono una prenotazione\".": "Це означає «так, я бронювання».",
  "Hai detto solo \"non ho un tavolo\": non hai chiesto niente.": "Це лише означає «у мене немає столика»: ти нічого не просиш.",
  "Pivo è neutro: all'accusativo non cambia.": "Pivo середнього роду: у знахідному не змінюється.",
  "Perlivá voda è frizzante, neperlivá è naturale. Accusativo: vodu.": "Perlivá voda газована, neperlivá негазована. Знахідний: vodu.",
  "Pít non vuole se: frase senza senso.": "Pít не вживається із se: фраза не має сенсу.",
  "s + strumentale: knedlík diventa knedlíkem.": "s + орудний: knedlík стає knedlíkem.",
  "Dopo s serve lo strumentale: knedlíkem.": "Після s потрібен орудний: knedlíkem.",
  "Hai detto \"sono un gulasch\".": "Це означає «я гуляш».",
  "Zaplatím è la frase standard per chiedere il conto.": "Zaplatím це звична фраза, щоб попросити рахунок.",
  "Molto maleducato: dej dà del tu e kluk vuol dire \"ragazzo\".": "Дуже неввічливо: dej це звертання на «ти», а kluk означає «хлопець».",
  "Hai chiesto che ore sono.": "Це запитання про те, котра година.",
  "tři sta = trecento, padesát = cinquanta.": "tři sta = триста, padesát = п’ятдесят.",
  "Centocinquanta si dice sto padesát.": "«Сто п’ятдесят» це sto padesát.",
  "Cinquecentotrenta si dice pět set třicet.": "«П’ятсот тридцять» це pět set třicet.",
  "v + locativo: la salsiccia è dentro il panino, v rohlíku.": "v + місцевий: сосиска всередині булочки, v rohlíku.",
  "Senza movimento, dopo v serve il locativo: v rohlíku.": "Без руху після v потрібен місцевий: v rohlíku.",
  "Hai detto \"sono una salsiccia\".": "Це означає «я сосиска».",
  "s + strumentale: hořčice diventa hořčicí.": "s + орудний: hořčice стає hořčicí.",
  "Dopo s nel senso di \"con\" serve lo strumentale: hořčicí.": "Після s у значенні «з» потрібен орудний: hořčicí.",
  "Grammatica giusta, ma significa \"senza senape\".": "Граматично правильно, але це означає «без гірчиці».",
  "šedesát = sessanta. Attenzione a šestnáct, sedici.": "šedesát = шістдесят. Обережно: šestnáct це шістнадцять.",
  "Sedici si dice šestnáct.": "«Шістнадцять» це šestnáct.",
  "Seicento si dice šest set.": "«Шістсот» це šest set.",
  "Il soggetto è hlava, la parte che fa male. Mě è la persona.": "Підмет це hlava, те, що болить. Mě це людина.",
  "Bolím vorrebbe dire \"io faccio male\". Il soggetto è hlava: bolí mě hlava.": "Bolím означало б «я болю». Підмет це hlava: bolí mě hlava.",
  "Hai detto \"ho una testa\". Vero, ma non aiuta.": "Це означає «у мене є голова». Правда, але не допоможе.",
  "po + locativo: po jídle, \"dopo il pasto\".": "po + місцевий: po jídle, «після їжі».",
  "Prima di mangiare sarebbe před jídlem.": "«Перед їжею» це před jídlem.",
  "Di notte sarebbe v noci. Ha detto po jídle.": "«Уночі» це v noci. Вона сказала po jídle.",
  "Kolik stojí…? è la domanda base per il prezzo.": "Kolik stojí…? це базове запитання про ціну.",
  "Hai chiesto alla commessa \"quanto costa lei?\".": "Це запитання до продавчині: «скільки коштуєте ви?».",
  "Hai chiesto dov'è la tazza, ma ce l'hai davanti.": "Це запитання, де чашка, а вона перед тобою.",
  "Hrnek è maschile in ceco, quindi ho. In italiano \"tazza\" è femminile.": "Hrnek у чеській чоловічого роду, тому ho. Українська «чашка» жіночого роду.",
  "Ji è femminile, ma hrnek è maschile: ho.": "Ji жіночого роду, а hrnek чоловічого: ho.",
  "Vzít si vuole si, non se: si prende qualcosa per sé.": "Vzít si вживається із si, а не se: береш щось для себе.",
  "Con gli amici si dà del tu: ahoj, a ty?": "З друзями на «ти»: ahoj, a ty?",
  "Troppo formale: è un'amica, si usa ahoj e il tu.": "Занадто офіційно: це подруга, кажуть ahoj і на «ти».",
  "Calco dall'italiano: \"sto bene\" si dice mám se dobře.": "Так чеською не кажуть: «у мене все добре» це mám se dobře.",
  "být + na + locativo: Pražský hrad diventa Pražském hradě.": "být + na + місцевий: Pražský hrad стає Pražském hradě.",
  "být + v + locativo: Národní muzeum diventa Národním muzeu.": "být + v + місцевий: Národní muzeum стає Národním muzeu.",
  "Do indica movimento. Con být serve il locativo: v muzeu.": "Do означає рух. Із být потрібен місцевий: v muzeu.",
  "Frase corretta, ma vuol dire \"sono stato sulla Luna\".": "Фраза правильна, але це означає «я {був|була} на Місяці».",
  "Mít è il modo normale di dire cosa hai mangiato.": "Mít це звичайний спосіб сказати, що ти {їв|їла}.",
  "È al presente: \"ho il pranzo\". Eva chiede del passato.": "Це теперішній час: «у мене обід». Єва питає про минуле.",
  "È al futuro: \"mangerò\".": "Це майбутній час: «я їстиму».",
  "Rád per un uomo, ráda per una donna.": "Rád каже чоловік, ráda каже жінка.",
  "Musím jít: \"devo andare\". Domů è \"a casa\", con il movimento.": "Musím jít: «мушу йти». Domů означає «додому», з рухом.",
  "Hai detto \"no, sono una birra\".": "Це означає «ні, я пиво».",
  "Ahoj si usa anche per salutare quando te ne vai.": "Ahoj кажуть і на прощання.",
  "Formale e al maschile: pane vuol dire \"signore\".": "Офіційно й у чоловічому роді: pane означає «пане».",
  "Dobré ráno è \"buongiorno\", di mattina presto.": "Dobré ráno означає «доброго ранку», а зараз вечір.",
  "Con la carta, per favore.": "Карткою, будь ласка.",
  "Buongiorno, che cosa prende?": "Добрий день, що будете брати?",
  "Un caffè con latte, per favore.": "Каву з молоком, будь ласка.",
  "Qualcos'altro?": "Щось іще?",
  "No, è tutto, grazie.": "Ні, це все, дякую.",
  "Sì, ancora un dolce, per favore.": "Так, ще один пиріжок, будь ласка.",
  "Sono novanta corone. Paga con carta o in contanti?": "Дев’яносто крон. Платите карткою чи готівкою?",
  "Sono centotrenta corone. Paga con carta o in contanti?": "Сто тридцять крон. Платите карткою чи готівкою?",
  "È una bella mattina. Dove andrai?": "Чудовий ранок. Куди ти підеш?",
  "Al Castello di Praga.": "До Празького граду.",
  "Al Museo Nazionale.": "До Національного музею.",
  "Buongiorno, desidera?": "Добрий день, що бажаєте?",
  "Un biglietto, per favore.": "Один квиток, будь ласка.",
  "Da trenta minuti o da novanta?": "На тридцять хвилин чи на дев’яносто?",
  "Da trenta minuti, per favore.": "На тридцять хвилин, будь ласка.",
  "Scusi, questo tram va al Castello?": "Перепрошую, цей трамвай їде до Граду?",
  "Sì, ci va. Scenda fra tre fermate.": "Так, їде. Виходьте через три зупинки.",
  "Buongiorno, biglietti, per favore.": "Добрий день, ваші квитки, будь ласка.",
  "Eccolo, prego.": "Ось він, прошу.",
  "Scusi, dov'è la cattedrale?": "Перепрошую, де собор?",
  "Vada dritto e poi a sinistra.": "Ідіть прямо, а потім ліворуч.",
  "Buongiorno. Quanti biglietti?": "Добрий день. Скільки квитків?",
  "Sono duecento corone.": "Двісті крон.",
  "I bagni sono a destra, il guardaroba è a sinistra.": "Туалети праворуч, гардероб ліворуч.",
  "È mezzogiorno e hai fame.": "Полудень, і {ти голодний|ти голодна}.",
  "Buongiorno. Ha una prenotazione?": "Добрий день. У вас є бронювання?",
  "No. Ha un tavolo libero per una persona?": "Ні. У вас є вільний столик на одну особу?",
  "Che cosa prende da bere?": "Що будете пити?",
  "Una birra piccola, per favore.": "Мале пиво, будь ласка.",
  "Acqua naturale, per favore.": "Негазовану воду, будь ласка.",
  "E da mangiare?": "А їсти?",
  "Gulasch con i canederli, per favore.": "Гуляш із кнедликом, будь ласка.",
  "Vorrei pagare, per favore.": "Я хочу заплатити, будь ласка.",
  "Sono trecentocinquanta corone.": "Триста п’ятдесят крон.",
  "Che cosa le do?": "Що вам подати?",
  "Un hot dog, per favore.": "Хот-дог, будь ласка.",
  "Con la senape o con il ketchup?": "З гірчицею чи з кетчупом?",
  "Con la senape, per favore.": "З гірчицею, будь ласка.",
  "Sessanta corone.": "Шістдесят крон.",
  "È pomeriggio. E adesso?": "Уже пообіддя. Що тепер?",
  "Mi fa male la testa, vado in farmacia.": "У мене болить голова, я йду до аптеки.",
  "Mi compro un souvenir.": "Я куплю собі сувенір.",
  "Buongiorno, che disturbo ha?": "Добрий день, що вас турбує?",
  "Mi fa male la testa.": "У мене болить голова.",
  "Ecco le pastiglie. Le prenda dopo mangiato.": "Ось пігулки. Приймайте їх після їжі.",
  "Quanto costa questa tazza?": "Скільки коштує ця чашка?",
  "Centocinquanta corone.": "Сто п’ятдесят крон.",
  "La prendo.": "Я її візьму.",
  "Ciao! Come stai?": "Привіт! Як справи?",
  "Ciao, sto bene, e tu?": "Привіт, у мене все добре, а в тебе?",
  "Che cosa hai fatto oggi?": "Що ти сьогодні {робив|робила}?",
  "{Sono stato|Sono stata} al Castello di Praga.": "Я {був|була} в Празькому граді.",
  "{Sono stato|Sono stata} al Museo Nazionale.": "Я {був|була} в Національному музеї.",
  "E che cosa hai mangiato a pranzo?": "А що ти {їв|їла} на обід?",
  "Ho mangiato gulasch con i canederli.": "Я {їв|їла} гуляш із кнедликом.",
  "Ho mangiato un hot dog.": "Я {їв|їла} хот-дог.",
  "Prendi un'altra birra?": "Вип’єш ще одне пиво?",
  "Sì, volentieri.": "Так, залюбки.",
  "No, grazie, devo andare a casa.": "Ні, дякую, мені треба додому.",
  "Allora ciao, stammi bene!": "Ну, бувай, щасти тобі!",
  "Ciao, anche tu!": "Бувай, тобі теж!"
 }
};

Object.assign(TR.cs, {
 "Ti servono due chili di patate.": "Potřebuješ dvě kila brambor.",
 "Dopo una quantità serve il genitivo: brambory diventa brambor.": "Po množství následuje 2. pád: brambory – brambor.",
 "Dopo una quantità serve il genitivo plurale: brambor.": "Po množství je potřeba 2. pád množného čísla: brambor.",
 "Kilo è neutro: si dice dvě kila, non dva.": "Kilo je střední rod: říkáme dvě kila, ne dva.",
 "Com'è il prezzo dei pomodori (rajčata)?": "Jaká je cena rajčat?",
 "Oggi costano meno di ieri": "Dnes jsou levnější než včera",
 "levný = economico, levnější = più economico; než = di.": "levný – levnější; po 2. stupni následuje než.",
 "Oggi costano più di ieri": "Dnes jsou dražší než včera",
 "Più caro sarebbe dražší. Ha detto levnější.": "Dražší znamená opak. Prodavač řekl levnější.",
 "Oggi costano come ieri": "Dnes stojí stejně jako včera",
 "Come ieri sarebbe stejně jako včera. Ha detto levnější než.": "To by bylo stejně jako včera. Prodavač řekl levnější než.",
 "Hai solo una banconota da mille: chiedi se puoi pagare con quella.": "Máš jen tisícovku: zeptej se, jestli s ní můžeš zaplatit.",
 "Lo strumentale indica il mezzo: tisícovka diventa tisícovkou.": "7. pád vyjadřuje prostředek: tisícovka – tisícovkou.",
 "Con l'accusativo sembra che tu voglia pagare mille corone, non con la banconota.": "Se 4. pádem to zní, že chceš zaplatit celou tisícovku.",
 "Il nominativo non va bene: serve lo strumentale, tisícovkou.": "1. pád tady nejde: je potřeba 7. pád, tisícovkou.",
 "Che cosa fai adesso?": "Co uděláš teď?",
 "Vado alla posta: devo spedire un pacco.": "Musíš poslat balík.",
 "hai spedito un pacco a Brno,": "poslal{|a} jsi balík do Brna,",
 "Vado dalla parrucchiera: ho i capelli troppo lunghi.": "Máš moc dlouhé vlasy.",
 "ti sei tagliat{o|a} i capelli,": "nechal{|a} ses ostříhat,",
 "Vuoi spedire un pacco a Brno.": "Chceš poslat balík do Brna.",
 "Chtěl bych è il modo gentile. Poslat è perfettivo: lo fai una volta sola. Do + genitivo: do Brna.": "Chtěl bych je zdvořilé. Poslat je dokonavé: uděláš to jednou. Do + 2. pád: do Brna.",
 "Posílat è imperfettivo (azione ripetuta), e dopo do serve il genitivo: Brna.": "Posílat je nedokonavé (opakuje se) a po do je 2. pád: Brna.",
 "Per le città si usa do, non na: do Brna.": "U měst se používá do, ne na: do Brna.",
 "Quando arriva il pacco?": "Kdy balík dorazí?",
 "Domani, al più tardi venerdì": "Zítra, nejpozději v pátek",
 "nejpozději = al più tardi: è il superlativo di pozdě.": "nejpozději je 3. stupeň od pozdě.",
 "Solo venerdì": "Až v pátek",
 "Ha detto prima zítra, domani.": "Úřednice řekla nejdřív zítra.",
 "Ieri": "Včera",
 "Ieri si dice včera. Ha detto zítra, domani.": "Úřednice řekla zítra, ne včera.",
 "Chiedi di accorciarli solo un po'.": "Požádej, aby vlasy jen trochu zkrátila.",
 "Zkrátit viene da krátký, corto: rendere più corto.": "Zkrátit je od krátký: udělat kratší.",
 "Hai detto «un po' lunghi»: non è una richiesta.": "Řekl{|a} jsi jen trochu dlouhé: to není žádost.",
 "Málo vuol dire «poco, troppo poco»: per «un po'» si dice trochu. E serve il perfettivo zkrátit.": "Málo znamená nedostatek: tady se hodí trochu. A je potřeba dokonavé zkrátit.",
 "Prima di pagare, chiedi quanto costerà.": "Před placením se zeptej, kolik to bude stát.",
 "Bude stát: futuro di stát con budu + infinito.": "Bude stát: budoucí čas nedokonavého slovesa.",
 "Stálo è al passato: «quanto è costato».": "Stálo je minulý čas, ptáš se ale dopředu.",
 "Hai chiesto alla parrucchiera quanto costa lei.": "Ptáš se, kolik stojí kadeřnice.",
 "Ti fa male un dente: prendi un appuntamento per una visita.": "Bolí tě zub: objednej se na prohlídku.",
 "Objednat se na + accusativo: prendere un appuntamento.": "Objednat se na + 4. pád.",
 "Sembra che tu voglia ordinare un dente, come al ristorante.": "Zní to, jako by sis chtěl{|a} zub objednat jako jídlo.",
 "Dopo objednat se si usa na + accusativo: na prohlídku.": "Po objednat se je na + 4. pád: na prohlídku.",
 "Giovedì lavori: spiegalo e proponi venerdì.": "Ve čtvrtek pracuješ: vysvětli to a navrhni pátek.",
 "Až = non prima di: až v pátek, solo venerdì. E ve čtvrtek prende la e, perché v davanti a čt è difficile da dire.": "Až znamená ne dřív: až v pátek. Ve čtvrtek má e kvůli výslovnosti.",
 "Il lavoro di giovedì è nel futuro: non puoi usare il passato.": "Práce ve čtvrtek teprve bude: minulý čas nedává smysl.",
 "Hai invertito i giorni: è giovedì che lavori.": "Prohodil{|a} jsi dny: pracuješ ve čtvrtek.",
 "Che cosa preferisci?": "Co chceš raději?",
 "Andiamo al cinema.": "Do kina.",
 "poi sei andat{o|a} al cinema con Tomáš.": "pak jsi byl{|a} s Tomášem v kině.",
 "Vengo da voi a cena.": "K Tomášovi na večeři.",
 "poi hai cenato da Tomáš.": "pak jsi večeřel{|a} u Tomáše.",
 "Compra due biglietti per le otto.": "Kup dva lístky na osmou.",
 "Lístek è maschile: dva lístky. Per l'orario di uno spettacolo si usa na + accusativo.": "Lístek je mužský rod: dva lístky. Na + 4. pád: na osmou.",
 "Dvě è per femminili e neutri. Lístek è maschile: dva.": "Dvě je pro ženský a střední rod. Lístek je mužský: dva.",
 "Non è una forma possibile: si dice na osmou.": "Takový tvar neexistuje: říkáme na osmou.",
 "Rispondi che ti è piaciuto molto.": "Odpověz, že se ti moc líbil.",
 "Come in italiano: il film piace a me. Mi è il dativo.": "Líbí se mi: film je podmět, já jsem ve 3. pádě.",
 "Hai detto che sei tu a essere piaciut{o|a}.": "Řekl{|a} jsi, že ses líbil{|a} ty.",
 "Mě è accusativo. Con líbit se serve se mi.": "Mě je 4. pád. Po líbit se je se mi.",
 "Non mangi carne, ma ti piacciono le verdure.": "Nejíš maso, ale zeleninu máš rád{|a}.",
 "Rád + verbo: fare volentieri. Zelenina all'accusativo diventa zeleninu.": "Rád + sloveso: dělat něco s radostí. Zelenina – zeleninu.",
 "Nemám = non ho. E dopo mám rád serve l'accusativo: zeleninu.": "Nemám znamená, že ho nemáš doma. Po mám rád je 4. pád: zeleninu.",
 "Líbit se è per ciò che vedi. Per il cibo si dice mám rád, chutná mi.": "Líbit se říkáme o tom, co vidíme. U jídla: mám rád, chutná mi.",
 "Di' che sono più buone di quelle del ristorante.": "Řekni, že je to lepší než v restauraci.",
 "Dobrý ha un comparativo irregolare: lepší. Il secondo termine si introduce con než.": "Dobrý má nepravidelný 2. stupeň: lepší. Srovnáváme pomocí než.",
 "Dobřejší non esiste: il comparativo è lepší.": "Dobřejší neexistuje: správně je lepší.",
 "Dopo il comparativo si usa než, non jako.": "Po 2. stupni následuje než, ne jako.",
 "Di' che andrai in montagna.": "Řekni, že pojedeš na hory.",
 "I verbi di movimento fanno il futuro con po-: jet diventa pojedu.": "Slovesa pohybu tvoří budoucí čas s po-: pojedu.",
 "Con jet non si usa budu: il futuro è pojedu.": "U slovesa jet se budu nepoužívá: správně je pojedu.",
 "È passato: Tomáš chiede del futuro.": "To je minulý čas, Tomáš se ptá na budoucnost.",
 "Ricambia l'augurio.": "Oplať mu přání.",
 "Nápodobně: la risposta perfetta a ogni augurio.": "Nápodobně: ideální odpověď na každé přání.",
 "È sera: dobré ráno è il saluto del mattino presto.": "Je večer: dobré ráno se říká brzy ráno.",
 "Tomáš è un amico: niente pane, «signore».": "Tomáš je kamarád: pane se k němu nehodí.",
 "Chiami per l'annuncio: chiedi se l'appartamento è ancora libero.": "Voláš kvůli inzerátu: zeptej se, jestli je byt ještě volný.",
 "Kvůli vuole il dativo: inzerát diventa inzerátu.": "Kvůli se pojí se 3. pádem: inzerátu.",
 "Dopo kvůli serve il dativo: inzerátu.": "Po kvůli je 3. pád: inzerátu.",
 "Pro indica lo scopo o il destinatario. Per il motivo si usa kvůli.": "Pro vyjadřuje účel nebo příjemce. Důvod vyjadřuje kvůli.",
 "Quanto è la cauzione (kauce)?": "Jak vysoká je kauce?",
 "Trentamila corone": "Třicet tisíc korun",
 "Due affitti da quindicimila: dva nájmy = trentamila.": "Dva nájmy po patnácti tisících jsou třicet tisíc.",
 "Quindicimila corone": "Patnáct tisíc korun",
 "Quello è un solo affitto. La cauzione sono dva nájmy.": "To je jeden nájem. Kauce jsou dva nájmy.",
 "Duemila corone": "Dva tisíce korun",
 "Dva si riferisce agli affitti, non alle migliaia.": "Dva se vztahuje k nájmům, ne k tisícům.",
 "Chiedi gentilmente se potresti tenere un gatto.": "Zdvořile se zeptej, jestli bys tu mohl{|a} mít kočku.",
 "Condizionale: participio + bych. È la forma più gentile per chiedere.": "Podmiňovací způsob: příčestí + bych. Je to nejzdvořilejší žádost.",
 "Dopo můžu serve l'infinito: mít.": "Po můžu následuje infinitiv: mít.",
 "Bych non può stare al primo posto: va in seconda posizione.": "Bych nemůže stát na začátku věty: patří na druhé místo.",
 "Che cosa decidi?": "Jak se rozhodneš?",
 "Lo prendi subito.": "Bereš ho hned.",
 "hai preso l'appartamento,": "vzal{|a} sis byt,",
 "Ci vuoi pensare ancora.": "Chceš si to ještě promyslet.",
 "ti sei pres{o|a} tempo per l'appartamento,": "byt sis nechal{|a} na rozmyšlenou,",
 "Chiedi che cosa devi portare.": "Zeptej se, co všechno máš přinést.",
 "Porti tutto una volta sola: perfettivo, přinést.": "Přineseš to jednou: dokonavé přinést.",
 "Přinášet è imperfettivo: suona come un'abitudine, ogni volta.": "Přinášet je nedokonavé: zní to, jako by se to opakovalo.",
 "Dopo musím serve l'infinito, non il participio.": "Po musím je infinitiv, ne příčestí.",
 "Entro quando devi farti sentire?": "Do kdy se máš ozvat?",
 "Entro domani": "Do zítřka",
 "do + genitivo: do zítřka, entro domani.": "do + 2. pád: do zítřka.",
 "Fra una settimana": "Za týden",
 "Fra una settimana sarebbe za týden.": "To by bylo za týden. Řekl do zítřka.",
 "Non deve richiamare": "Nemusí se ozývat",
 "Ozvěte se è un imperativo: si faccia sentire.": "Ozvěte se je rozkaz: máš se ozvat.",
 "Rispondi: ti interessa il loro lavoro e vuoi imparare molto.": "Odpověz: zajímá tě jejich práce a chceš se hodně naučit.",
 "Zajímat se o + accusativo: interessarsi a qualcosa.": "Zajímat se o + 4. pád.",
 "La preposizione giusta è o, non na.": "Správná předložka je o, ne na.",
 "Senza se significa «sono io interessante per il vostro lavoro».": "Bez se to znamená, že ty zajímáš práci.",
 "Hai lavorato tre anni in un negozio dove ti occupavi dei clienti.": "Tři roky jsi pracoval{|a} v obchodě, kde ses staral{|a} o zákazníky.",
 "Imperfettivo per un'attività durata nel tempo; jsem e se stanno dopo la prima parola.": "Nedokonavý vid pro dlouhodobou činnost; jsem a se stojí na druhém místě.",
 "Který sostituisce un nome, qui serve kde: un luogo.": "Který zastupuje jméno, tady je potřeba kde: jde o místo.",
 "Per un'attività di tre anni serve l'imperfettivo: pracoval, staral se.": "Pro tříletou činnost je potřeba nedokonavý vid: pracoval, staral se.",
 "Potresti iniziare il primo marzo.": "Mohl{|a} bys nastoupit prvního března.",
 "Le date vogliono il genitivo: prvního března.": "Datum je ve 2. pádě: prvního března.",
 "Nelle date si usa il genitivo: prvního března.": "V datu je 2. pád: prvního března.",
 "Dopo kdybych non si usa il futuro, ma il participio: kdybych mohl.": "Po kdybych není budoucí čas, ale příčestí: kdybych mohl.",
 "Che cosa fai?": "Co uděláš?",
 "Vai a restituire le scarpe rotte.": "Máš rozbité boty.",
 "hai fatto il reclamo per le scarpe": "reklamoval{|a} jsi boty",
 "Vai dalla dottoressa: ti fa male la gola.": "Bolí tě v krku.",
 "sei andat{o|a} dalla dottoressa": "byl{|a} jsi u doktorky",
 "Le scarpe comprate la settimana scorsa si sono rotte: vuoi fare reclamo.": "Boty z minulého týdne se rozbily: chceš je reklamovat.",
 "Boty è plurale: il verbo prende -y (rozbily) e il pronome è je.": "Boty jsou množné číslo: rozbily, je.",
 "L'acquisto è concluso: koupil. E boty è plurale, non singolare.": "Nákup je uzavřený: koupil. A boty jsou množné číslo.",
 "Rozbít se è riflessivo qui, e reklamovat non vuole se.": "Tady je potřeba rozbít se a reklamovat je bez se.",
 "Lo scontrino l'hai perso, ma hai l'estratto conto.": "Účtenku jsi ztratil{|a}, ale máš výpis z účtu.",
 "Účtenka è femminile: il pronome è ji.": "Účtenka je ženský rod: zájmeno je ji.",
 "Ho è maschile. Účtenka è femminile: ji.": "Ho je mužský rod. Účtenka je ženský rod: ji.",
 "Jsem deve stare in seconda posizione: bohužel jsem ji ztratil.": "Jsem patří na druhé místo: bohužel jsem ji ztratil.",
 "Da tre giorni ti fa male la gola e hai la febbre.": "Už tři dny tě bolí v krku a máš horečku.",
 "Bolí mě v krku è l'espressione fissa. Už tři dny usa il presente: l'azione continua.": "Bolí mě v krku je ustálené spojení. Už tři dny + přítomný čas: stav trvá.",
 "Před vuole lo strumentale (před třemi dny) e vuol dire «tre giorni fa».": "Před se pojí se 7. pádem a znamená jednorázový okamžik v minulosti.",
 "Il soggetto non sei tu: è la parte del corpo che fa male.": "Podmětem nejsi ty: bolí tě krk.",
 "Che cosa devi fare se venerdì non stai meglio?": "Co máš udělat, když ti do pátku nebude líp?",
 "Tornare dalla dottoressa": "Přijít znovu k doktorce",
 "Kdyby = se (ipotesi); přijďte znovu = torni.": "Kdyby uvádí podmínku; přijďte znovu je rozkaz.",
 "Cambiare ricetta da sol{o|a}": "Změnit si recept {sám|sama}",
 "Non lo ha detto: ha detto přijďte znovu.": "To neřekla: řekla přijďte znovu.",
 "Aspettare ancora una settimana": "Počkat ještě týden",
 "Il termine è do pátku, venerdì.": "Termín je do pátku.",
 "Di' che secondo te è andata bene, anche se eri nervos{o|a}.": "Řekni, že to podle tebe dopadlo dobře, i když jsi byl{|a} nervózní.",
 "I když = anche se. Dopo la congiunzione, jsem viene subito.": "I když je spojka přípustky. Hned po ní stojí jsem.",
 "Jsem sta subito dopo la congiunzione: i když jsem byl.": "Jsem stojí hned po spojce: i když jsem byl.",
 "Protože dà il motivo: come se fosse andata bene grazie al nervosismo.": "Protože uvádí důvod: pohovor by dopadl dobře kvůli nervozitě.",
 "Rispondi: se avessi più tempo, studieresti di più il ceco.": "Odpověz: kdybys měl{|a} víc času, učil{|a} by ses víc česky.",
 "Kdybych + participio, poi condizionale: ipotesi irreale.": "Kdybych + příčestí a potom podmiňovací způsob: neskutečná podmínka.",
 "Když budu è una condizione reale: non si combina con il condizionale.": "Když budu je reálná podmínka: nejde spojit s podmiňovacím způsobem.",
 "Dopo kdybych non si usa il presente, ma il participio: měl.": "Po kdybych není přítomný čas, ale příčestí: měl.",
 "Sei qui per chiedere la proroga del permesso di soggiorno.": "{Přišel|Přišla} jsi kvůli prodloužení povolení k pobytu.",
 "Collocazioni fisse: podat žádost, žádost o + accusativo, povolení k + dativo.": "Ustálená spojení: podat žádost, žádost o + 4. pád, povolení k + 3. pád.",
 "Le preposizioni sono sbagliate: žádost o, povolení k.": "Předložky jsou špatně: žádost o, povolení k.",
 "Žádanka è un modulo interno e dát è troppo generico: in ufficio si dice podat žádost.": "Žádanka je jiný druh formuláře a dát je příliš obecné: na úřadě se říká podat žádost.",
 "Qual è il problema?": "V čem je problém?",
 "Manca un documento recente sull'alloggio": "Chybí aktuální doklad o ubytování",
 "Chybí vám = le manca; nesmí být starší = non può essere più vecchio.": "Chybí vám: nemáš ho; nesmí být starší: musí být aktuální.",
 "Deve tornare fra novanta giorni": "Má přijít za devadesát dnů",
 "I novanta giorni sono l'età massima del documento.": "Devadesát dnů je maximální stáří dokladu.",
 "Il permesso è già scaduto": "Povolení už vypršelo",
 "Non ha parlato di scadenza del permesso: manca un doklad.": "O vypršení povolení nemluvil: chybí doklad.",
 "Chiedi con tatto se puoi consegnarlo in un secondo momento.": "Taktně se zeptej, jestli ho můžeš doložit později.",
 "Bylo by možné: forma impersonale e cortese. Doložit è il verbo degli uffici.": "Bylo by možné: neosobní zdvořilá forma. Doložit je úřední sloveso.",
 "Dopo můžu serve l'infinito: doložit.": "Po můžu je infinitiv: doložit.",
 "Corretto, ma troppo colloquiale per un ufficio.": "Je to správně, ale na úřad příliš hovorové.",
 "Da quando si contano i quindici giorni?": "Od kdy se počítá patnáct dnů?",
 "Da quando ricevi l'avviso": "Ode dne, kdy dostaneš výzvu",
 "Doručení = recapito; výzva = invito ufficiale.": "Doručení výzvy: den, kdy ji dostaneš.",
 "Da oggi": "Ode dneška",
 "Ha detto ode dne doručení, non ode dneška.": "Řekl ode dne doručení, ne ode dneška.",
 "Dalla scadenza del permesso": "Od konce platnosti povolení",
 "Non ha parlato di scadenza: il riferimento è doručení.": "O konci platnosti nemluvil: rozhoduje doručení.",
 "Dove vai?": "Kam jdeš?",
 "In banca: ti hanno addebitato due volte la stessa somma.": "Dvakrát ti strhli stejnou částku.",
 "in banca hai contestato un addebito": "v bance jsi reklamoval{|a} platbu",
 "In ufficio: il progetto è in ritardo.": "Projekt má zpoždění.",
 "in riunione hai difeso la tua proposta": "na poradě jsi hájil{|a} svůj návrh",
 "Spiega il problema e chiedi la restituzione.": "Vysvětli problém a požádej o vrácení peněz.",
 "Passivo: byla stržena concorda con částka, femminile. Tipico del linguaggio formale.": "Trpný rod: byla stržena se shoduje s částka. Typické pro formální styl.",
 "Il participio deve concordare con částka: byla stržena.": "Příčestí se musí shodovat s částka: byla stržena.",
 "Non si addebita il conto, ma una somma dal conto: z účtu.": "Nestrhává se účet, ale částka z účtu.",
 "Va bene, ma vuoi che te lo confermino per iscritto.": "Souhlasíš, ale chceš písemné potvrzení.",
 "Abyste è una forma unica: aby + ste.": "Abyste je jediný správný tvar.",
 "Errore classico, anche dei cechi: si scrive abyste, mai aby jste.": "Klasická chyba, i u Čechů: správně je abyste, nikdy aby jste.",
 "Dopo chtít con un'altra persona si usa aby, non že.": "Po chtít s jiným podmětem se používá aby, ne že.",
 "Proponi di spostare la scadenza, perché il team riesca a testare tutto.": "Navrhni posunout termín, aby tým stihl všechno otestovat.",
 "Aby + participio esprime lo scopo; soggetto diverso: aby tým stihl.": "Aby + příčestí vyjadřuje účel: aby tým stihl.",
 "Abych è per io. Il soggetto è tým: aby.": "Abych platí pro já. Podmětem je tým: aby.",
 "Dopo aby si usa il participio, non il futuro: stihl.": "Po aby je příčestí, ne budoucí čas: stihl.",
 "Non sei d'accordo: rispondi con cortesia ma resta sulla tua idea.": "Nesouhlasíš: odpověz zdvořile, ale stůj si za svým.",
 "Přesto introduce la contrapposizione: riconosci l'obiezione e confermi la tua idea.": "Přesto uvádí protiklad: uznáš námitku a stojíš si za svým.",
 "Protože dà una causa: la frase perde senso. Serve un contrasto: přesto.": "Protože uvádí příčinu: věta ztrácí smysl. Je potřeba protiklad: přesto.",
 "Troppo aggressivo per una riunione: blbost è volgare.": "Na poradu příliš útočné: blbost je hrubé.",
 "Scrivi una e-mail al proprietario, il signor Novák: la caldaia è guasta. Scegli l'inizio.": "Píšeš e-mail majiteli, panu Novákovi: nefunguje kotel. Vyber začátek.",
 "Nell'intestazione si usa il vocativo: pane Nováku. Vás maiuscolo è cortesia.": "V oslovení je 5. pád: pane Nováku. Velké Vás vyjadřuje úctu.",
 "Nell'intestazione serve il vocativo: Vážený pane Nováku.": "V oslovení je potřeba 5. pád: Vážený pane Nováku.",
 "Ahoj e v háji sono da amici, non per un'e-mail formale.": "Ahoj a v háji patří mezi přátele, ne do formálního e-mailu.",
 "Concludi l'e-mail in modo formale.": "Ukonči e-mail formálně.",
 "Děkuji (non děkuju) nel ceco scritto. S pozdravem è la chiusura standard.": "V psaném stylu děkuji, ne děkuju. S pozdravem je běžný závěr.",
 "Čau è da amici, e nello scritto formale si usa děkuji.": "Čau je mezi přáteli a v psaném stylu se píše děkuji.",
 "Děkovat za + accusativo: za vyřízení.": "Děkovat za + 4. pád: za vyřízení.",
 "Sei d'accordo solo in parte: dipende dal trasporto pubblico.": "Souhlasíš jen částečně: záleží na městské dopravě.",
 "Záležet na + locativo: záleží na tom, jak… Do jisté míry attenua l'accordo.": "Záležet na + 6. pád: záleží na tom, jak… Do jisté míry zmírňuje souhlas.",
 "Záležet vuole il locativo: na tom, non na to.": "Záležet se pojí s 6. pádem: na tom, ne na to.",
 "Si dice do jisté míry e souhlasit s + strumentale: s tebou.": "Říká se do jisté míry a souhlasit s + 7. pád: s tebou.",
 "Petr ha comprato la macchina?": "Koupil si Petr auto?",
 "Sì, e se n'è pentito": "Ano, a lituje toho",
 "Kdybych býval věděl: condizionale passato, parla di un fatto già accaduto.": "Kdybych býval věděl: minulý kondicionál, mluví o tom, co už se stalo.",
 "No, non l'ha ancora comprata": "Ne, ještě si ho nekoupil",
 "Býval věděl indica il passato: ormai l'ha comprata.": "Býval věděl ukazuje na minulost: auto už má.",
 "Sì, e ne è contento": "Ano, a je spokojený",
 "Nikdy bych si nekoupil: è un rimpianto.": "Nikdy bych si nekoupil: je to lítost.",
 "Consiglialo: al suo posto, la venderesti.": "Poraď mu: na jeho místě bys ho prodal{|a}.",
 "Na tvém místě + condizionale: l'espressione del consiglio.": "Na tvém místě + podmiňovací způsob: obvyklá rada.",
 "L'espressione fissa usa na: na tvém místě.": "Ustálené spojení má na: na tvém místě.",
 "Serve il condizionale: non sei davvero al suo posto.": "Je potřeba podmiňovací způsob: na jeho místě ve skutečnosti nejsi.",
 "Rispondi con un registro curato: ti ha colpito quanto qui si tenga alla privacy.": "Odpověz kultivovaně: překvapilo tě, jak si tu lidé cení soukromí.",
 "Cenit si + genitivo: soukromí (uguale nella forma, ma è genitivo).": "Cenit si + 2. pád: soukromí.",
 "Cenit si non vuole lo strumentale, ma il genitivo: soukromí.": "Cenit si se nepojí se 7. pádem, ale s 2. pádem: soukromí.",
 "Si deve stare in seconda posizione nella frase: jak moc si tu lidé.": "Si patří na druhé místo ve větě: jak moc si tu lidé.",
 "Che cosa significa «španělská vesnice»?": "Co znamená španělská vesnice?",
 "Una cosa incomprensibile": "Něco nesrozumitelného",
 "Španělská vesnice corrisponde all'italiano «è arabo per me».": "Španělská vesnice je něco, čemu vůbec nerozumíš.",
 "Un bel posto per le vacanze": "Hezké místo na dovolenou",
 "Non si parla di vacanze: è un modo di dire.": "O dovolené nejde: je to rčení.",
 "Una lingua simile allo spagnolo": "Jazyk podobný španělštině",
 "La Spagna non c'entra: indica qualcosa di oscuro.": "Se Španělskem to nesouvisí: znamená to něco nepochopitelného.",
 "Critica con tatto, senza offendere nessuno in diretta.": "Kritizuj taktně, v přímém přenosu nikoho neurazit.",
 "Řekl bych attenua, leccos è vago e dalo by se è impersonale: critica educata.": "Řekl bych zmírňuje, leccos je neurčité a dalo by se neosobní: zdvořilá kritika.",
 "Na houby è colloquiale, stonato in un'intervista alla radio.": "Na houby je hovorové a do rozhlasového rozhovoru se nehodí.",
 "Zlepšitelná è un calco innaturale: nessuno parla così.": "Zlepšitelná je nepřirozený kalk: takhle nikdo nemluví.",
 "All'assemblea di condominio: vogliono aumentare il fondo riparazioni.": "Chtějí zvýšit fond oprav.",
 "all'assemblea di condominio hai tenuto testa ai vicini": "na schůzi SVJ ses postavil{|a} sousedům",
 "Al convegno: presenti una ricerca.": "Představuješ svůj výzkum.",
 "al convegno hai difeso la tua ricerca": "na konferenci jsi obhájil{|a} svůj výzkum",
 "Obietta formalmente: l'aumento peserebbe troppo su molti proprietari.": "Formálně namítni, že by zvýšení mnoho vlastníků příliš zatížilo.",
 "Řada + genitivo plurale all'accusativo: řadu vlastníků. Neúměrně è il termine giusto per il registro.": "Řadu vlastníků: 4. pád se 2. pádem. Neúměrně odpovídá stylu.",
 "Řada è l'oggetto del verbo: accusativo, řadu.": "Řada je předmět: 4. pád, řadu.",
 "Inizio formale e fine da pub: il registro stride.": "Formální začátek a hospodský konec: styl nesedí.",
 "Che cosa vuol dire la vicina?": "Co tím sousedka myslí?",
 "Per te è facile parlare": "Tobě se to lehce říká",
 "To se vám to mluví: costruzione ironica, «facile per lei».": "To se vám to mluví: ironická konstrukce.",
 "Parli molto bene": "Mluvíš velmi dobře",
 "Non è un complimento: il tono è ironico.": "Není to pochvala: tón je ironický.",
 "Stai parlando troppo piano": "Mluvíš moc potichu",
 "Non parla del volume: se vám to mluví è ironia.": "Nejde o hlasitost: se vám to mluví je ironie.",
 "Riporta la discussione sul punto, senza alzare i toni.": "Vrať debatu k věci a nezvyšuj hlas.",
 "Držet se věci = restare in tema. La prima persona plurale coinvolge tutti.": "Držet se věci: zůstat u tématu. 1. osoba množného čísla zapojí všechny.",
 "Od věci significa «a sproposito»: l'esatto contrario.": "Od věci znamená nesmyslně: pravý opak.",
 "Alza i toni invece di calmarli.": "Situaci to vyhrotí, místo aby ji uklidnilo.",
 "Ammetti il limite, ma difendi il risultato.": "Přiznej omezení, ale obhaj výsledek.",
 "Připouštím… nicméně: concedi e poi ti opponi. È la struttura classica della replica.": "Připouštím… nicméně: připustíš a pak namítneš. Klasická stavba repliky.",
 "Jelikož dà una causa: qui serve un contrasto, nicméně.": "Jelikož uvádí příčinu: tady je potřeba protiklad, nicméně.",
 "Tudíž significa «quindi»: il legame logico è sbagliato.": "Tudíž znamená proto: logická vazba je špatná.",
 "Che cosa vuol dire il moderatore?": "Co tím moderátor myslí?",
 "Un tentativo alla cieca": "Pokus naslepo",
 "Výstřel do tmy: agire senza sapere se funzionerà.": "Výstřel do tmy: zkusit něco bez jistoty.",
 "Un grande successo": "Velký úspěch",
 "È il contrario di una cosa sicura, non un successo.": "Je to opak jistoty, ne úspěch.",
 "Un esperimento fatto di notte": "Pokus dělaný v noci",
 "È in senso figurato: la notte non c'entra.": "Je to obrazné: s nocí to nesouvisí.",
 "Com'è Hana stasera?": "Jak se Hana dnes cítí?",
 "Distrutta dalla stanchezza": "Úplně vyčerpaná",
 "Vyřízený in senso colloquiale: stremato.": "Vyřízený hovorově znamená vyčerpaný.",
 "Ha sbrigato tutto": "Má všechno vyřízené",
 "Falsa pista: vyřídit è sbrigare, ma detto di una persona vuol dire stremata.": "Pozor: vyřídit něco znamená zařídit, ale o člověku vyřízený znamená vyčerpaný.",
 "È arrabbiata": "Je naštvaná",
 "Arrabbiata si dice naštvaná.": "To by bylo naštvaná.",
 "Rispondi in modo amichevole: proponi almeno un caffè.": "Odpověz po kamarádsku: navrhni aspoň kafe.",
 "Dáme kafe: parlato naturale, con kafe al posto di káva.": "Dáme kafe: přirozená mluva, kafe místo káva.",
 "Corretto, ma è un'amica: suona come una lettera d'ufficio.": "Správně, ale je to kamarádka: zní to jako úřední dopis.",
 "Káva dovrebbe essere all'accusativo, e dejme suona strano: dáme kafe.": "Káva by musela být ve 4. pádě a dejme zní divně: dáme kafe.",
 "Hana ti chiede di riscriverlo in ceco standard per una mail: «s těma novejma lidma».": "Hana chce větu přepsat spisovně do e-mailu: s těma novejma lidma.",
 "Nello scritto lo strumentale plurale è -ými, -ími: těmi novými lidmi.": "V psaném stylu je 7. pád množného čísla: těmi novými lidmi.",
 "Forma ibrida: novýma è ancora parlato. Serve novými.": "Smíšený tvar: novýma je stále obecná čeština. Správně novými.",
 "Těma e lidma sono parlati: servono těmi e lidmi.": "Těma a lidma jsou hovorové: správně těmi a lidmi.",
 "Chiudi con il proverbio giusto: non dire gatto finché non è nel sacco.": "Zakonči správným příslovím.",
 "Il proverbio ha questa forma fissa, con il perfettivo: nepřeskočíš.": "Přísloví má tuto pevnou podobu s dokonavým nepřeskočíš.",
 "Il proverbio guarda al futuro: nepřeskočíš, non il passato.": "Přísloví míří do budoucna: nepřeskočíš, ne minulý čas.",
 "Il proverbio dice hop, e serve il perfettivo: nepřeskočíš.": "V přísloví je hop a dokonavé nepřeskočíš.",
 "Abiti a Praga da poco e oggi hai mille commissioni: mercato, posta o parrucchiere, dentista, e la sera con Tomáš. Userai il passato, il futuro e i confronti.": "V Praze bydlíš krátce a dnes máš spoustu věcí na vyřízení: trh, poštu nebo kadeřnictví, zubaře a večer Tomáše. Budeš používat minulý a budoucí čas a srovnávání.",
 "Una giornata di commissioni:": "Den plný vyřizování:",
 "Cerchi casa, hai un colloquio di lavoro e la sera vedi Eva. Serviranno il condizionale, le frasi con který e kdyby, e l'aspetto giusto del verbo.": "Hledáš byt, máš pracovní pohovor a večer se vidíš s Evou. Bude potřeba podmiňovací způsob, věty s který a kdyby a správný vid.",
 "Una giornata importante:": "Důležitý den:",
 "Ufficio stranieri, banca o riunione, una e-mail formale e una discussione al pub. Conta il registro: passivo, frasi con aby, ceco scritto e cortesia nel disaccordo.": "Úřad pro cizince, banka nebo porada, formální e-mail a debata v hospodě. Záleží na stylu: trpný rod, věty s aby, psaná čeština a zdvořilý nesouhlas.",
 "Una giornata di carte e discussioni:": "Den plný úředních věcí a debat:",
 "Vivi qui da dieci anni: intervista alla radio, assemblea di condominio o convegno, poi Hana. Modi di dire, sfumature, e il passaggio fra ceco formale e ceco parlato.": "Žiješ tu deset let: rozhovor v rozhlase, schůze SVJ nebo konference, potom Hana. Přísloví, jemné významové rozdíly a přechod mezi spisovnou a obecnou češtinou.",
 "Una giornata da quasi-ceco:": "Den skoro jako rodilý mluvčí:",
 "Livello": "Úroveň"
});

Object.assign(TR.uk, {
 "Buongiorno! Che cosa le do?": "Доброго ранку! Що вам дати?",
 "Ti servono due chili di patate.": "Тобі потрібно два кілограми картоплі.",
 "Due chili di patate, per favore.": "Два кілограми картоплі, будь ласка.",
 "Dopo una quantità serve il genitivo: brambory diventa brambor.": "Після кількості потрібен родовий відмінок: brambory стає brambor.",
 "Dopo una quantità serve il genitivo plurale: brambor.": "Після кількості потрібен родовий відмінок множини: brambor.",
 "Kilo è neutro: si dice dvě kila, non dva.": "Kilo середнього роду: кажуть dvě kila, а не dva.",
 "Prenda anche i pomodori. Oggi costano meno di ieri.": "Візьміть і помідори. Сьогодні вони дешевші, ніж учора.",
 "Com'è il prezzo dei pomodori (rajčata)?": "Яка ціна помідорів (rajčata)?",
 "Oggi costano meno di ieri": "Сьогодні дешевші, ніж учора",
 "levný = economico, levnější = più economico; než = di.": "levný = дешевий, levnější = дешевший; než = ніж.",
 "Oggi costano più di ieri": "Сьогодні дорожчі, ніж учора",
 "Più caro sarebbe dražší. Ha detto levnější.": "Дорожчі було б dražší. Він сказав levnější.",
 "Oggi costano come ieri": "Сьогодні коштують так само, як учора",
 "Come ieri sarebbe stejně jako včera. Ha detto levnější než.": "Так само було б stejně jako včera. Він сказав levnější než.",
 "Sono centoventi corone.": "З вас сто двадцять крон.",
 "Hai solo una banconota da mille: chiedi se puoi pagare con quella.": "У тебе є лише купюра в тисячу: запитай, чи можна нею заплатити.",
 "Scusi, non ho spiccioli. Posso pagare con una banconota da mille?": "Вибачте, у мене немає дрібних. Можна заплатити тисячею?",
 "Lo strumentale indica il mezzo: tisícovka diventa tisícovkou.": "Орудний відмінок вказує на засіб: tisícovka стає tisícovkou.",
 "Con l'accusativo sembra che tu voglia pagare mille corone, non con la banconota.": "Зі знахідним відмінком здається, що ти хочеш заплатити тисячу, а не купюрою.",
 "Il nominativo non va bene: serve lo strumentale, tisícovkou.": "Називний тут не підходить: потрібен орудний, tisícovkou.",
 "Hai due ore di tempo. Che cosa fai?": "У тебе є дві години. Що зробиш?",
 "Che cosa fai adesso?": "Що зробиш тепер?",
 "Vado alla posta: devo spedire un pacco.": "Піду на пошту: треба надіслати посилку.",
 "hai spedito un pacco a Brno,": "{надіслав|надіслала} посилку до Брна,",
 "Vado dalla parrucchiera: ho i capelli troppo lunghi.": "Піду до перукарки: волосся задовге.",
 "ti sei tagliat{o|a} i capelli,": "{підстригся|підстриглася},",
 "Buongiorno, che cosa posso fare per lei?": "Добрий день, чим можу допомогти?",
 "Vuoi spedire un pacco a Brno.": "Хочеш надіслати посилку до Брна.",
 "Vorrei spedire un pacco a Brno.": "Я {хотів|хотіла} б надіслати посилку до Брна.",
 "Chtěl bych è il modo gentile. Poslat è perfettivo: lo fai una volta sola. Do + genitivo: do Brna.": "Chtěl bych це ввічлива форма. Poslat доконаного виду: робиш це один раз. Do + родовий: do Brna.",
 "Posílat è imperfettivo (azione ripetuta), e dopo do serve il genitivo: Brna.": "Posílat недоконаного виду (повторювана дія), а після do потрібен родовий: Brna.",
 "Per le città si usa do, non na: do Brna.": "З містами вживається do, а не na: do Brna.",
 "Il pacco sarà lì domani, al più tardi venerdì.": "Посилка буде там завтра, найпізніше в п’ятницю.",
 "Quando arriva il pacco?": "Коли прийде посилка?",
 "Domani, al più tardi venerdì": "Завтра, найпізніше в п’ятницю",
 "nejpozději = al più tardi: è il superlativo di pozdě.": "nejpozději = найпізніше: це найвищий ступінь від pozdě.",
 "Solo venerdì": "Лише в п’ятницю",
 "Ha detto prima zítra, domani.": "Вона спочатку сказала zítra, завтра.",
 "Ieri": "Учора",
 "Ieri si dice včera. Ha detto zítra, domani.": "Учора це včera. Вона сказала zítra, завтра.",
 "Buongiorno, allora come tagliamo oggi?": "Добрий день, то як сьогодні підстрижемо?",
 "Chiedi di accorciarli solo un po'.": "Попроси вкоротити лише трохи.",
 "Solo accorciare un po', per favore.": "Лише трохи вкоротити, будь ласка.",
 "Zkrátit viene da krátký, corto: rendere più corto.": "Zkrátit походить від krátký, короткий: зробити коротшим.",
 "Hai detto «un po' lunghi»: non è una richiesta.": "Ти {сказав|сказала} «трохи довгі»: це не прохання.",
 "Málo vuol dire «poco, troppo poco»: per «un po'» si dice trochu. E serve il perfettivo zkrátit.": "Málo означає «замало»: для «трохи» кажуть trochu. І потрібен доконаний вид zkrátit.",
 "E anche lavarli?": "А ще помити?",
 "Prima di pagare, chiedi quanto costerà.": "Перед оплатою запитай, скільки це коштуватиме.",
 "Sì, grazie. Quanto costerà?": "Так, будь ласка. Скільки це коштуватиме?",
 "Bude stát: futuro di stát con budu + infinito.": "Bude stát: майбутній час із budu + інфінітив.",
 "Stálo è al passato: «quanto è costato».": "Stálo в минулому часі: «скільки коштувало».",
 "Hai chiesto alla parrucchiera quanto costa lei.": "Ти {запитав|запитала}, скільки коштує сама перукарка.",
 "Studio dentistico, buongiorno.": "Стоматологія, добрий день.",
 "Ti fa male un dente: prendi un appuntamento per una visita.": "У тебе болить зуб: запишися на огляд.",
 "Buongiorno, vorrei prendere un appuntamento per una visita.": "Добрий день, я {хотів|хотіла} б записатися на огляд.",
 "Objednat se na + accusativo: prendere un appuntamento.": "Objednat se na + знахідний: записатися на прийом.",
 "Sembra che tu voglia ordinare un dente, come al ristorante.": "Здається, ніби ти хочеш замовити зуб, як у ресторані.",
 "Dopo objednat se si usa na + accusativo: na prohlídku.": "Після objednat se потрібно na + знахідний: na prohlídku.",
 "Può giovedì alle tre?": "Можете в четвер о третій?",
 "Giovedì lavori: spiegalo e proponi venerdì.": "У четвер ти працюєш: поясни це й запропонуй п’ятницю.",
 "Giovedì non posso perché lavoro. Posso solo venerdì.": "У четвер не можу, бо працюю. Можу лише в п’ятницю.",
 "Až = non prima di: až v pátek, solo venerdì. E ve čtvrtek prende la e, perché v davanti a čt è difficile da dire.": "Až = не раніше: až v pátek, лише в п’ятницю. А ve čtvrtek має e для легшої вимови.",
 "Il lavoro di giovedì è nel futuro: non puoi usare il passato.": "Робота в четвер ще попереду: минулий час не підходить.",
 "Hai invertito i giorni: è giovedì che lavori.": "Ти {переплутав|переплутала} дні: працюєш у четвер.",
 "Ciao! Andiamo al cinema stasera, o vieni da noi a cena?": "Привіт! Підемо ввечері в кіно чи прийдеш до нас на вечерю?",
 "Che cosa preferisci?": "Що обереш?",
 "Andiamo al cinema.": "Підемо в кіно.",
 "poi sei andat{o|a} al cinema con Tomáš.": "а потім {пішов|пішла} в кіно з Томашем.",
 "Vengo da voi a cena.": "Прийду до вас на вечерю.",
 "poi hai cenato da Tomáš.": "а потім {вечеряв|вечеряла} в Томаша.",
 "Buonasera, per che ora?": "Добрий вечір, на котру годину?",
 "Compra due biglietti per le otto.": "Купи два квитки на восьму.",
 "Due biglietti per le otto, per favore.": "Два квитки на восьму, будь ласка.",
 "Lístek è maschile: dva lístky. Per l'orario di uno spettacolo si usa na + accusativo.": "Lístek чоловічого роду: dva lístky. Час сеансу: na + знахідний.",
 "Dvě è per femminili e neutri. Lístek è maschile: dva.": "Dvě для жіночого й середнього роду. Lístek чоловічого: dva.",
 "Non è una forma possibile: si dice na osmou.": "Такої форми немає: кажуть na osmou.",
 "Allora, ti è piaciuto il film?": "Ну що, як тобі фільм?",
 "Rispondi che ti è piaciuto molto.": "Скажи, що тобі дуже сподобався.",
 "Mi è piaciuto molto.": "Мені дуже сподобався.",
 "Come in italiano: il film piace a me. Mi è il dativo.": "Як в українській: фільм подобається мені. Mi це давальний.",
 "Hai detto che sei tu a essere piaciut{o|a}.": "Ти {сказав|сказала}, що це ти комусь {сподобався|сподобалася}.",
 "Mě è accusativo. Con líbit se serve se mi.": "Mě це знахідний. З líbit se потрібно se mi.",
 "Mangi carne? Ho fatto le cotolette.": "Ти їси м’ясо? Я зробив відбивні.",
 "Non mangi carne, ma ti piacciono le verdure.": "Ти не їси м’яса, але любиш овочі.",
 "Non mangio carne, ma mangio volentieri le verdure.": "Я не їм м’яса, але люблю їсти овочі.",
 "Rád + verbo: fare volentieri. Zelenina all'accusativo diventa zeleninu.": "Rád + дієслово: робити із задоволенням. Zelenina у знахідному стає zeleninu.",
 "Nemám = non ho. E dopo mám rád serve l'accusativo: zeleninu.": "Nemám = не маю. А після mám rád потрібен знахідний: zeleninu.",
 "Líbit se è per ciò che vedi. Per il cibo si dice mám rád, chutná mi.": "Líbit se вживають про те, що бачиш. Про їжу кажуть mám rád, chutná mi.",
 "Ecco le verdure al forno. Ti piacciono?": "Ось овочі з духовки. Смачно?",
 "Di' che sono più buone di quelle del ristorante.": "Скажи, що смачніше, ніж у ресторані.",
 "È meglio che al ristorante!": "Це смачніше, ніж у ресторані!",
 "Dobrý ha un comparativo irregolare: lepší. Il secondo termine si introduce con než.": "Dobrý має неправильний вищий ступінь: lepší. Порівнюють за допомогою než.",
 "Dobřejší non esiste: il comparativo è lepší.": "Dobřejší не існує: вищий ступінь це lepší.",
 "Dopo il comparativo si usa než, non jako.": "Після вищого ступеня вживають než, а не jako.",
 "Che cosa farai nel fine settimana?": "Що робитимеш на вихідних?",
 "Di' che andrai in montagna.": "Скажи, що поїдеш у гори.",
 "Andrò in montagna.": "Поїду в гори.",
 "I verbi di movimento fanno il futuro con po-: jet diventa pojedu.": "Дієслова руху утворюють майбутній час із po-: pojedu.",
 "Con jet non si usa budu: il futuro è pojedu.": "З jet не вживають budu: майбутній час це pojedu.",
 "È passato: Tomáš chiede del futuro.": "Це минулий час, а Томаш питає про майбутнє.",
 "Allora buonanotte e buon fine settimana!": "Тоді на добраніч і гарних вихідних!",
 "Ricambia l'augurio.": "Побажай у відповідь.",
 "Grazie, altrettanto!": "Дякую, навзаєм!",
 "Nápodobně: la risposta perfetta a ogni augurio.": "Nápodobně: ідеальна відповідь на будь-яке побажання.",
 "È sera: dobré ráno è il saluto del mattino presto.": "Зараз вечір: dobré ráno кажуть зранку.",
 "Tomáš è un amico: niente pane, «signore».": "Томаш друг: pane, «пане», тут не підходить.",
 "Novák, pronto.": "Новак, слухаю.",
 "Chiami per l'annuncio: chiedi se l'appartamento è ancora libero.": "Ти телефонуєш за оголошенням: запитай, чи квартира ще вільна.",
 "Buongiorno, chiamo per l'annuncio. L'appartamento è ancora libero?": "Добрий день, телефоную за оголошенням. Ця квартира ще вільна?",
 "Kvůli vuole il dativo: inzerát diventa inzerátu.": "Kvůli вимагає давального: inzerát стає inzerátu.",
 "Dopo kvůli serve il dativo: inzerátu.": "Після kvůli потрібен давальний: inzerátu.",
 "Pro indica lo scopo o il destinatario. Per il motivo si usa kvůli.": "Pro означає мету чи адресата. Для причини вживають kvůli.",
 "Sì, lo è. L'affitto è quindicimila più le utenze, e la cauzione sono due affitti.": "Так, вільна. Оренда п’ятнадцять тисяч плюс комунальні, а застава дві оренди.",
 "Quanto è la cauzione (kauce)?": "Яка сума застави (kauce)?",
 "Trentamila corone": "Тридцять тисяч крон",
 "Due affitti da quindicimila: dva nájmy = trentamila.": "Дві оренди по п’ятнадцять тисяч: тридцять тисяч.",
 "Quindicimila corone": "П’ятнадцять тисяч крон",
 "Quello è un solo affitto. La cauzione sono dva nájmy.": "Це одна оренда. Застава це dva nájmy.",
 "Duemila corone": "Дві тисячі крон",
 "Dva si riferisce agli affitti, non alle migliaia.": "Dva стосується оренди, а не тисяч.",
 "Ecco il soggiorno e la cucina. Ha qualche domanda?": "Отже, тут вітальня й кухня. Маєте запитання?",
 "Chiedi gentilmente se potresti tenere un gatto.": "Чемно запитай, чи можна тут тримати кішку.",
 "Potrei tenere qui un gatto?": "Чи {міг|могла} б я тримати тут кішку?",
 "Condizionale: participio + bych. È la forma più gentile per chiedere.": "Умовний спосіб: дієприкметник + bych. Це найввічливіша форма прохання.",
 "Dopo můžu serve l'infinito: mít.": "Після můžu потрібен інфінітив: mít.",
 "Bych non può stare al primo posto: va in seconda posizione.": "Bych не може стояти на початку: воно на другому місці.",
 "Il gatto va bene. Allora, lo prende?": "Кішка не проблема. То що, берете?",
 "Che cosa decidi?": "Що вирішиш?",
 "Lo prendi subito.": "Береш одразу.",
 "hai preso l'appartamento,": "{узяв|узяла} квартиру,",
 "Ci vuoi pensare ancora.": "Хочеш ще подумати.",
 "ti sei pres{o|a} tempo per l'appartamento,": "{узяв|узяла} час подумати про квартиру,",
 "Ottimo. Firmiamo il contratto giovedì.": "Чудово. Договір підпишемо в четвер.",
 "Chiedi che cosa devi portare.": "Запитай, що треба принести.",
 "Che cosa devo portare?": "Що мені принести?",
 "Porti tutto una volta sola: perfettivo, přinést.": "Принесеш один раз: доконаний вид, přinést.",
 "Přinášet è imperfettivo: suona come un'abitudine, ogni volta.": "Přinášet недоконаного виду: звучить як звичка, щоразу.",
 "Dopo musím serve l'infinito, non il participio.": "Після musím потрібен інфінітив, а не дієприкметник.",
 "Va bene, ma si faccia sentire entro domani. Gli interessati sono parecchi.": "Гаразд, але озвіться до завтра. Охочих більше.",
 "Entro quando devi farti sentire?": "До коли треба озватися?",
 "Entro domani": "До завтра",
 "do + genitivo: do zítřka, entro domani.": "do + родовий: do zítřka, до завтра.",
 "Fra una settimana": "За тиждень",
 "Fra una settimana sarebbe za týden.": "Це було б za týden. Він сказав do zítřka.",
 "Non deve richiamare": "Не треба передзвонювати",
 "Ozvěte se è un imperativo: si faccia sentire.": "Ozvěte se це наказ: озвіться.",
 "Perché vuole lavorare proprio da noi?": "Чому ви хочете працювати саме в нас?",
 "Rispondi: ti interessa il loro lavoro e vuoi imparare molto.": "Відповідай: тебе цікавить їхня робота й ти хочеш багато навчитися.",
 "Mi interesso al vostro lavoro e vorrei imparare molto.": "Я цікавлюся вашою роботою і {хотів|хотіла} б багато навчитися.",
 "Zajímat se o + accusativo: interessarsi a qualcosa.": "Zajímat se o + знахідний: цікавитися чимось.",
 "La preposizione giusta è o, non na.": "Правильний прийменник o, а не na.",
 "Senza se significa «sono io interessante per il vostro lavoro».": "Без se це означає, що ти цікавиш роботу.",
 "Che esperienza ha?": "Який у вас досвід?",
 "Hai lavorato tre anni in un negozio dove ti occupavi dei clienti.": "Ти три роки {працював|працювала} в магазині, де {опікувався|опікувалася} клієнтами.",
 "Ho lavorato tre anni in un negozio, dove mi occupavo dei clienti.": "Я три роки {працював|працювала} в магазині, де {опікувався|опікувалася} клієнтами.",
 "Imperfettivo per un'attività durata nel tempo; jsem e se stanno dopo la prima parola.": "Недоконаний вид для тривалої дії; jsem і se стоять на другому місці.",
 "Který sostituisce un nome, qui serve kde: un luogo.": "Který замінює іменник, а тут потрібно kde: це місце.",
 "Per un'attività di tre anni serve l'imperfettivo: pracoval, staral se.": "Для трирічної дії потрібен недоконаний вид: pracoval, staral se.",
 "Se le offrissimo il posto, quando potrebbe iniziare?": "Якби ми запропонували вам цю посаду, коли ви могли б почати?",
 "Potresti iniziare il primo marzo.": "Ти {міг|могла} б почати першого березня.",
 "Potrei iniziare il primo marzo.": "Я {міг|могла} б почати першого березня.",
 "Le date vogliono il genitivo: prvního března.": "Дати вживаються в родовому: prvního března.",
 "Nelle date si usa il genitivo: prvního března.": "У датах уживають родовий: prvního března.",
 "Dopo kdybych non si usa il futuro, ma il participio: kdybych mohl.": "Після kdybych не вживають майбутній час, а дієприкметник: kdybych mohl.",
 "Il colloquio è finito. E adesso?": "Співбесіда закінчилася. Що тепер?",
 "Che cosa fai?": "Що зробиш?",
 "Vai a restituire le scarpe rotte.": "Підеш здавати зламане взуття.",
 "hai fatto il reclamo per le scarpe": "{подав|подала} рекламацію на взуття",
 "Vai dalla dottoressa: ti fa male la gola.": "Підеш до лікарки: болить горло.",
 "sei andat{o|a} dalla dottoressa": "{сходив|сходила} до лікарки",
 "Buongiorno, in che cosa posso aiutarla?": "Добрий день, чим можу допомогти?",
 "Le scarpe comprate la settimana scorsa si sono rotte: vuoi fare reclamo.": "Взуття, куплене минулого тижня, зламалося: хочеш подати рекламацію.",
 "La settimana scorsa ho comprato qui delle scarpe e si sono già rotte. Vorrei fare reclamo.": "Минулого тижня я {купив|купила} тут взуття, і воно вже зламалося. Я {хотів|хотіла} б подати рекламацію.",
 "Boty è plurale: il verbo prende -y (rozbily) e il pronome è je.": "Boty це множина: дієслово має -y (rozbily), а займенник je.",
 "L'acquisto è concluso: koupil. E boty è plurale, non singolare.": "Купівля завершена: koupil. А boty це множина.",
 "Rozbít se è riflessivo qui, e reklamovat non vuole se.": "Тут потрібно rozbít se, а reklamovat вживається без se.",
 "Ha lo scontrino?": "У вас є чек?",
 "Lo scontrino l'hai perso, ma hai l'estratto conto.": "Чек ти {загубив|загубила}, але маєш виписку з рахунку.",
 "Purtroppo l'ho perso, ma ho l'estratto conto.": "На жаль, я його {загубив|загубила}, але маю виписку з рахунку.",
 "Účtenka è femminile: il pronome è ji.": "Účtenka жіночого роду: займенник ji.",
 "Ho è maschile. Účtenka è femminile: ji.": "Ho чоловічого роду. Účtenka жіночого: ji.",
 "Jsem deve stare in seconda posizione: bohužel jsem ji ztratil.": "Jsem має стояти на другому місці: bohužel jsem ji ztratil.",
 "Buongiorno, che disturbo ha?": "Добрий день, що вас турбує?",
 "Da tre giorni ti fa male la gola e hai la febbre.": "Уже три дні в тебе болить горло й гарячка.",
 "Da tre giorni mi fa male la gola e ho la febbre.": "Уже три дні в мене болить горло й гарячка.",
 "Bolí mě v krku è l'espressione fissa. Už tři dny usa il presente: l'azione continua.": "Bolí mě v krku це сталий вислів. Už tři dny + теперішній час: стан триває.",
 "Před vuole lo strumentale (před třemi dny) e vuol dire «tre giorni fa».": "Před вимагає орудного (před třemi dny) й означає «три дні тому».",
 "Il soggetto non sei tu: è la parte del corpo che fa male.": "Підмет не ти, а частина тіла, що болить.",
 "Le scrivo una ricetta. Se entro venerdì non migliorasse, torni.": "Випишу вам рецепт. Якби до п’ятниці не покращало, приходьте знову.",
 "Che cosa devi fare se venerdì non stai meglio?": "Що робити, якщо до п’ятниці не покращає?",
 "Tornare dalla dottoressa": "Прийти до лікарки знову",
 "Kdyby = se (ipotesi); přijďte znovu = torni.": "Kdyby = якби (умова); přijďte znovu = приходьте знову.",
 "Cambiare ricetta da sol{o|a}": "{Самому|Самій} змінити рецепт",
 "Non lo ha detto: ha detto přijďte znovu.": "Вона цього не казала: сказала přijďte znovu.",
 "Aspettare ancora una settimana": "Почекати ще тиждень",
 "Il termine è do pátku, venerdì.": "Термін do pátku, до п’ятниці.",
 "Allora, com'è andato il colloquio?": "Ну що, як пройшла співбесіда?",
 "Di' che secondo te è andata bene, anche se eri nervos{o|a}.": "Скажи, що, на твою думку, усе минуло добре, хоч ти {хвилювався|хвилювалася}.",
 "Credo che sia andata bene, anche se ero nervos{o|a}.": "Думаю, усе минуло добре, хоч я й {хвилювався|хвилювалася}.",
 "I když = anche se. Dopo la congiunzione, jsem viene subito.": "I když = хоча. Одразу після сполучника стоїть jsem.",
 "Jsem sta subito dopo la congiunzione: i když jsem byl.": "Jsem стоїть одразу після сполучника: i když jsem byl.",
 "Protože dà il motivo: come se fosse andata bene grazie al nervosismo.": "Protože вказує причину: ніби все минуло добре завдяки хвилюванню.",
 "Se avessi più tempo, che cosa faresti?": "Якби ти {мав|мала} більше часу, що б ти {робив|робила}?",
 "Rispondi: se avessi più tempo, studieresti di più il ceco.": "Відповідай: якби ти {мав|мала} більше часу, більше {вчив|вчила} б чеську.",
 "Se avessi più tempo, studierei di più il ceco.": "Якби я {мав|мала} більше часу, більше {вчив|вчила} б чеську.",
 "Kdybych + participio, poi condizionale: ipotesi irreale.": "Kdybych + дієприкметник, потім умовний спосіб: нереальна умова.",
 "Když budu è una condizione reale: non si combina con il condizionale.": "Když budu це реальна умова: не поєднується з умовним способом.",
 "Dopo kdybych non si usa il presente, ma il participio: měl.": "Після kdybych не вживають теперішній час, а дієприкметник: měl.",
 "Buongiorno, per che cosa viene?": "Добрий день, із чим ви прийшли?",
 "Sei qui per chiedere la proroga del permesso di soggiorno.": "Ти {прийшов|прийшла} подати заяву на продовження дозволу на проживання.",
 "Sono venut{o|a} a presentare la domanda di proroga del permesso di soggiorno.": "Я {прийшов|прийшла} подати заяву на продовження дозволу на проживання.",
 "Collocazioni fisse: podat žádost, žádost o + accusativo, povolení k + dativo.": "Сталі звороти: podat žádost, žádost o + знахідний, povolení k + давальний.",
 "Le preposizioni sono sbagliate: žádost o, povolení k.": "Прийменники неправильні: žádost o, povolení k.",
 "Žádanka è un modulo interno e dát è troppo generico: in ufficio si dice podat žádost.": "Žádanka це інший вид бланка, а dát надто загальне: в установі кажуть podat žádost.",
 "Purtroppo le manca il documento sull'alloggio, che non può avere più di novanta giorni.": "На жаль, вам бракує документа про житло, якому не може бути більше дев’яноста днів.",
 "Qual è il problema?": "У чому проблема?",
 "Manca un documento recente sull'alloggio": "Бракує свіжого документа про житло",
 "Chybí vám = le manca; nesmí být starší = non può essere più vecchio.": "Chybí vám = вам бракує; nesmí být starší = не може бути старшим.",
 "Deve tornare fra novanta giorni": "Треба прийти через дев’яносто днів",
 "I novanta giorni sono l'età massima del documento.": "Дев’яносто днів це граничний вік документа.",
 "Il permesso è già scaduto": "Дозвіл уже закінчився",
 "Non ha parlato di scadenza del permesso: manca un doklad.": "Про закінчення дозволу він не говорив: бракує документа.",
 "Senza quello non posso accettare la domanda.": "Без цього я не можу прийняти заяву.",
 "Chiedi con tatto se puoi consegnarlo in un secondo momento.": "Тактовно запитай, чи можна донести його пізніше.",
 "Sarebbe possibile presentarlo in seguito?": "Чи можна було б донести його пізніше?",
 "Bylo by možné: forma impersonale e cortese. Doložit è il verbo degli uffici.": "Bylo by možné: безособова ввічлива форма. Doložit це канцелярське дієслово.",
 "Dopo můžu serve l'infinito: doložit.": "Після můžu потрібен інфінітив: doložit.",
 "Corretto, ma troppo colloquiale per un ufficio.": "Правильно, але надто розмовно для установи.",
 "Sì, ma il termine è di quindici giorni dal giorno di recapito dell'avviso.": "Так, але строк п’ятнадцять днів від дня вручення вимоги.",
 "Da quando si contano i quindici giorni?": "Від коли рахують п’ятнадцять днів?",
 "Da quando ricevi l'avviso": "Від дня отримання вимоги",
 "Doručení = recapito; výzva = invito ufficiale.": "Doručení = вручення; výzva = офіційна вимога.",
 "Da oggi": "Від сьогодні",
 "Ha detto ode dne doručení, non ode dneška.": "Він сказав ode dne doručení, а не від сьогодні.",
 "Dalla scadenza del permesso": "Від закінчення дозволу",
 "Non ha parlato di scadenza: il riferimento è doručení.": "Про закінчення він не говорив: ідеться про doručení.",
 "In mattinata hai ancora due cose. Quale è più importante?": "Зранку в тебе ще дві справи. Яка важливіша?",
 "Dove vai?": "Куди йдеш?",
 "In banca: ti hanno addebitato due volte la stessa somma.": "У банк: з тебе двічі зняли ту саму суму.",
 "in banca hai contestato un addebito": "у банку {оскаржив|оскаржила} списання",
 "In ufficio: il progetto è in ritardo.": "На роботу: проєкт запізнюється.",
 "in riunione hai difeso la tua proposta": "на нараді {захищав|захищала} свою пропозицію",
 "Buongiorno, come posso aiutarla?": "Добрий день, чим можу допомогти?",
 "Spiega il problema e chiedi la restituzione.": "Поясни проблему й попроси повернути гроші.",
 "Dal mio conto è stata addebitata due volte la stessa somma. Ne chiedo la restituzione.": "З мого рахунку двічі списали ту саму суму. Прошу її повернути.",
 "Passivo: byla stržena concorda con částka, femminile. Tipico del linguaggio formale.": "Пасив: byla stržena узгоджується з částka, жіночий рід. Типово для офіційного стилю.",
 "Il participio deve concordare con částka: byla stržena.": "Дієприкметник має узгоджуватися з částka: byla stržena.",
 "Non si addebita il conto, ma una somma dal conto: z účtu.": "Списують не рахунок, а суму з рахунку: z účtu.",
 "Dobbiamo verificare il reclamo. La pratica può durare fino a trenta giorni.": "Рекламацію ми мусимо перевірити. Розгляд може тривати до тридцяти днів.",
 "Va bene, ma vuoi che te lo confermino per iscritto.": "Гаразд, але ти хочеш письмове підтвердження.",
 "Capisco. Vorrei che me lo confermaste per iscritto.": "Розумію. Я {хотів|хотіла} б, щоб ви підтвердили це письмово.",
 "Abyste è una forma unica: aby + ste.": "Abyste це єдина правильна форма: aby + ste.",
 "Errore classico, anche dei cechi: si scrive abyste, mai aby jste.": "Класична помилка навіть у чехів: правильно abyste, а не aby jste.",
 "Dopo chtít con un'altra persona si usa aby, non že.": "Після chtít з іншим підметом уживають aby, а не že.",
 "Il progetto è in ritardo. Che cosa propone?": "Проєкт запізнюється. Що ви пропонуєте?",
 "Proponi di spostare la scadenza, perché il team riesca a testare tutto.": "Запропонуй перенести термін, щоб команда встигла все протестувати.",
 "Proporrei di spostare la scadenza, perché il team riesca a testare tutto.": "Я {запропонував|запропонувала} б перенести термін, щоб команда встигла все протестувати.",
 "Aby + participio esprime lo scopo; soggetto diverso: aby tým stihl.": "Aby + дієприкметник виражає мету: aby tým stihl.",
 "Abych è per io. Il soggetto è tým: aby.": "Abych для «я». Підмет tým: aby.",
 "Dopo aby si usa il participio, non il futuro: stihl.": "Після aby вживають дієприкметник, а не майбутній час: stihl.",
 "Non sono d'accordo. Il cliente non lo accetterebbe.": "Я з цим не згоден. Клієнт би цього не прийняв.",
 "Non sei d'accordo: rispondi con cortesia ma resta sulla tua idea.": "Ти не {згоден|згодна}: відповідай ввічливо, але тримайся своєї думки.",
 "Capisco le vostre preoccupazioni, tuttavia penso che sia l'unica soluzione.": "Я розумію ваші побоювання, проте думаю, що це єдине рішення.",
 "Přesto introduce la contrapposizione: riconosci l'obiezione e confermi la tua idea.": "Přesto вводить протиставлення: визнаєш заперечення й стоїш на своєму.",
 "Protože dà una causa: la frase perde senso. Serve un contrasto: přesto.": "Protože вказує причину: речення втрачає сенс. Потрібне протиставлення: přesto.",
 "Troppo aggressivo per una riunione: blbost è volgare.": "Надто різко для наради: blbost грубе слово.",
 "Scrivi una e-mail al proprietario, il signor Novák: la caldaia è guasta. Scegli l'inizio.": "Пишеш листа власникові, панові Новаку: зламався котел. Вибери початок.",
 "Egregio signor Novák, vorrei segnalarLe un guasto alla caldaia.": "Шановний пане Новак, хотів би повідомити Вас про несправність котла.",
 "Nell'intestazione si usa il vocativo: pane Nováku. Vás maiuscolo è cortesia.": "У звертанні кличний відмінок: pane Nováku. Vás із великої літери це ввічливість.",
 "Nell'intestazione serve il vocativo: Vážený pane Nováku.": "У звертанні потрібен кличний: Vážený pane Nováku.",
 "Ahoj e v háji sono da amici, non per un'e-mail formale.": "Ahoj і v háji для друзів, а не для офіційного листа.",
 "Concludi l'e-mail in modo formale.": "Заверши листа офіційно.",
 "La ringrazio in anticipo. Cordiali saluti": "Наперед дякую за вирішення. З повагою",
 "Děkuji (non děkuju) nel ceco scritto. S pozdravem è la chiusura standard.": "У письмовій мові děkuji, а не děkuju. S pozdravem це стандартне завершення.",
 "Čau è da amici, e nello scritto formale si usa děkuji.": "Čau для друзів, а в офіційному листі пишуть děkuji.",
 "Děkovat za + accusativo: za vyřízení.": "Děkovat za + знахідний: za vyřízení.",
 "Pensi che le auto in centro dovrebbero essere vietate?": "Думаєш, авто в центрі слід заборонити?",
 "Sei d'accordo solo in parte: dipende dal trasporto pubblico.": "Ти {згоден|згодна} лише частково: залежить від громадського транспорту.",
 "Fino a un certo punto sono d'accordo con te, ma dipende da come funzionerà il trasporto.": "До певної міри я з тобою {згоден|згодна}, але залежить від того, як працюватиме транспорт.",
 "Záležet na + locativo: záleží na tom, jak… Do jisté míry attenua l'accordo.": "Záležet na + місцевий: záleží na tom, jak… Do jisté míry пом’якшує згоду.",
 "Záležet vuole il locativo: na tom, non na to.": "Záležet вимагає місцевого: na tom, а не na to.",
 "Si dice do jisté míry e souhlasit s + strumentale: s tebou.": "Кажуть do jisté míry і souhlasit s + орудний: s tebou.",
 "Se avessi saputo quanto è caro il parcheggio qui, non avrei mai comprato la macchina.": "Якби я знав, який дорогий тут паркінг, ніколи б не купив авто.",
 "Petr ha comprato la macchina?": "Петр купив авто?",
 "Sì, e se n'è pentito": "Так, і шкодує про це",
 "Kdybych býval věděl: condizionale passato, parla di un fatto già accaduto.": "Kdybych býval věděl: минулий умовний, ідеться про те, що вже сталося.",
 "No, non l'ha ancora comprata": "Ні, ще не купив",
 "Býval věděl indica il passato: ormai l'ha comprata.": "Býval věděl вказує на минуле: він уже купив.",
 "Sì, e ne è contento": "Так, і задоволений",
 "Nikdy bych si nekoupil: è un rimpianto.": "Nikdy bych si nekoupil: це жаль.",
 "E allora che cosa devo fare?": "То що мені робити?",
 "Consiglialo: al suo posto, la venderesti.": "Порадь йому: на його місці ти {продав|продала} б авто.",
 "Al posto tuo la venderei.": "На твоєму місці я {продав|продала} б його.",
 "Na tvém místě + condizionale: l'espressione del consiglio.": "Na tvém místě + умовний спосіб: типова порада.",
 "L'espressione fissa usa na: na tvém místě.": "Сталий вислів має na: na tvém místě.",
 "Serve il condizionale: non sei davvero al suo posto.": "Потрібен умовний спосіб: ти насправді не на його місці.",
 "Benvenut{o|a} in studio. Vive in Cechia da dieci anni. Che cosa l'ha sorpres{o|a} di più?": "Вітаємо в студії. Ви живете в Чехії десять років. Що вас тут найбільше здивувало?",
 "Rispondi con un registro curato: ti ha colpito quanto qui si tenga alla privacy.": "Відповідай вишукано: тебе вразило, як тут цінують приватність.",
 "Mi ha sorpres{o|a} soprattutto quanto qui le persone tengano alla privacy.": "Найбільше мене здивувало, як тут люди цінують приватність.",
 "Cenit si + genitivo: soukromí (uguale nella forma, ma è genitivo).": "Cenit si + родовий: soukromí.",
 "Cenit si non vuole lo strumentale, ma il genitivo: soukromí.": "Cenit si вимагає не орудного, а родового: soukromí.",
 "Si deve stare in seconda posizione nella frase: jak moc si tu lidé.": "Si має стояти на другому місці: jak moc si tu lidé.",
 "A molti stranieri il ceco sembra arabo. E a lei?": "Багатьом іноземцям чеська здається китайською грамотою. А вам?",
 "Che cosa significa «španělská vesnice»?": "Що означає španělská vesnice?",
 "Una cosa incomprensibile": "Щось незрозуміле",
 "Španělská vesnice corrisponde all'italiano «è arabo per me».": "Španělská vesnice відповідає виразу «китайська грамота».",
 "Un bel posto per le vacanze": "Гарне місце для відпочинку",
 "Non si parla di vacanze: è un modo di dire.": "Ідеться не про відпочинок: це сталий вислів.",
 "Una lingua simile allo spagnolo": "Мова, схожа на іспанську",
 "La Spagna non c'entra: indica qualcosa di oscuro.": "Іспанія ні до чого: вислів означає щось незрозуміле.",
 "E la burocrazia ceca?": "А чеська бюрократія?",
 "Critica con tatto, senza offendere nessuno in diretta.": "Критикуй тактовно, нікого не ображаючи в прямому ефірі.",
 "Direi che sotto questo aspetto si potrebbe ancora migliorare qualcosa.": "Я {сказав|сказала} б, що в цьому плані ще дещо можна покращити.",
 "Řekl bych attenua, leccos è vago e dalo by se è impersonale: critica educata.": "Řekl bych пом’якшує, leccos невизначене, а dalo by se безособове: чемна критика.",
 "Na houby è colloquiale, stonato in un'intervista alla radio.": "Na houby розмовне й не пасує до радіоінтерв’ю.",
 "Zlepšitelná è un calco innaturale: nessuno parla così.": "Zlepšitelná це неприродна калька: так ніхто не говорить.",
 "Per il pomeriggio hai due inviti. Dove vai?": "На вечір у тебе два запрошення. Куди підеш?",
 "All'assemblea di condominio: vogliono aumentare il fondo riparazioni.": "На збори мешканців: хочуть збільшити ремонтний фонд.",
 "all'assemblea di condominio hai tenuto testa ai vicini": "на зборах мешканців {дав|дала} раду сусідам",
 "Al convegno: presenti una ricerca.": "На конференцію: представляєш дослідження.",
 "al convegno hai difeso la tua ricerca": "на конференції {захистив|захистила} своє дослідження",
 "Propongo di aumentare di un terzo il contributo al fondo riparazioni.": "Пропоную підвищити внесок до ремонтного фонду на третину.",
 "Obietta formalmente: l'aumento peserebbe troppo su molti proprietari.": "Офіційно заперечи: підвищення надто обтяжить багатьох власників.",
 "Mi permetta di obiettare che un simile aumento graverebbe in modo sproporzionato su molti proprietari.": "Дозвольте заперечити: таке підвищення непропорційно обтяжило б багатьох власників.",
 "Řada + genitivo plurale all'accusativo: řadu vlastníků. Neúměrně è il termine giusto per il registro.": "Řadu vlastníků: знахідний із родовим. Neúměrně відповідає стилю.",
 "Řada è l'oggetto del verbo: accusativo, řadu.": "Řada тут додаток: знахідний, řadu.",
 "Inizio formale e fine da pub: il registro stride.": "Офіційний початок і пабний кінець: стиль не збігається.",
 "Eh già, facile parlare per lei, che abita al pianterreno!": "Ну так, вам легко говорити, бо ви живете на першому поверсі!",
 "Che cosa vuol dire la vicina?": "Що має на увазі сусідка?",
 "Per te è facile parlare": "Тобі легко говорити",
 "To se vám to mluví: costruzione ironica, «facile per lei».": "To se vám to mluví: іронічна конструкція, «вам легко казати».",
 "Parli molto bene": "Ти дуже добре говориш",
 "Non è un complimento: il tono è ironico.": "Це не комплімент: тон іронічний.",
 "Stai parlando troppo piano": "Ти говориш надто тихо",
 "Non parla del volume: se vám to mluví è ironia.": "Ідеться не про гучність: se vám to mluví це іронія.",
 "Per favore, calma. Vuole rispondere?": "Будь ласка, спокійно. Хочете відповісти?",
 "Riporta la discussione sul punto, senza alzare i toni.": "Поверни дискусію до суті, не підвищуючи тону.",
 "Lasciamo da parte le allusioni personali e atteniamoci ai fatti.": "Залишмо особисті натяки осторонь і тримаймося суті.",
 "Držet se věci = restare in tema. La prima persona plurale coinvolge tutti.": "Držet se věci = триматися теми. Перша особа множини залучає всіх.",
 "Od věci significa «a sproposito»: l'esatto contrario.": "Od věci означає «не до речі»: повна протилежність.",
 "Alza i toni invece di calmarli.": "Це загострює ситуацію, а не заспокоює.",
 "Non pensa che le sue conclusioni siano un po' affrettate?": "Чи не здається вам, що ваші висновки дещо поспішні?",
 "Ammetti il limite, ma difendi il risultato.": "Визнай обмеження, але захисти результат.",
 "Ammetto che il campione era limitato, tuttavia i risultati mostrano una tendenza chiara.": "Визнаю, що вибірка була обмежена, проте результати показують чітку тенденцію.",
 "Připouštím… nicméně: concedi e poi ti opponi. È la struttura classica della replica.": "Připouštím… nicméně: поступаєшся й заперечуєш. Класична будова репліки.",
 "Jelikož dà una causa: qui serve un contrasto, nicméně.": "Jelikož вказує причину: тут потрібне протиставлення, nicméně.",
 "Tudíž significa «quindi»: il legame logico è sbagliato.": "Tudíž означає «отже»: логічний зв’язок неправильний.",
 "Quindi da parte sua è stato un po' un colpo alla cieca?": "Тобто з вашого боку це був трохи постріл у темряву?",
 "Che cosa vuol dire il moderatore?": "Що має на увазі модератор?",
 "Un tentativo alla cieca": "Спроба навмання",
 "Výstřel do tmy: agire senza sapere se funzionerà.": "Výstřel do tmy: діяти навмання.",
 "Un grande successo": "Великий успіх",
 "È il contrario di una cosa sicura, non un successo.": "Це протилежність упевненості, а не успіх.",
 "Un esperimento fatto di notte": "Експеримент уночі",
 "È in senso figurato: la notte non c'entra.": "Це переносний зміст: ніч ні до чого.",
 "Ciao, oggi sono proprio distrutta, non ho voglia di andare da nessuna parte.": "Привіт, сьогодні я геть виснажена, нікуди не хочеться.",
 "Com'è Hana stasera?": "Як Гана почувається сьогодні?",
 "Distrutta dalla stanchezza": "Геть виснажена",
 "Vyřízený in senso colloquiale: stremato.": "Vyřízený у розмовному значенні: виснажений.",
 "Ha sbrigato tutto": "Усе владнала",
 "Falsa pista: vyřídit è sbrigare, ma detto di una persona vuol dire stremata.": "Хибний слід: vyřídit це владнати, але про людину означає «виснажена».",
 "È arrabbiata": "Сердита",
 "Arrabbiata si dice naštvaná.": "Сердита це naštvaná.",
 "Da nessuna parte, davvero. A meno che tu non mi convinca.": "Нікуди, справді. Хіба що ти мене вмовиш.",
 "Rispondi in modo amichevole: proponi almeno un caffè.": "Відповідай по-дружньому: запропонуй хоча б каву.",
 "Ti capisco. Ci prendiamo almeno un caffè, no?": "Знаю це. Вип’ємо хоча б кави, так?",
 "Dáme kafe: parlato naturale, con kafe al posto di káva.": "Dáme kafe: природна розмовна мова, kafe замість káva.",
 "Corretto, ma è un'amica: suona come una lettera d'ufficio.": "Правильно, але це подруга: звучить як офіційний лист.",
 "Káva dovrebbe essere all'accusativo, e dejme suona strano: dáme kafe.": "Káva має бути в знахідному, а dejme звучить дивно: dáme kafe.",
 "Senti, scrivo una mail al capo. Ho scritto: ho lavorato con quei nuovi. Così non posso metterlo, vero?": "Слухай, пишу листа шефові. Я написала: працювала з тими новими. Так не можна залишити, правда?",
 "Hana ti chiede di riscriverlo in ceco standard per una mail: «s těma novejma lidma».": "Гана просить переписати для листа книжною мовою: s těma novejma lidma.",
 "La forma giusta è: s těmi novými lidmi.": "Правильно: s těmi novými lidmi.",
 "Nello scritto lo strumentale plurale è -ými, -ími: těmi novými lidmi.": "У письмовій мові орудний множини: těmi novými lidmi.",
 "Forma ibrida: novýma è ancora parlato. Serve novými.": "Змішана форма: novýma все ще розмовне. Потрібно novými.",
 "Těma e lidma sono parlati: servono těmi e lidmi.": "Těma і lidma розмовні: потрібно těmi і lidmi.",
 "Allora, pensi che andrà tutto bene?": "Ну що, думаєш, усе буде добре?",
 "Chiudi con il proverbio giusto: non dire gatto finché non è nel sacco.": "Заверши правильним прислів’ям: не кажи гоп, доки не перескочиш.",
 "Non dire gatto se non ce l'hai nel sacco.": "Не кажи гоп, доки не перескочиш.",
 "Il proverbio ha questa forma fissa, con il perfettivo: nepřeskočíš.": "Прислів’я має сталу форму з доконаним видом: nepřeskočíš.",
 "Il proverbio guarda al futuro: nepřeskočíš, non il passato.": "Прислів’я спрямоване в майбутнє: nepřeskočíš, а не минулий час.",
 "Il proverbio dice hop, e serve il perfettivo: nepřeskočíš.": "У прислів’ї hop і доконаний вид: nepřeskočíš.",
 "Abiti a Praga da poco e oggi hai mille commissioni: mercato, posta o parrucchiere, dentista, e la sera con Tomáš. Userai il passato, il futuro e i confronti.": "Ти нещодавно живеш у Празі, і сьогодні в тебе купа справ: ринок, пошта або перукарня, стоматолог, а ввечері Томаш. Використовуватимеш минулий і майбутній час та порівняння.",
 "Una giornata di commissioni:": "День, повний справ:",
 "Cerchi casa, hai un colloquio di lavoro e la sera vedi Eva. Serviranno il condizionale, le frasi con který e kdyby, e l'aspetto giusto del verbo.": "Ти шукаєш житло, маєш співбесіду, а ввечері бачишся з Євою. Знадобляться умовний спосіб, речення з který і kdyby та правильний вид дієслова.",
 "Una giornata importante:": "Важливий день:",
 "Ufficio stranieri, banca o riunione, una e-mail formale e una discussione al pub. Conta il registro: passivo, frasi con aby, ceco scritto e cortesia nel disaccordo.": "Відділ для іноземців, банк чи нарада, офіційний лист і дискусія в пабі. Важливий стиль: пасив, речення з aby, письмова чеська й ввічлива незгода.",
 "Una giornata di carte e discussioni:": "День паперів і дискусій:",
 "Vivi qui da dieci anni: intervista alla radio, assemblea di condominio o convegno, poi Hana. Modi di dire, sfumature, e il passaggio fra ceco formale e ceco parlato.": "Ти живеш тут десять років: інтерв’ю на радіо, збори мешканців чи конференція, потім Гана. Сталі вислови, відтінки значень і перехід між книжною та розмовною чеською.",
 "Una giornata da quasi-ceco:": "День майже як у чеха:",
 "Livello": "Рівень"
});

/* {maschile|femminile} si sceglie in base al giocatore.
   choices: t testo, tr traduzione, ok giusta o no, why spiegazione, next, pay, mood, set, when.
   route: scelta libera. plain: risposta in italiano, per verificare che hai capito. */
const payByCard = [
  { t: 'Kartou, prosím.', tr: 'Con la carta, per favore.', ok: true, why: 'kartou è lo strumentale di karta: "con la carta".', next: 'route1' },
  { t: 'Karta, prosím.', ok: false, why: 'Serve il mezzo con cui paghi: lo strumentale kartou, non il nominativo.' },
  { t: 'Kartu, prosím.', ok: false, why: 'Con l\'accusativo sembra che tu stia chiedendo una carta.' }
];

const STORY = {
  bar1: {
    place: 'Kavárna', hour: 8, time: '8:00', who: 'Barista',
    say: 'Dobrý den, co si dáte?', it: 'Buongiorno, che cosa prende?',
    task: 'Ordina un caffè con latte.',
    choices: [
      { t: 'Kávu s mlékem, prosím.', tr: 'Un caffè con latte, per favore.', ok: true, why: 'Per ordinare si usa l\'accusativo: káva diventa kávu.', next: 'bar2' },
      { t: 'Jsem káva s mlékem.', ok: false, why: 'Hai detto "sono un caffè con latte". Jsem vuol dire "sono".' },
      { t: 'Mám kávu s mlékem.', ok: false, why: 'Hai detto "ho un caffè con latte": il barista pensa che ce l\'hai già.' }
    ]
  },
  bar2: {
    place: 'Kavárna', hour: 8, time: '8:05', who: 'Barista',
    say: 'Ještě něco?', it: 'Qualcos\'altro?',
    task: 'Decidi tu: solo il caffè, o anche un dolce (koláč)?',
    choices: [
      { t: 'Ne, to je všechno, děkuju.', tr: 'No, è tutto, grazie.', ok: true, why: 'To je všechno: frase utilissima alla cassa.', next: 'bar3a' },
      { t: 'Ano, ještě jeden koláč, prosím.', tr: 'Sì, ancora un dolce, per favore.', ok: true, why: 'Ještě jeden: "ancora uno". Il dolce ti mette di buon umore.', next: 'bar3b', mood: 1 },
      { t: 'Dobrou noc.', ok: false, why: 'Dobrou noc è "buonanotte": sono le otto di mattina.' }
    ]
  },
  bar3a: {
    place: 'Kavárna', hour: 8, time: '8:06', who: 'Barista', payOnExit: 90,
    say: 'To bude devadesát korun. Platíte kartou, nebo hotově?', it: 'Sono novanta corone. Paga con carta o in contanti?',
    task: 'Paga con la carta.', choices: payByCard
  },
  bar3b: {
    place: 'Kavárna', hour: 8, time: '8:06', who: 'Barista', payOnExit: 130,
    say: 'To bude sto třicet korun. Platíte kartou, nebo hotově?', it: 'Sono centotrenta corone. Paga con carta o in contanti?',
    task: 'Paga con la carta.', choices: payByCard
  },
  route1: {
    place: 'Na ulici', hour: 9, time: '9:00', who: 'Il tuo programma',
    say: 'Je krásné ráno. Kam půjdeš?', it: 'È una bella mattina. Dove andrai?',
    task: 'Dove vuoi andare?', route: true,
    choices: [
      { t: 'Na Pražský hrad.', tr: 'Al Castello di Praga.', next: 'tram1', set: { morning: 'hrad' } },
      { t: 'Do Národního muzea.', tr: 'Al Museo Nazionale.', next: 'mus1', set: { morning: 'muzeum' } }
    ]
  },

  tram1: {
    place: 'Trafika', hour: 9, time: '9:10', who: 'Prodavačka',
    say: 'Dobrý den, přejete si?', it: 'Buongiorno, desidera?',
    task: 'Compra un biglietto del tram.',
    choices: [
      { t: 'Jednu jízdenku, prosím.', tr: 'Un biglietto, per favore.', ok: true, why: 'Accusativo: jedna jízdenka diventa jednu jízdenku.', next: 'tram2' },
      { t: 'Chci tramvaj.', ok: false, why: 'Hai detto "voglio un tram". Purtroppo non li vendono.' },
      { t: 'Jedna jízdenka je.', ok: false, why: 'Così è solo un pezzo di frase: serve l\'accusativo e prosím.' }
    ]
  },
  tram2: {
    place: 'Trafika', hour: 9, time: '9:11', who: 'Prodavačka',
    say: 'Na třicet minut, nebo na devadesát?', it: 'Da trenta minuti o da novanta?',
    task: 'Il viaggio è breve: prendi quello da 30 minuti.',
    choices: [
      { t: 'Na třicet minut, prosím.', tr: 'Da trenta minuti, per favore.', ok: true, why: 'na + accusativo indica la durata prevista.', next: 'tram3', pay: 30 },
      { t: 'Za třicet minut, prosím.', ok: false, why: 'Za třicet minut significa "fra trenta minuti".' },
      { t: 'Na devadesát minut, prosím.', ok: false, why: 'La frase è giusta, ma hai chiesto quello da novanta minuti.' }
    ]
  },
  tram3: {
    place: 'V tramvaji', hour: 9, time: '9:25', who: null,
    task: 'Chiedi a una signora se questo tram va al Castello.',
    choices: [
      { t: 'Promiňte, jede tahle tramvaj na Hrad?', tr: 'Scusi, questo tram va al Castello?', ok: true, why: 'Promiňte per chiedere con gentilezza; na Hrad è movimento, quindi accusativo.', next: 'tram4' },
      { t: 'Promiňte, kam jsi?', ok: false, why: 'Non ha senso, e con jsi le dai del tu.' },
      { t: 'Jedu tramvaj Hrad?', ok: false, why: 'Mancano la preposizione e il soggetto giusto: jedu vuol dire "vado io".' }
    ]
  },
  tram4: {
    place: 'V tramvaji', hour: 9, time: '9:26', who: 'Paní',
    say: 'Ano, jede. Vystupte za tři zastávky.', it: 'Sì, ci va. Scenda fra tre fermate.',
    task: 'Fra quante fermate devi scendere?',
    choices: [
      { t: 'Fra tre fermate', plain: true, ok: true, why: 'za + accusativo per il futuro: za tři zastávky.', next: 'tram5' },
      { t: 'Fra due fermate', plain: true, ok: false, why: 'Due si dice dvě. Ha detto tři.' },
      { t: 'Fra cinque fermate', plain: true, ok: false, why: 'Cinque si dice pět. Ha detto tři.' }
    ]
  },
  tram5: {
    place: 'V tramvaji', hour: 9, time: '9:32', who: 'Revizor',
    say: 'Dobrý den, jízdenky, prosím.', it: 'Buongiorno, biglietti, per favore.',
    task: 'È il controllore: mostra il biglietto.',
    choices: [
      { t: 'Tady je, prosím.', tr: 'Eccolo, prego.', ok: true, why: 'Tady je: "eccolo, è qui".', next: 'hrad1' },
      { t: 'Jsem jízdenka.', ok: false, why: 'Hai detto "sono un biglietto".' },
      { t: 'Děkuju, nechci.', ok: false, why: 'Hai detto "grazie, non voglio": il controllore non offre nulla.' }
    ]
  },
  hrad1: {
    place: 'Pražský hrad', hour: 10, time: '10:00', who: null,
    task: 'Non trovi la cattedrale: chiedi a un signore.',
    choices: [
      { t: 'Promiňte, kde je katedrála?', tr: 'Scusi, dov\'è la cattedrale?', ok: true, why: 'Kde je…? è la domanda base per trovare un posto.', next: 'hrad2' },
      { t: 'Promiňte, kde jsem katedrála?', ok: false, why: 'Hai detto "dove sono io cattedrale". Per un luogo serve je.' },
      { t: 'Promiňte, kam je katedrála?', ok: false, why: 'Kam vuol dire "verso dove", con il movimento. Per trovare un luogo si dice kde.' }
    ]
  },
  hrad2: {
    place: 'Pražský hrad', hour: 10, time: '10:02', who: 'Pán',
    say: 'Jděte rovně a potom doleva.', it: 'Vada dritto e poi a sinistra.',
    task: 'Da che parte vai?',
    choices: [
      { t: 'Dritto, poi a sinistra', plain: true, ok: true, why: 'rovně = dritto, doleva = a sinistra, doprava = a destra.', next: 'lunch' },
      { t: 'Dritto, poi a destra', plain: true, ok: false, why: 'A destra sarebbe doprava. Ha detto doleva, a sinistra.' },
      { t: 'A sinistra, poi dritto', plain: true, ok: false, why: 'Ha detto prima rovně, dritto, e poi doleva.' }
    ]
  },

  mus1: {
    place: 'Pokladna muzea', hour: 9, time: '9:30', who: 'Pokladní',
    say: 'Dobrý den. Kolik lístků?', it: 'Buongiorno. Quanti biglietti?',
    task: 'Compra un biglietto.',
    choices: [
      { t: 'Jeden lístek, prosím.', tr: 'Un biglietto, per favore.', ok: true, why: 'Lístek è maschile inanimato: all\'accusativo non cambia.', next: 'mus2' },
      { t: 'Jeden lístku, prosím.', ok: false, why: 'Lístku non è la forma giusta qui: basta jeden lístek.' },
      { t: 'Sto lístků, prosím.', ok: false, why: 'Sto vuol dire "cento": hai chiesto cento biglietti.' }
    ]
  },
  mus2: {
    place: 'Pokladna muzea', hour: 9, time: '9:31', who: 'Pokladní',
    say: 'To bude dvě stě korun.', it: 'Sono duecento corone.',
    task: 'Quanto devi pagare?',
    choices: [
      { t: '200 corone', plain: true, ok: true, why: 'dvě stě = duecento.', next: 'mus3', pay: 200 },
      { t: '20 corone', plain: true, ok: false, why: 'Venti si dice dvacet.' },
      { t: '2000 corone', plain: true, ok: false, why: 'Duemila si dice dva tisíce.' }
    ]
  },
  mus3: {
    place: 'V muzeu', hour: 9, time: '9:35', who: 'Pokladní',
    say: 'Toalety jsou vpravo, šatna je vlevo.', it: 'I bagni sono a destra, il guardaroba è a sinistra.',
    task: 'Vuoi lasciare il cappotto (šatna = guardaroba). Da che parte vai?',
    choices: [
      { t: 'A sinistra', plain: true, ok: true, why: 'vlevo = a sinistra, vpravo = a destra.', next: 'lunch' },
      { t: 'A destra', plain: true, ok: false, why: 'A destra ci sono i bagni: vpravo. La šatna è vlevo.' },
      { t: 'Sempre dritto', plain: true, ok: false, why: 'Dritto sarebbe rovně. Ha detto vlevo.' }
    ]
  },

  lunch: {
    place: 'Na ulici', hour: 12, time: '12:30', who: 'Il tuo programma',
    say: 'Je poledne a máš hlad.', it: 'È mezzogiorno e hai fame.',
    task: 'Dove mangi?', route: true,
    choices: [
      { t: 'Do restaurace.', tr: 'Al ristorante: più caro e con calma.', next: 'rest1', set: { lunch: 'guláš' } },
      { t: 'Do bufetu.', tr: 'Al chiosco: veloce ed economico.', next: 'buf1', set: { lunch: 'párek' } }
    ]
  },
  rest1: {
    place: 'Restaurace', hour: 12, time: '12:40', who: 'Číšník',
    say: 'Dobrý den. Máte rezervaci?', it: 'Buongiorno. Ha una prenotazione?',
    task: 'Non hai prenotato: chiedi un tavolo per una persona.',
    choices: [
      { t: 'Nemám. Máte volný stůl pro {jednoho|jednu}?', tr: 'No. Ha un tavolo libero per una persona?', ok: true, why: 'pro + accusativo: "per".', next: 'rest2' },
      { t: 'Ano, jsem rezervace.', ok: false, why: 'Hai detto "sì, sono una prenotazione".' },
      { t: 'Nemám stůl.', ok: false, why: 'Hai detto solo "non ho un tavolo": non hai chiesto niente.' }
    ]
  },
  rest2: {
    place: 'Restaurace', hour: 12, time: '12:45', who: 'Číšník',
    say: 'Co si dáte k pití?', it: 'Che cosa prende da bere?',
    task: 'Scegli da bere.',
    choices: [
      { t: 'Malé pivo, prosím.', tr: 'Una birra piccola, per favore.', ok: true, why: 'Pivo è neutro: all\'accusativo non cambia.', next: 'rest3' },
      { t: 'Neperlivou vodu, prosím.', tr: 'Acqua naturale, per favore.', ok: true, why: 'Perlivá voda è frizzante, neperlivá è naturale. Accusativo: vodu.', next: 'rest3' },
      { t: 'Piju se.', ok: false, why: 'Pít non vuole se: frase senza senso.' }
    ]
  },
  rest3: {
    place: 'Restaurace', hour: 12, time: '12:50', who: 'Číšník',
    say: 'A k jídlu?', it: 'E da mangiare?',
    task: 'Ordina il gulasch con i canederli (knedlík).',
    choices: [
      { t: 'Guláš s knedlíkem, prosím.', tr: 'Gulasch con i canederli, per favore.', ok: true, why: 's + strumentale: knedlík diventa knedlíkem.', next: 'rest4' },
      { t: 'Guláš s knedlík, prosím.', ok: false, why: 'Dopo s serve lo strumentale: knedlíkem.' },
      { t: 'Jsem guláš.', ok: false, why: 'Hai detto "sono un gulasch".' }
    ]
  },
  rest4: {
    place: 'Restaurace', hour: 13, time: '13:30', who: null,
    task: 'Hai finito: chiedi il conto.',
    choices: [
      { t: 'Zaplatím, prosím.', tr: 'Vorrei pagare, per favore.', ok: true, why: 'Zaplatím è la frase standard per chiedere il conto.', next: 'rest5' },
      { t: 'Dej mi účet, kluku.', ok: false, why: 'Molto maleducato: dej dà del tu e kluk vuol dire "ragazzo".' },
      { t: 'Kolik je hodin?', ok: false, why: 'Hai chiesto che ore sono.' }
    ]
  },
  rest5: {
    place: 'Restaurace', hour: 13, time: '13:31', who: 'Číšník',
    say: 'To bude tři sta padesát korun.', it: 'Sono trecentocinquanta corone.',
    task: 'Quanto paghi?',
    choices: [
      { t: '350 corone', plain: true, ok: true, why: 'tři sta = trecento, padesát = cinquanta.', next: 'after', pay: 350 },
      { t: '150 corone', plain: true, ok: false, why: 'Centocinquanta si dice sto padesát.' },
      { t: '530 corone', plain: true, ok: false, why: 'Cinquecentotrenta si dice pět set třicet.' }
    ]
  },
  buf1: {
    place: 'Bufet', hour: 12, time: '12:40', who: 'Prodavač',
    say: 'Co to bude?', it: 'Che cosa le do?',
    task: 'Ordina un hot dog (párek v rohlíku).',
    choices: [
      { t: 'Párek v rohlíku, prosím.', tr: 'Un hot dog, per favore.', ok: true, why: 'v + locativo: la salsiccia è dentro il panino, v rohlíku.', next: 'buf2' },
      { t: 'Párek v rohlík, prosím.', ok: false, why: 'Senza movimento, dopo v serve il locativo: v rohlíku.' },
      { t: 'Jsem párek.', ok: false, why: 'Hai detto "sono una salsiccia".' }
    ]
  },
  buf2: {
    place: 'Bufet', hour: 12, time: '12:41', who: 'Prodavač',
    say: 'S hořčicí, nebo s kečupem?', it: 'Con la senape o con il ketchup?',
    task: 'Scegli la senape (hořčice).',
    choices: [
      { t: 'S hořčicí, prosím.', tr: 'Con la senape, per favore.', ok: true, why: 's + strumentale: hořčice diventa hořčicí.', next: 'buf3' },
      { t: 'S hořčice, prosím.', ok: false, why: 'Dopo s nel senso di "con" serve lo strumentale: hořčicí.' },
      { t: 'Bez hořčice, prosím.', ok: false, why: 'Grammatica giusta, ma significa "senza senape".' }
    ]
  },
  buf3: {
    place: 'Bufet', hour: 12, time: '12:42', who: 'Prodavač',
    say: 'Šedesát korun.', it: 'Sessanta corone.',
    task: 'Quanto paghi?',
    choices: [
      { t: '60 corone', plain: true, ok: true, why: 'šedesát = sessanta. Attenzione a šestnáct, sedici.', next: 'after', pay: 60 },
      { t: '16 corone', plain: true, ok: false, why: 'Sedici si dice šestnáct.' },
      { t: '600 corone', plain: true, ok: false, why: 'Seicento si dice šest set.' }
    ]
  },

  after: {
    place: 'Na ulici', hour: 15, time: '15:00', who: 'Il tuo programma',
    say: 'Je odpoledne. Co teď?', it: 'È pomeriggio. E adesso?',
    task: 'Come passi il pomeriggio?', route: true,
    choices: [
      { t: 'Bolí mě hlava, jdu do lékárny.', tr: 'Mi fa male la testa, vado in farmacia.', next: 'lek1', set: { afternoon: 'lékárna' } },
      { t: 'Koupím si suvenýr.', tr: 'Mi compro un souvenir.', next: 'sou1', set: { afternoon: 'suvenýr' } }
    ]
  },
  lek1: {
    place: 'Lékárna', hour: 15, time: '15:15', who: 'Lékárnice',
    say: 'Dobrý den, co vás trápí?', it: 'Buongiorno, che disturbo ha?',
    task: 'Dì che ti fa male la testa.',
    choices: [
      { t: 'Bolí mě hlava.', tr: 'Mi fa male la testa.', ok: true, why: 'Il soggetto è hlava, la parte che fa male. Mě è la persona.', next: 'lek2' },
      { t: 'Bolím hlavu.', ok: false, why: 'Bolím vorrebbe dire "io faccio male". Il soggetto è hlava: bolí mě hlava.' },
      { t: 'Mám hlavu.', ok: false, why: 'Hai detto "ho una testa". Vero, ma non aiuta.' }
    ]
  },
  lek2: {
    place: 'Lékárna', hour: 15, time: '15:17', who: 'Lékárnice',
    say: 'Tady máte prášky. Berte je po jídle.', it: 'Ecco le pastiglie. Le prenda dopo mangiato.',
    task: 'Quando devi prendere le pastiglie?',
    choices: [
      { t: 'Dopo mangiato', plain: true, ok: true, why: 'po + locativo: po jídle, "dopo il pasto".', next: 'eva1', pay: 120, mood: 1 },
      { t: 'Prima di mangiare', plain: true, ok: false, why: 'Prima di mangiare sarebbe před jídlem.' },
      { t: 'Durante la notte', plain: true, ok: false, why: 'Di notte sarebbe v noci. Ha detto po jídle.' }
    ]
  },
  sou1: {
    place: 'Obchod se suvenýry', hour: 15, time: '15:15', who: null,
    task: 'Vedi una bella tazza (hrnek): chiedi quanto costa.',
    choices: [
      { t: 'Kolik stojí tento hrnek?', tr: 'Quanto costa questa tazza?', ok: true, why: 'Kolik stojí…? è la domanda base per il prezzo.', next: 'sou2' },
      { t: 'Kolik stojíte?', ok: false, why: 'Hai chiesto alla commessa "quanto costa lei?".' },
      { t: 'Kde je hrnek?', ok: false, why: 'Hai chiesto dov\'è la tazza, ma ce l\'hai davanti.' }
    ]
  },
  sou2: {
    place: 'Obchod se suvenýry', hour: 15, time: '15:16', who: 'Prodavačka',
    say: 'Sto padesát korun.', it: 'Centocinquanta corone.',
    task: 'La prendi.',
    choices: [
      { t: 'Vezmu si ho.', tr: 'La prendo.', ok: true, why: 'Hrnek è maschile in ceco, quindi ho. In italiano "tazza" è femminile.', next: 'eva1', pay: 150, mood: 1 },
      { t: 'Vezmu si ji.', ok: false, why: 'Ji è femminile, ma hrnek è maschile: ho.' },
      { t: 'Vezmu se ho.', ok: false, why: 'Vzít si vuole si, non se: si prende qualcosa per sé.' }
    ]
  },

  eva1: {
    place: 'Hospoda', hour: 18, time: '18:30', who: 'Eva',
    say: 'Ahoj! Jak se máš?', it: 'Ciao! Come stai?',
    task: 'Eva è un\'amica: rispondi e chiedi come sta.',
    choices: [
      { t: 'Ahoj, mám se dobře, a ty?', tr: 'Ciao, sto bene, e tu?', ok: true, why: 'Con gli amici si dà del tu: ahoj, a ty?', next: 'eva2' },
      { t: 'Dobrý den, paní, jak se máte?', ok: false, why: 'Troppo formale: è un\'amica, si usa ahoj e il tu.' },
      { t: 'Jsem dobře.', ok: false, why: 'Calco dall\'italiano: "sto bene" si dice mám se dobře.' }
    ]
  },
  eva2: {
    place: 'Hospoda', hour: 18, time: '18:35', who: 'Eva',
    say: 'Co jsi dneska {dělal|dělala}?', it: 'Che cosa hai fatto oggi?',
    task: 'Racconta dove sei {stato|stata} stamattina.',
    choices: [
      { t: '{Byl|Byla} jsem na Pražském hradě.', tr: '{Sono stato|Sono stata} al Castello di Praga.', ok: true, when: { morning: 'hrad' }, why: 'být + na + locativo: Pražský hrad diventa Pražském hradě.', next: 'eva3' },
      { t: '{Byl|Byla} jsem v Národním muzeu.', tr: '{Sono stato|Sono stata} al Museo Nazionale.', ok: true, when: { morning: 'muzeum' }, why: 'být + v + locativo: Národní muzeum diventa Národním muzeu.', next: 'eva3' },
      { t: '{Byl|Byla} jsem do muzea.', ok: false, why: 'Do indica movimento. Con být serve il locativo: v muzeu.' },
      { t: '{Byl|Byla} jsem na Měsíci.', ok: false, why: 'Frase corretta, ma vuol dire "sono stato sulla Luna".' }
    ]
  },
  eva3: {
    place: 'Hospoda', hour: 18, time: '18:40', who: 'Eva',
    say: 'A co jsi {měl|měla} k obědu?', it: 'E che cosa hai mangiato a pranzo?',
    task: 'Rispondi con quello che hai mangiato davvero.',
    choices: [
      { t: '{Měl|Měla} jsem guláš s knedlíkem.', tr: 'Ho mangiato gulasch con i canederli.', ok: true, when: { lunch: 'guláš' }, why: 'Mít è il modo normale di dire cosa hai mangiato.', next: 'eva4' },
      { t: '{Měl|Měla} jsem párek v rohlíku.', tr: 'Ho mangiato un hot dog.', ok: true, when: { lunch: 'párek' }, why: 'Mít è il modo normale di dire cosa hai mangiato.', next: 'eva4' },
      { t: 'Mám oběd.', ok: false, why: 'È al presente: "ho il pranzo". Eva chiede del passato.' },
      { t: 'Budu jíst.', ok: false, why: 'È al futuro: "mangerò".' }
    ]
  },
  eva4: {
    place: 'Hospoda', hour: 20, time: '20:30', who: 'Eva',
    say: 'Dáš si ještě jedno pivo?', it: 'Prendi un\'altra birra?',
    task: 'Decidi tu.',
    choices: [
      { t: 'Ano, {rád|ráda}.', tr: 'Sì, volentieri.', ok: true, why: 'Rád per un uomo, ráda per una donna.', next: 'eva5', pay: 60, mood: 1 },
      { t: 'Ne, děkuju, musím jít domů.', tr: 'No, grazie, devo andare a casa.', ok: true, why: 'Musím jít: "devo andare". Domů è "a casa", con il movimento.', next: 'eva5' },
      { t: 'Ne, jsem pivo.', ok: false, why: 'Hai detto "no, sono una birra".' }
    ]
  },
  eva5: {
    place: 'Hospoda', hour: 21, time: '21:00', who: 'Eva',
    say: 'Tak ahoj, měj se hezky!', it: 'Allora ciao, stammi bene!',
    task: 'Salutala.',
    choices: [
      { t: 'Ahoj, ty taky!', tr: 'Ciao, anche tu!', ok: true, why: 'Ahoj si usa anche per salutare quando te ne vai.', next: null },
      { t: 'Na shledanou, pane!', ok: false, why: 'Formale e al maschile: pane vuol dire "signore".' },
      { t: 'Dobré ráno!', ok: false, why: 'Dobré ráno è "buongiorno", di mattina presto.' }
    ]
  }
};

/* Livelli A2-C1: una giornata diversa per ciascuno. Il nodo ha lvl; senza lvl è A1. */
Object.assign(STORY, {
 "a2_1": {
  "lvl": "a2",
  "place": "Trh",
  "hour": 8,
  "time": "8:30",
  "who": "Prodavač",
  "say": "Dobré ráno! Co to bude?",
  "it": "Buongiorno! Che cosa le do?",
  "task": "Ti servono due chili di patate.",
  "choices": [
   {
    "t": "Dvě kila brambor, prosím.",
    "tr": "Due chili di patate, per favore.",
    "ok": true,
    "why": "Dopo una quantità serve il genitivo: brambory diventa brambor.",
    "next": "a2_2"
   },
   {
    "t": "Dvě kila brambory, prosím.",
    "ok": false,
    "why": "Dopo una quantità serve il genitivo plurale: brambor."
   },
   {
    "t": "Dva kila brambor, prosím.",
    "ok": false,
    "why": "Kilo è neutro: si dice dvě kila, non dva."
   }
  ]
 },
 "a2_2": {
  "lvl": "a2",
  "place": "Trh",
  "hour": 8,
  "time": "8:32",
  "who": "Prodavač",
  "say": "Vezměte si i rajčata. Dneska jsou levnější než včera.",
  "it": "Prenda anche i pomodori. Oggi costano meno di ieri.",
  "task": "Com'è il prezzo dei pomodori (rajčata)?",
  "choices": [
   {
    "t": "Oggi costano meno di ieri",
    "plain": true,
    "ok": true,
    "why": "levný = economico, levnější = più economico; než = di.",
    "next": "a2_3"
   },
   {
    "t": "Oggi costano più di ieri",
    "plain": true,
    "ok": false,
    "why": "Più caro sarebbe dražší. Ha detto levnější."
   },
   {
    "t": "Oggi costano come ieri",
    "plain": true,
    "ok": false,
    "why": "Come ieri sarebbe stejně jako včera. Ha detto levnější než."
   }
  ]
 },
 "a2_3": {
  "lvl": "a2",
  "place": "Trh",
  "hour": 8,
  "time": "8:35",
  "who": "Prodavač",
  "say": "To bude sto dvacet korun.",
  "it": "Sono centoventi corone.",
  "payOnExit": 120,
  "task": "Hai solo una banconota da mille: chiedi se puoi pagare con quella.",
  "choices": [
   {
    "t": "Promiňte, nemám drobné. Můžu zaplatit tisícovkou?",
    "tr": "Scusi, non ho spiccioli. Posso pagare con una banconota da mille?",
    "ok": true,
    "why": "Lo strumentale indica il mezzo: tisícovka diventa tisícovkou.",
    "next": "a2_4"
   },
   {
    "t": "Promiňte, nemám drobné. Můžu zaplatit tisícovku?",
    "ok": false,
    "why": "Con l'accusativo sembra che tu voglia pagare mille corone, non con la banconota."
   },
   {
    "t": "Promiňte, nemám drobné. Můžu zaplatit tisícovka?",
    "ok": false,
    "why": "Il nominativo non va bene: serve lo strumentale, tisícovkou."
   }
  ]
 },
 "a2_4": {
  "lvl": "a2",
  "place": "Na ulici",
  "hour": 10,
  "time": "10:00",
  "who": "Il tuo programma",
  "say": "Máš dvě hodiny času. Co uděláš?",
  "it": "Hai due ore di tempo. Che cosa fai?",
  "task": "Che cosa fai adesso?",
  "route": true,
  "choices": [
   {
    "t": "Půjdu na poštu.",
    "tr": "Vado alla posta: devo spedire un pacco.",
    "log": "hai spedito un pacco a Brno,",
    "next": "a2_p1"
   },
   {
    "t": "Půjdu ke kadeřnici.",
    "tr": "Vado dalla parrucchiera: ho i capelli troppo lunghi.",
    "log": "ti sei tagliat{o|a} i capelli,",
    "next": "a2_k1"
   }
  ]
 },
 "a2_p1": {
  "lvl": "a2",
  "place": "Pošta",
  "hour": 10,
  "time": "10:15",
  "who": "Úřednice",
  "say": "Dobrý den, co pro vás můžu udělat?",
  "it": "Buongiorno, che cosa posso fare per lei?",
  "task": "Vuoi spedire un pacco a Brno.",
  "choices": [
   {
    "t": "{Chtěl|Chtěla} bych poslat balík do Brna.",
    "tr": "Vorrei spedire un pacco a Brno.",
    "ok": true,
    "why": "Chtěl bych è il modo gentile. Poslat è perfettivo: lo fai una volta sola. Do + genitivo: do Brna.",
    "next": "a2_p2",
    "pay": 150
   },
   {
    "t": "Chci posílat balík do Brno.",
    "ok": false,
    "why": "Posílat è imperfettivo (azione ripetuta), e dopo do serve il genitivo: Brna."
   },
   {
    "t": "{Chtěl|Chtěla} bych poslat balík na Brno.",
    "ok": false,
    "why": "Per le città si usa do, non na: do Brna."
   }
  ]
 },
 "a2_p2": {
  "lvl": "a2",
  "place": "Pošta",
  "hour": 10,
  "time": "10:20",
  "who": "Úřednice",
  "say": "Balík tam bude zítra, nejpozději v pátek.",
  "it": "Il pacco sarà lì domani, al più tardi venerdì.",
  "task": "Quando arriva il pacco?",
  "choices": [
   {
    "t": "Domani, al più tardi venerdì",
    "plain": true,
    "ok": true,
    "why": "nejpozději = al più tardi: è il superlativo di pozdě.",
    "next": "a2_5"
   },
   {
    "t": "Solo venerdì",
    "plain": true,
    "ok": false,
    "why": "Ha detto prima zítra, domani."
   },
   {
    "t": "Ieri",
    "plain": true,
    "ok": false,
    "why": "Ieri si dice včera. Ha detto zítra, domani."
   }
  ]
 },
 "a2_k1": {
  "lvl": "a2",
  "place": "Kadeřnictví",
  "hour": 10,
  "time": "10:15",
  "who": "Kadeřnice",
  "say": "Dobrý den, tak jak to dnes budeme stříhat?",
  "it": "Buongiorno, allora come tagliamo oggi?",
  "task": "Chiedi di accorciarli solo un po'.",
  "choices": [
   {
    "t": "Jen trochu zkrátit, prosím.",
    "tr": "Solo accorciare un po', per favore.",
    "ok": true,
    "why": "Zkrátit viene da krátký, corto: rendere più corto.",
    "next": "a2_k2"
   },
   {
    "t": "Trochu dlouhé, prosím.",
    "ok": false,
    "why": "Hai detto «un po' lunghi»: non è una richiesta."
   },
   {
    "t": "Jen málo krátit, prosím.",
    "ok": false,
    "why": "Málo vuol dire «poco, troppo poco»: per «un po'» si dice trochu. E serve il perfettivo zkrátit."
   }
  ]
 },
 "a2_k2": {
  "lvl": "a2",
  "place": "Kadeřnictví",
  "hour": 10,
  "time": "10:50",
  "who": "Kadeřnice",
  "say": "A ještě umýt?",
  "it": "E anche lavarli?",
  "task": "Prima di pagare, chiedi quanto costerà.",
  "choices": [
   {
    "t": "Ano, prosím. Kolik to bude stát?",
    "tr": "Sì, grazie. Quanto costerà?",
    "ok": true,
    "why": "Bude stát: futuro di stát con budu + infinito.",
    "next": "a2_5",
    "pay": 400
   },
   {
    "t": "Ano, prosím. Kolik to stálo?",
    "ok": false,
    "why": "Stálo è al passato: «quanto è costato»."
   },
   {
    "t": "Ano, prosím. Kolik stojíte?",
    "ok": false,
    "why": "Hai chiesto alla parrucchiera quanto costa lei."
   }
  ]
 },
 "a2_5": {
  "lvl": "a2",
  "place": "Telefonát",
  "hour": 12,
  "time": "12:00",
  "who": "Recepční",
  "say": "Zubní ordinace, dobrý den.",
  "it": "Studio dentistico, buongiorno.",
  "task": "Ti fa male un dente: prendi un appuntamento per una visita.",
  "choices": [
   {
    "t": "Dobrý den, {chtěl|chtěla} bych se objednat na prohlídku.",
    "tr": "Buongiorno, vorrei prendere un appuntamento per una visita.",
    "ok": true,
    "why": "Objednat se na + accusativo: prendere un appuntamento.",
    "next": "a2_6"
   },
   {
    "t": "Dobrý den, {chtěl|chtěla} bych objednat zub.",
    "ok": false,
    "why": "Sembra che tu voglia ordinare un dente, come al ristorante."
   },
   {
    "t": "Dobrý den, {chtěl|chtěla} bych se objednat k prohlídka.",
    "ok": false,
    "why": "Dopo objednat se si usa na + accusativo: na prohlídku."
   }
  ]
 },
 "a2_6": {
  "lvl": "a2",
  "place": "Telefonát",
  "hour": 12,
  "time": "12:02",
  "who": "Recepční",
  "say": "Můžete ve čtvrtek ve tři?",
  "it": "Può giovedì alle tre?",
  "task": "Giovedì lavori: spiegalo e proponi venerdì.",
  "choices": [
   {
    "t": "Ve čtvrtek nemůžu, protože pracuju. Můžu až v pátek.",
    "tr": "Giovedì non posso perché lavoro. Posso solo venerdì.",
    "ok": true,
    "why": "Až = non prima di: až v pátek, solo venerdì. E ve čtvrtek prende la e, perché v davanti a čt è difficile da dire.",
    "next": "a2_7"
   },
   {
    "t": "Ve čtvrtek nemůžu, protože jsem {pracoval|pracovala}. Můžu až v pátek.",
    "ok": false,
    "why": "Il lavoro di giovedì è nel futuro: non puoi usare il passato."
   },
   {
    "t": "V pátek nemůžu, protože pracuju. Můžu až ve čtvrtek.",
    "ok": false,
    "why": "Hai invertito i giorni: è giovedì che lavori."
   }
  ]
 },
 "a2_7": {
  "lvl": "a2",
  "place": "Na ulici",
  "hour": 17,
  "time": "17:00",
  "who": "Tomáš",
  "say": "Ahoj! Půjdeme večer do kina, nebo přijdeš k nám na večeři?",
  "it": "Ciao! Andiamo al cinema stasera, o vieni da noi a cena?",
  "task": "Che cosa preferisci?",
  "route": true,
  "choices": [
   {
    "t": "Půjdeme do kina.",
    "tr": "Andiamo al cinema.",
    "log": "poi sei andat{o|a} al cinema con Tomáš.",
    "next": "a2_c1"
   },
   {
    "t": "Přijdu k vám na večeři.",
    "tr": "Vengo da voi a cena.",
    "log": "poi hai cenato da Tomáš.",
    "next": "a2_v1"
   }
  ]
 },
 "a2_c1": {
  "lvl": "a2",
  "place": "Kino",
  "hour": 19,
  "time": "19:30",
  "who": "Pokladní",
  "say": "Dobrý večer, na kolik hodin?",
  "it": "Buonasera, per che ora?",
  "task": "Compra due biglietti per le otto.",
  "choices": [
   {
    "t": "Dva lístky na osmou, prosím.",
    "tr": "Due biglietti per le otto, per favore.",
    "ok": true,
    "why": "Lístek è maschile: dva lístky. Per l'orario di uno spettacolo si usa na + accusativo.",
    "next": "a2_c2",
    "pay": 360
   },
   {
    "t": "Dvě lístky na osmou, prosím.",
    "ok": false,
    "why": "Dvě è per femminili e neutri. Lístek è maschile: dva."
   },
   {
    "t": "Dva lístky v osmá, prosím.",
    "ok": false,
    "why": "Non è una forma possibile: si dice na osmou."
   }
  ]
 },
 "a2_c2": {
  "lvl": "a2",
  "place": "Kino",
  "hour": 21,
  "time": "21:45",
  "who": "Tomáš",
  "say": "Tak co, jak se ti ten film líbil?",
  "it": "Allora, ti è piaciuto il film?",
  "task": "Rispondi che ti è piaciuto molto.",
  "choices": [
   {
    "t": "Moc se mi líbil.",
    "tr": "Mi è piaciuto molto.",
    "ok": true,
    "why": "Come in italiano: il film piace a me. Mi è il dativo.",
    "next": "a2_8"
   },
   {
    "t": "Moc jsem se {líbil|líbila}.",
    "ok": false,
    "why": "Hai detto che sei tu a essere piaciut{o|a}."
   },
   {
    "t": "Moc mě líbil.",
    "ok": false,
    "why": "Mě è accusativo. Con líbit se serve se mi."
   }
  ]
 },
 "a2_v1": {
  "lvl": "a2",
  "place": "U Tomáše",
  "hour": 19,
  "time": "19:30",
  "who": "Tomáš",
  "say": "Jíš maso? Udělal jsem řízky.",
  "it": "Mangi carne? Ho fatto le cotolette.",
  "task": "Non mangi carne, ma ti piacciono le verdure.",
  "choices": [
   {
    "t": "Nejím maso, ale {rád|ráda} jím zeleninu.",
    "tr": "Non mangio carne, ma mangio volentieri le verdure.",
    "ok": true,
    "why": "Rád + verbo: fare volentieri. Zelenina all'accusativo diventa zeleninu.",
    "next": "a2_v2"
   },
   {
    "t": "Nemám maso, ale mám {rád|ráda} zelenina.",
    "ok": false,
    "why": "Nemám = non ho. E dopo mám rád serve l'accusativo: zeleninu."
   },
   {
    "t": "Nejím maso, ale líbí se mi zelenina.",
    "ok": false,
    "why": "Líbit se è per ciò che vedi. Per il cibo si dice mám rád, chutná mi."
   }
  ]
 },
 "a2_v2": {
  "lvl": "a2",
  "place": "U Tomáše",
  "hour": 20,
  "time": "20:30",
  "who": "Tomáš",
  "say": "Tady máš zeleninu z trouby. Chutná ti?",
  "it": "Ecco le verdure al forno. Ti piacciono?",
  "task": "Di' che sono più buone di quelle del ristorante.",
  "choices": [
   {
    "t": "Je to lepší než v restauraci!",
    "tr": "È meglio che al ristorante!",
    "ok": true,
    "why": "Dobrý ha un comparativo irregolare: lepší. Il secondo termine si introduce con než.",
    "next": "a2_8"
   },
   {
    "t": "Je to dobřejší než v restauraci!",
    "ok": false,
    "why": "Dobřejší non esiste: il comparativo è lepší."
   },
   {
    "t": "Je to lepší jako v restauraci!",
    "ok": false,
    "why": "Dopo il comparativo si usa než, non jako."
   }
  ]
 },
 "a2_8": {
  "lvl": "a2",
  "place": "Cesta domů",
  "hour": 22,
  "time": "22:00",
  "who": "Tomáš",
  "say": "Co budeš dělat o víkendu?",
  "it": "Che cosa farai nel fine settimana?",
  "task": "Di' che andrai in montagna.",
  "choices": [
   {
    "t": "Pojedu na hory.",
    "tr": "Andrò in montagna.",
    "ok": true,
    "why": "I verbi di movimento fanno il futuro con po-: jet diventa pojedu.",
    "next": "a2_9"
   },
   {
    "t": "Budu jet na hory.",
    "ok": false,
    "why": "Con jet non si usa budu: il futuro è pojedu."
   },
   {
    "t": "{Jel|Jela} jsem na hory.",
    "ok": false,
    "why": "È passato: Tomáš chiede del futuro."
   }
  ]
 },
 "a2_9": {
  "lvl": "a2",
  "place": "Cesta domů",
  "hour": 22,
  "time": "22:05",
  "who": "Tomáš",
  "say": "Tak dobrou noc a hezký víkend!",
  "it": "Allora buonanotte e buon fine settimana!",
  "task": "Ricambia l'augurio.",
  "choices": [
   {
    "t": "Děkuju, nápodobně!",
    "tr": "Grazie, altrettanto!",
    "ok": true,
    "why": "Nápodobně: la risposta perfetta a ogni augurio.",
    "next": null
   },
   {
    "t": "Děkuju, dobré ráno!",
    "ok": false,
    "why": "È sera: dobré ráno è il saluto del mattino presto."
   },
   {
    "t": "Prosím, nashle, pane!",
    "ok": false,
    "why": "Tomáš è un amico: niente pane, «signore»."
   }
  ]
 },
 "b1_1": {
  "lvl": "b1",
  "place": "Telefonát",
  "hour": 9,
  "time": "9:00",
  "who": "Pan Novák",
  "say": "Novák, prosím.",
  "it": "Novák, pronto.",
  "task": "Chiami per l'annuncio: chiedi se l'appartamento è ancora libero.",
  "choices": [
   {
    "t": "Dobrý den, volám kvůli inzerátu. Je ten byt ještě volný?",
    "tr": "Buongiorno, chiamo per l'annuncio. L'appartamento è ancora libero?",
    "ok": true,
    "why": "Kvůli vuole il dativo: inzerát diventa inzerátu.",
    "next": "b1_2"
   },
   {
    "t": "Dobrý den, volám kvůli inzerát. Je ten byt ještě volný?",
    "ok": false,
    "why": "Dopo kvůli serve il dativo: inzerátu."
   },
   {
    "t": "Dobrý den, volám pro inzerát. Je ten byt ještě volný?",
    "ok": false,
    "why": "Pro indica lo scopo o il destinatario. Per il motivo si usa kvůli."
   }
  ]
 },
 "b1_2": {
  "lvl": "b1",
  "place": "Telefonát",
  "hour": 9,
  "time": "9:02",
  "who": "Pan Novák",
  "say": "Ano, je. Nájem je patnáct tisíc plus energie a kauce jsou dva nájmy.",
  "it": "Sì, lo è. L'affitto è quindicimila più le utenze, e la cauzione sono due affitti.",
  "task": "Quanto è la cauzione (kauce)?",
  "choices": [
   {
    "t": "Trentamila corone",
    "plain": true,
    "ok": true,
    "why": "Due affitti da quindicimila: dva nájmy = trentamila.",
    "next": "b1_3"
   },
   {
    "t": "Quindicimila corone",
    "plain": true,
    "ok": false,
    "why": "Quello è un solo affitto. La cauzione sono dva nájmy."
   },
   {
    "t": "Duemila corone",
    "plain": true,
    "ok": false,
    "why": "Dva si riferisce agli affitti, non alle migliaia."
   }
  ]
 },
 "b1_3": {
  "lvl": "b1",
  "place": "Prohlídka bytu",
  "hour": 11,
  "time": "11:00",
  "who": "Pan Novák",
  "say": "Tak tady je obývák a kuchyň. Máte nějaké otázky?",
  "it": "Ecco il soggiorno e la cucina. Ha qualche domanda?",
  "task": "Chiedi gentilmente se potresti tenere un gatto.",
  "choices": [
   {
    "t": "{Mohl|Mohla} bych tady mít kočku?",
    "tr": "Potrei tenere qui un gatto?",
    "ok": true,
    "why": "Condizionale: participio + bych. È la forma più gentile per chiedere.",
    "next": "b1_4"
   },
   {
    "t": "Můžu mám tady kočku?",
    "ok": false,
    "why": "Dopo můžu serve l'infinito: mít."
   },
   {
    "t": "Bych {mohl|mohla} tady mít kočku?",
    "ok": false,
    "why": "Bych non può stare al primo posto: va in seconda posizione."
   }
  ]
 },
 "b1_4": {
  "lvl": "b1",
  "place": "Prohlídka bytu",
  "hour": 11,
  "time": "11:30",
  "who": "Il tuo programma",
  "say": "Kočka je v pořádku. Tak co, berete ho?",
  "it": "Il gatto va bene. Allora, lo prende?",
  "task": "Che cosa decidi?",
  "route": true,
  "choices": [
   {
    "t": "Beru ho.",
    "tr": "Lo prendi subito.",
    "log": "hai preso l'appartamento,",
    "next": "b1_a"
   },
   {
    "t": "Ještě si to rozmyslím.",
    "tr": "Ci vuoi pensare ancora.",
    "log": "ti sei pres{o|a} tempo per l'appartamento,",
    "next": "b1_b"
   }
  ]
 },
 "b1_a": {
  "lvl": "b1",
  "place": "Prohlídka bytu",
  "hour": 11,
  "time": "11:32",
  "who": "Pan Novák",
  "say": "Výborně. Smlouvu podepíšeme ve čtvrtek.",
  "it": "Ottimo. Firmiamo il contratto giovedì.",
  "task": "Chiedi che cosa devi portare.",
  "choices": [
   {
    "t": "Co všechno mám přinést?",
    "tr": "Che cosa devo portare?",
    "ok": true,
    "why": "Porti tutto una volta sola: perfettivo, přinést.",
    "next": "b1_5"
   },
   {
    "t": "Co všechno mám přinášet?",
    "ok": false,
    "why": "Přinášet è imperfettivo: suona come un'abitudine, ogni volta."
   },
   {
    "t": "Co všechno musím přinesl?",
    "ok": false,
    "why": "Dopo musím serve l'infinito, non il participio."
   }
  ]
 },
 "b1_b": {
  "lvl": "b1",
  "place": "Prohlídka bytu",
  "hour": 11,
  "time": "11:32",
  "who": "Pan Novák",
  "say": "Dobře, ale ozvěte se do zítřka. Zájemců je víc.",
  "it": "Va bene, ma si faccia sentire entro domani. Gli interessati sono parecchi.",
  "task": "Entro quando devi farti sentire?",
  "choices": [
   {
    "t": "Entro domani",
    "plain": true,
    "ok": true,
    "why": "do + genitivo: do zítřka, entro domani.",
    "next": "b1_5"
   },
   {
    "t": "Fra una settimana",
    "plain": true,
    "ok": false,
    "why": "Fra una settimana sarebbe za týden."
   },
   {
    "t": "Non deve richiamare",
    "plain": true,
    "ok": false,
    "why": "Ozvěte se è un imperativo: si faccia sentire."
   }
  ]
 },
 "b1_5": {
  "lvl": "b1",
  "place": "Firma",
  "hour": 14,
  "time": "14:00",
  "who": "Personalistka",
  "say": "Proč chcete pracovat právě u nás?",
  "it": "Perché vuole lavorare proprio da noi?",
  "task": "Rispondi: ti interessa il loro lavoro e vuoi imparare molto.",
  "choices": [
   {
    "t": "Zajímám se o vaši práci a {chtěl|chtěla} bych se hodně naučit.",
    "tr": "Mi interesso al vostro lavoro e vorrei imparare molto.",
    "ok": true,
    "why": "Zajímat se o + accusativo: interessarsi a qualcosa.",
    "next": "b1_6"
   },
   {
    "t": "Zajímám se na vaši práci a {chtěl|chtěla} bych se hodně naučit.",
    "ok": false,
    "why": "La preposizione giusta è o, non na."
   },
   {
    "t": "Zajímám vaši práci a {chtěl|chtěla} bych se hodně naučit.",
    "ok": false,
    "why": "Senza se significa «sono io interessante per il vostro lavoro»."
   }
  ]
 },
 "b1_6": {
  "lvl": "b1",
  "place": "Firma",
  "hour": 14,
  "time": "14:10",
  "who": "Personalistka",
  "say": "Jaké máte zkušenosti?",
  "it": "Che esperienza ha?",
  "task": "Hai lavorato tre anni in un negozio dove ti occupavi dei clienti.",
  "choices": [
   {
    "t": "Tři roky jsem {pracoval|pracovala} v obchodě, kde jsem se {staral|starala} o zákazníky.",
    "tr": "Ho lavorato tre anni in un negozio, dove mi occupavo dei clienti.",
    "ok": true,
    "why": "Imperfettivo per un'attività durata nel tempo; jsem e se stanno dopo la prima parola.",
    "next": "b1_7"
   },
   {
    "t": "Tři roky jsem {pracoval|pracovala} v obchodě, který jsem se {staral|starala} o zákazníky.",
    "ok": false,
    "why": "Který sostituisce un nome, qui serve kde: un luogo."
   },
   {
    "t": "Tři roky {udělal|udělala} jsem v obchodě a {postaral|postarala} se o zákazníky.",
    "ok": false,
    "why": "Per un'attività di tre anni serve l'imperfettivo: pracoval, staral se."
   }
  ]
 },
 "b1_7": {
  "lvl": "b1",
  "place": "Firma",
  "hour": 14,
  "time": "14:25",
  "who": "Personalistka",
  "say": "Kdybychom vám to místo nabídli, kdy byste {mohl|mohla} nastoupit?",
  "it": "Se le offrissimo il posto, quando potrebbe iniziare?",
  "task": "Potresti iniziare il primo marzo.",
  "choices": [
   {
    "t": "{Mohl|Mohla} bych nastoupit prvního března.",
    "tr": "Potrei iniziare il primo marzo.",
    "ok": true,
    "why": "Le date vogliono il genitivo: prvního března.",
    "next": "b1_8"
   },
   {
    "t": "{Mohl|Mohla} bych nastoupit první březen.",
    "ok": false,
    "why": "Nelle date si usa il genitivo: prvního března."
   },
   {
    "t": "Kdybych budu moct, nastoupím prvního března.",
    "ok": false,
    "why": "Dopo kdybych non si usa il futuro, ma il participio: kdybych mohl."
   }
  ]
 },
 "b1_8": {
  "lvl": "b1",
  "place": "Na ulici",
  "hour": 15,
  "time": "15:30",
  "who": "Il tuo programma",
  "say": "Pohovor skončil. Co teď?",
  "it": "Il colloquio è finito. E adesso?",
  "task": "Che cosa fai?",
  "route": true,
  "choices": [
   {
    "t": "Půjdu reklamovat boty.",
    "tr": "Vai a restituire le scarpe rotte.",
    "log": "hai fatto il reclamo per le scarpe",
    "next": "b1_r1"
   },
   {
    "t": "Půjdu k doktorce.",
    "tr": "Vai dalla dottoressa: ti fa male la gola.",
    "log": "sei andat{o|a} dalla dottoressa",
    "next": "b1_l1"
   }
  ]
 },
 "b1_r1": {
  "lvl": "b1",
  "place": "Obchod s obuví",
  "hour": 16,
  "time": "16:00",
  "who": "Prodavač",
  "say": "Dobrý den, s čím vám můžu pomoct?",
  "it": "Buongiorno, in che cosa posso aiutarla?",
  "task": "Le scarpe comprate la settimana scorsa si sono rotte: vuoi fare reclamo.",
  "choices": [
   {
    "t": "Minulý týden jsem si tady {koupil|koupila} boty a už se rozbily. {Chtěl|Chtěla} bych je reklamovat.",
    "tr": "La settimana scorsa ho comprato qui delle scarpe e si sono già rotte. Vorrei fare reclamo.",
    "ok": true,
    "why": "Boty è plurale: il verbo prende -y (rozbily) e il pronome è je.",
    "next": "b1_r2"
   },
   {
    "t": "Minulý týden jsem si tady {kupoval|kupovala} boty a už se rozbil. {Chtěl|Chtěla} bych ho reklamovat.",
    "ok": false,
    "why": "L'acquisto è concluso: koupil. E boty è plurale, non singolare."
   },
   {
    "t": "Minulý týden jsem si tady {koupil|koupila} boty a už je rozbily. {Chtěl|Chtěla} bych se reklamovat.",
    "ok": false,
    "why": "Rozbít se è riflessivo qui, e reklamovat non vuole se."
   }
  ]
 },
 "b1_r2": {
  "lvl": "b1",
  "place": "Obchod s obuví",
  "hour": 16,
  "time": "16:05",
  "who": "Prodavač",
  "say": "Máte účtenku?",
  "it": "Ha lo scontrino?",
  "task": "Lo scontrino l'hai perso, ma hai l'estratto conto.",
  "choices": [
   {
    "t": "Bohužel jsem ji {ztratil|ztratila}, ale mám výpis z účtu.",
    "tr": "Purtroppo l'ho perso, ma ho l'estratto conto.",
    "ok": true,
    "why": "Účtenka è femminile: il pronome è ji.",
    "next": "b1_9"
   },
   {
    "t": "Bohužel jsem ho {ztratil|ztratila}, ale mám výpis z účtu.",
    "ok": false,
    "why": "Ho è maschile. Účtenka è femminile: ji."
   },
   {
    "t": "Bohužel {ztratil|ztratila} jsem ji, ale mám výpis z účtu.",
    "ok": false,
    "why": "Jsem deve stare in seconda posizione: bohužel jsem ji ztratil."
   }
  ]
 },
 "b1_l1": {
  "lvl": "b1",
  "place": "Ordinace",
  "hour": 16,
  "time": "16:00",
  "who": "Doktorka",
  "say": "Dobrý den, co vás trápí?",
  "it": "Buongiorno, che disturbo ha?",
  "task": "Da tre giorni ti fa male la gola e hai la febbre.",
  "choices": [
   {
    "t": "Už tři dny mě bolí v krku a mám horečku.",
    "tr": "Da tre giorni mi fa male la gola e ho la febbre.",
    "ok": true,
    "why": "Bolí mě v krku è l'espressione fissa. Už tři dny usa il presente: l'azione continua.",
    "next": "b1_l2"
   },
   {
    "t": "Před tři dny mě bolí v krku a mám horečku.",
    "ok": false,
    "why": "Před vuole lo strumentale (před třemi dny) e vuol dire «tre giorni fa»."
   },
   {
    "t": "Už tři dny jsem {bolel|bolela} krk a mám horečku.",
    "ok": false,
    "why": "Il soggetto non sei tu: è la parte del corpo che fa male."
   }
  ]
 },
 "b1_l2": {
  "lvl": "b1",
  "place": "Ordinace",
  "hour": 16,
  "time": "16:15",
  "who": "Doktorka",
  "say": "Napíšu vám recept. Kdyby se to do pátku nezlepšilo, přijďte znovu.",
  "it": "Le scrivo una ricetta. Se entro venerdì non migliorasse, torni.",
  "task": "Che cosa devi fare se venerdì non stai meglio?",
  "choices": [
   {
    "t": "Tornare dalla dottoressa",
    "plain": true,
    "ok": true,
    "why": "Kdyby = se (ipotesi); přijďte znovu = torni.",
    "next": "b1_9"
   },
   {
    "t": "Cambiare ricetta da sol{o|a}",
    "plain": true,
    "ok": false,
    "why": "Non lo ha detto: ha detto přijďte znovu."
   },
   {
    "t": "Aspettare ancora una settimana",
    "plain": true,
    "ok": false,
    "why": "Il termine è do pátku, venerdì."
   }
  ]
 },
 "b1_9": {
  "lvl": "b1",
  "place": "Hospoda",
  "hour": 19,
  "time": "19:00",
  "who": "Eva",
  "say": "Tak co, jak dopadl ten pohovor?",
  "it": "Allora, com'è andato il colloquio?",
  "task": "Di' che secondo te è andata bene, anche se eri nervos{o|a}.",
  "choices": [
   {
    "t": "Myslím, že to dopadlo dobře, i když jsem {byl|byla} nervózní.",
    "tr": "Credo che sia andata bene, anche se ero nervos{o|a}.",
    "ok": true,
    "why": "I když = anche se. Dopo la congiunzione, jsem viene subito.",
    "next": "b1_10"
   },
   {
    "t": "Myslím, že to dopadlo dobře, i když {byl|byla} jsem nervózní.",
    "ok": false,
    "why": "Jsem sta subito dopo la congiunzione: i když jsem byl."
   },
   {
    "t": "Myslím, že to dopadlo dobře, protože jsem {byl|byla} nervózní.",
    "ok": false,
    "why": "Protože dà il motivo: come se fosse andata bene grazie al nervosismo."
   }
  ]
 },
 "b1_10": {
  "lvl": "b1",
  "place": "Hospoda",
  "hour": 20,
  "time": "20:00",
  "who": "Eva",
  "say": "Kdybys {měl|měla} víc času, co bys {dělal|dělala}?",
  "it": "Se avessi più tempo, che cosa faresti?",
  "task": "Rispondi: se avessi più tempo, studieresti di più il ceco.",
  "choices": [
   {
    "t": "Kdybych {měl|měla} víc času, {učil|učila} bych se víc česky.",
    "tr": "Se avessi più tempo, studierei di più il ceco.",
    "ok": true,
    "why": "Kdybych + participio, poi condizionale: ipotesi irreale.",
    "next": null
   },
   {
    "t": "Když budu mít víc času, {učil|učila} bych se víc česky.",
    "ok": false,
    "why": "Když budu è una condizione reale: non si combina con il condizionale."
   },
   {
    "t": "Kdybych mám víc času, učím se víc česky.",
    "ok": false,
    "why": "Dopo kdybych non si usa il presente, ma il participio: měl."
   }
  ]
 },
 "b2_1": {
  "lvl": "b2",
  "place": "Odbor azylové a migrační politiky",
  "hour": 8,
  "time": "8:30",
  "who": "Úředník",
  "say": "Dobrý den, s čím přicházíte?",
  "it": "Buongiorno, per che cosa viene?",
  "task": "Sei qui per chiedere la proroga del permesso di soggiorno.",
  "choices": [
   {
    "t": "{Přišel|Přišla} jsem podat žádost o prodloužení povolení k pobytu.",
    "tr": "Sono venut{o|a} a presentare la domanda di proroga del permesso di soggiorno.",
    "ok": true,
    "why": "Collocazioni fisse: podat žádost, žádost o + accusativo, povolení k + dativo.",
    "next": "b2_2"
   },
   {
    "t": "{Přišel|Přišla} jsem podat žádost na prodloužení povolení pro pobyt.",
    "ok": false,
    "why": "Le preposizioni sono sbagliate: žádost o, povolení k."
   },
   {
    "t": "{Přišel|Přišla} jsem dát žádanku na delší pobyt.",
    "ok": false,
    "why": "Žádanka è un modulo interno e dát è troppo generico: in ufficio si dice podat žádost."
   }
  ]
 },
 "b2_2": {
  "lvl": "b2",
  "place": "Odbor azylové a migrační politiky",
  "hour": 8,
  "time": "8:40",
  "who": "Úředník",
  "say": "Bohužel vám chybí doklad o zajištění ubytování, který nesmí být starší než devadesát dnů.",
  "it": "Purtroppo le manca il documento sull'alloggio, che non può avere più di novanta giorni.",
  "task": "Qual è il problema?",
  "choices": [
   {
    "t": "Manca un documento recente sull'alloggio",
    "plain": true,
    "ok": true,
    "why": "Chybí vám = le manca; nesmí být starší = non può essere più vecchio.",
    "next": "b2_3"
   },
   {
    "t": "Deve tornare fra novanta giorni",
    "plain": true,
    "ok": false,
    "why": "I novanta giorni sono l'età massima del documento."
   },
   {
    "t": "Il permesso è già scaduto",
    "plain": true,
    "ok": false,
    "why": "Non ha parlato di scadenza del permesso: manca un doklad."
   }
  ]
 },
 "b2_3": {
  "lvl": "b2",
  "place": "Odbor azylové a migrační politiky",
  "hour": 8,
  "time": "8:42",
  "who": "Úředník",
  "say": "Bez toho žádost nemůžu přijmout.",
  "it": "Senza quello non posso accettare la domanda.",
  "task": "Chiedi con tatto se puoi consegnarlo in un secondo momento.",
  "choices": [
   {
    "t": "Bylo by možné doložit ho dodatečně?",
    "tr": "Sarebbe possibile presentarlo in seguito?",
    "ok": true,
    "why": "Bylo by možné: forma impersonale e cortese. Doložit è il verbo degli uffici.",
    "next": "b2_4"
   },
   {
    "t": "Můžu doložím to dodatečně?",
    "ok": false,
    "why": "Dopo můžu serve l'infinito: doložit."
   },
   {
    "t": "Tak to donesu potom, jo?",
    "ok": false,
    "why": "Corretto, ma troppo colloquiale per un ufficio."
   }
  ]
 },
 "b2_4": {
  "lvl": "b2",
  "place": "Odbor azylové a migrační politiky",
  "hour": 8,
  "time": "8:45",
  "who": "Úředník",
  "say": "Ano, ale lhůta je patnáct dnů ode dne doručení výzvy.",
  "it": "Sì, ma il termine è di quindici giorni dal giorno di recapito dell'avviso.",
  "task": "Da quando si contano i quindici giorni?",
  "choices": [
   {
    "t": "Da quando ricevi l'avviso",
    "plain": true,
    "ok": true,
    "why": "Doručení = recapito; výzva = invito ufficiale.",
    "next": "b2_5"
   },
   {
    "t": "Da oggi",
    "plain": true,
    "ok": false,
    "why": "Ha detto ode dne doručení, non ode dneška."
   },
   {
    "t": "Dalla scadenza del permesso",
    "plain": true,
    "ok": false,
    "why": "Non ha parlato di scadenza: il riferimento è doručení."
   }
  ]
 },
 "b2_5": {
  "lvl": "b2",
  "place": "Na ulici",
  "hour": 10,
  "time": "10:00",
  "who": "Il tuo programma",
  "say": "Dopoledne máš ještě dvě věci. Která je důležitější?",
  "it": "In mattinata hai ancora due cose. Quale è più importante?",
  "task": "Dove vai?",
  "route": true,
  "choices": [
   {
    "t": "Do banky.",
    "tr": "In banca: ti hanno addebitato due volte la stessa somma.",
    "log": "in banca hai contestato un addebito",
    "next": "b2_b1"
   },
   {
    "t": "Do práce na poradu.",
    "tr": "In ufficio: il progetto è in ritardo.",
    "log": "in riunione hai difeso la tua proposta",
    "next": "b2_p1"
   }
  ]
 },
 "b2_b1": {
  "lvl": "b2",
  "place": "Banka",
  "hour": 10,
  "time": "10:30",
  "who": "Bankéřka",
  "say": "Dobrý den, jak vám můžu pomoct?",
  "it": "Buongiorno, come posso aiutarla?",
  "task": "Spiega il problema e chiedi la restituzione.",
  "choices": [
   {
    "t": "Z mého účtu byla dvakrát stržena stejná částka. Žádám o její vrácení.",
    "tr": "Dal mio conto è stata addebitata due volte la stessa somma. Ne chiedo la restituzione.",
    "ok": true,
    "why": "Passivo: byla stržena concorda con částka, femminile. Tipico del linguaggio formale.",
    "next": "b2_b2"
   },
   {
    "t": "Z mého účtu byl dvakrát stržen stejná částka. Žádám o její vrácení.",
    "ok": false,
    "why": "Il participio deve concordare con částka: byla stržena."
   },
   {
    "t": "Můj účet byl dvakrát stržen stejnou částkou. Žádám o její vrácení.",
    "ok": false,
    "why": "Non si addebita il conto, ma una somma dal conto: z účtu."
   }
  ]
 },
 "b2_b2": {
  "lvl": "b2",
  "place": "Banka",
  "hour": 10,
  "time": "10:40",
  "who": "Bankéřka",
  "say": "Reklamaci musíme prověřit. Vyřízení může trvat až třicet dnů.",
  "it": "Dobbiamo verificare il reclamo. La pratica può durare fino a trenta giorni.",
  "task": "Va bene, ma vuoi che te lo confermino per iscritto.",
  "choices": [
   {
    "t": "Rozumím. Chtěl{|a} bych, abyste mi to potvrdili písemně.",
    "tr": "Capisco. Vorrei che me lo confermaste per iscritto.",
    "ok": true,
    "why": "Abyste è una forma unica: aby + ste.",
    "next": "b2_6"
   },
   {
    "t": "Rozumím. Chtěl{|a} bych, aby jste mi to potvrdili písemně.",
    "ok": false,
    "why": "Errore classico, anche dei cechi: si scrive abyste, mai aby jste."
   },
   {
    "t": "Rozumím. Chtěl{|a} bych, že mi to potvrdíte písemně.",
    "ok": false,
    "why": "Dopo chtít con un'altra persona si usa aby, non že."
   }
  ]
 },
 "b2_p1": {
  "lvl": "b2",
  "place": "Kancelář",
  "hour": 10,
  "time": "10:30",
  "who": "Šéfová",
  "say": "Projekt se zpožďuje. Co navrhujete?",
  "it": "Il progetto è in ritardo. Che cosa propone?",
  "task": "Proponi di spostare la scadenza, perché il team riesca a testare tutto.",
  "choices": [
   {
    "t": "Navrhoval{|a} bych posunout termín, aby tým stihl všechno otestovat.",
    "tr": "Proporrei di spostare la scadenza, perché il team riesca a testare tutto.",
    "ok": true,
    "why": "Aby + participio esprime lo scopo; soggetto diverso: aby tým stihl.",
    "next": "b2_p2"
   },
   {
    "t": "Navrhoval{|a} bych posunout termín, abych tým stihl všechno otestovat.",
    "ok": false,
    "why": "Abych è per io. Il soggetto è tým: aby."
   },
   {
    "t": "Navrhoval{|a} bych posunout termín, aby tým stihne všechno otestovat.",
    "ok": false,
    "why": "Dopo aby si usa il participio, non il futuro: stihl."
   }
  ]
 },
 "b2_p2": {
  "lvl": "b2",
  "place": "Kancelář",
  "hour": 10,
  "time": "10:40",
  "who": "Kolega",
  "say": "S tím nesouhlasím. Klient by to nepřijal.",
  "it": "Non sono d'accordo. Il cliente non lo accetterebbe.",
  "task": "Non sei d'accordo: rispondi con cortesia ma resta sulla tua idea.",
  "choices": [
   {
    "t": "Chápu vaše obavy, přesto si myslím, že je to jediné řešení.",
    "tr": "Capisco le vostre preoccupazioni, tuttavia penso che sia l'unica soluzione.",
    "ok": true,
    "why": "Přesto introduce la contrapposizione: riconosci l'obiezione e confermi la tua idea.",
    "next": "b2_6"
   },
   {
    "t": "Chápu vaše obavy, protože si myslím, že je to jediné řešení.",
    "ok": false,
    "why": "Protože dà una causa: la frase perde senso. Serve un contrasto: přesto."
   },
   {
    "t": "To je blbost. Klient se přizpůsobí.",
    "ok": false,
    "why": "Troppo aggressivo per una riunione: blbost è volgare."
   }
  ]
 },
 "b2_6": {
  "lvl": "b2",
  "place": "Doma",
  "hour": 14,
  "time": "14:00",
  "who": null,
  "task": "Scrivi una e-mail al proprietario, il signor Novák: la caldaia è guasta. Scegli l'inizio.",
  "choices": [
   {
    "t": "Vážený pane Nováku, rád{|a} bych Vás upozornil{|a} na poruchu kotle.",
    "tr": "Egregio signor Novák, vorrei segnalarLe un guasto alla caldaia.",
    "ok": true,
    "why": "Nell'intestazione si usa il vocativo: pane Nováku. Vás maiuscolo è cortesia.",
    "next": "b2_7"
   },
   {
    "t": "Vážený pan Novák, rád{|a} bych Vás upozornil{|a} na poruchu kotle.",
    "ok": false,
    "why": "Nell'intestazione serve il vocativo: Vážený pane Nováku."
   },
   {
    "t": "Ahoj pane Nováku, kotel je v háji.",
    "ok": false,
    "why": "Ahoj e v háji sono da amici, non per un'e-mail formale."
   }
  ]
 },
 "b2_7": {
  "lvl": "b2",
  "place": "Doma",
  "hour": 14,
  "time": "14:10",
  "who": null,
  "task": "Concludi l'e-mail in modo formale.",
  "choices": [
   {
    "t": "Předem děkuji za vyřízení. S pozdravem",
    "tr": "La ringrazio in anticipo. Cordiali saluti",
    "ok": true,
    "why": "Děkuji (non děkuju) nel ceco scritto. S pozdravem è la chiusura standard.",
    "next": "b2_8"
   },
   {
    "t": "Předem děkuju za vyřízení. Čau",
    "ok": false,
    "why": "Čau è da amici, e nello scritto formale si usa děkuji."
   },
   {
    "t": "Předem děkuji vyřízením. S pozdravem",
    "ok": false,
    "why": "Děkovat za + accusativo: za vyřízení."
   }
  ]
 },
 "b2_8": {
  "lvl": "b2",
  "place": "Hospoda",
  "hour": 19,
  "time": "19:00",
  "who": "Petr",
  "say": "Myslíš, že by se auta v centru měla zakázat?",
  "it": "Pensi che le auto in centro dovrebbero essere vietate?",
  "task": "Sei d'accordo solo in parte: dipende dal trasporto pubblico.",
  "choices": [
   {
    "t": "Do jisté míry s tebou souhlasím, ale záleží na tom, jak bude fungovat doprava.",
    "tr": "Fino a un certo punto sono d'accordo con te, ma dipende da come funzionerà il trasporto.",
    "ok": true,
    "why": "Záležet na + locativo: záleží na tom, jak… Do jisté míry attenua l'accordo.",
    "next": "b2_9"
   },
   {
    "t": "Do jisté míry s tebou souhlasím, ale záleží na to, jak bude fungovat doprava.",
    "ok": false,
    "why": "Záležet vuole il locativo: na tom, non na to."
   },
   {
    "t": "V jisté míře tě souhlasím, ale záleží na tom, jak bude fungovat doprava.",
    "ok": false,
    "why": "Si dice do jisté míry e souhlasit s + strumentale: s tebou."
   }
  ]
 },
 "b2_9": {
  "lvl": "b2",
  "place": "Hospoda",
  "hour": 19,
  "time": "19:30",
  "who": "Petr",
  "say": "Kdybych býval věděl, jak drahé je tady parkování, nikdy bych si auto nekoupil.",
  "it": "Se avessi saputo quanto è caro il parcheggio qui, non avrei mai comprato la macchina.",
  "task": "Petr ha comprato la macchina?",
  "choices": [
   {
    "t": "Sì, e se n'è pentito",
    "plain": true,
    "ok": true,
    "why": "Kdybych býval věděl: condizionale passato, parla di un fatto già accaduto.",
    "next": "b2_10"
   },
   {
    "t": "No, non l'ha ancora comprata",
    "plain": true,
    "ok": false,
    "why": "Býval věděl indica il passato: ormai l'ha comprata."
   },
   {
    "t": "Sì, e ne è contento",
    "plain": true,
    "ok": false,
    "why": "Nikdy bych si nekoupil: è un rimpianto."
   }
  ]
 },
 "b2_10": {
  "lvl": "b2",
  "place": "Hospoda",
  "hour": 20,
  "time": "20:00",
  "who": "Petr",
  "say": "Tak co mám dělat?",
  "it": "E allora che cosa devo fare?",
  "task": "Consiglialo: al suo posto, la venderesti.",
  "choices": [
   {
    "t": "Na tvém místě bych ho {prodal|prodala}.",
    "tr": "Al posto tuo la venderei.",
    "ok": true,
    "why": "Na tvém místě + condizionale: l'espressione del consiglio.",
    "next": null
   },
   {
    "t": "V tvém místě bych ho {prodal|prodala}.",
    "ok": false,
    "why": "L'espressione fissa usa na: na tvém místě."
   },
   {
    "t": "Na tvém místě ho prodám.",
    "ok": false,
    "why": "Serve il condizionale: non sei davvero al suo posto."
   }
  ]
 },
 "c1_1": {
  "lvl": "c1",
  "place": "Český rozhlas",
  "hour": 9,
  "time": "9:00",
  "who": "Moderátorka",
  "say": "Vítejte ve studiu. Žijete v Česku deset let. Co vás tu nejvíc překvapilo?",
  "it": "Benvenut{o|a} in studio. Vive in Cechia da dieci anni. Che cosa l'ha sorpres{o|a} di più?",
  "task": "Rispondi con un registro curato: ti ha colpito quanto qui si tenga alla privacy.",
  "choices": [
   {
    "t": "Nejvíc mě překvapilo, jak moc si tu lidé cení soukromí.",
    "tr": "Mi ha sorpres{o|a} soprattutto quanto qui le persone tengano alla privacy.",
    "ok": true,
    "why": "Cenit si + genitivo: soukromí (uguale nella forma, ma è genitivo).",
    "next": "c1_2"
   },
   {
    "t": "Nejvíc mě překvapilo, jak moc si tu lidé cení soukromím.",
    "ok": false,
    "why": "Cenit si non vuole lo strumentale, ma il genitivo: soukromí."
   },
   {
    "t": "Nejvíc mě překvapilo, jak moc tu lidé cení si soukromí.",
    "ok": false,
    "why": "Si deve stare in seconda posizione nella frase: jak moc si tu lidé."
   }
  ]
 },
 "c1_2": {
  "lvl": "c1",
  "place": "Český rozhlas",
  "hour": 9,
  "time": "9:05",
  "who": "Moderátorka",
  "say": "Mnoha cizincům připadá čeština jako španělská vesnice. A vám?",
  "it": "A molti stranieri il ceco sembra arabo. E a lei?",
  "task": "Che cosa significa «španělská vesnice»?",
  "choices": [
   {
    "t": "Una cosa incomprensibile",
    "plain": true,
    "ok": true,
    "why": "Španělská vesnice corrisponde all'italiano «è arabo per me».",
    "next": "c1_3"
   },
   {
    "t": "Un bel posto per le vacanze",
    "plain": true,
    "ok": false,
    "why": "Non si parla di vacanze: è un modo di dire."
   },
   {
    "t": "Una lingua simile allo spagnolo",
    "plain": true,
    "ok": false,
    "why": "La Spagna non c'entra: indica qualcosa di oscuro."
   }
  ]
 },
 "c1_3": {
  "lvl": "c1",
  "place": "Český rozhlas",
  "hour": 9,
  "time": "9:10",
  "who": "Moderátorka",
  "say": "A co česká byrokracie?",
  "it": "E la burocrazia ceca?",
  "task": "Critica con tatto, senza offendere nessuno in diretta.",
  "choices": [
   {
    "t": "Řekl{|a} bych, že by se v tomto ohledu ještě leccos dalo zlepšit.",
    "tr": "Direi che sotto questo aspetto si potrebbe ancora migliorare qualcosa.",
    "ok": true,
    "why": "Řekl bych attenua, leccos è vago e dalo by se è impersonale: critica educata.",
    "next": "c1_4"
   },
   {
    "t": "Byrokracie je tady úplně na houby.",
    "ok": false,
    "why": "Na houby è colloquiale, stonato in un'intervista alla radio."
   },
   {
    "t": "Byrokracie je v tomto ohledu velmi zlepšitelná.",
    "ok": false,
    "why": "Zlepšitelná è un calco innaturale: nessuno parla così."
   }
  ]
 },
 "c1_4": {
  "lvl": "c1",
  "place": "Na ulici",
  "hour": 11,
  "time": "11:00",
  "who": "Il tuo programma",
  "say": "Odpoledne máš dvě pozvánky. Kam půjdeš?",
  "it": "Per il pomeriggio hai due inviti. Dove vai?",
  "task": "Dove vai?",
  "route": true,
  "choices": [
   {
    "t": "Na schůzi SVJ.",
    "tr": "All'assemblea di condominio: vogliono aumentare il fondo riparazioni.",
    "log": "all'assemblea di condominio hai tenuto testa ai vicini",
    "next": "c1_s1"
   },
   {
    "t": "Na konferenci.",
    "tr": "Al convegno: presenti una ricerca.",
    "log": "al convegno hai difeso la tua ricerca",
    "next": "c1_k1"
   }
  ]
 },
 "c1_s1": {
  "lvl": "c1",
  "place": "Schůze SVJ",
  "hour": 15,
  "time": "15:00",
  "who": "Předseda",
  "say": "Navrhuji, abychom příspěvek do fondu oprav zvýšili o třetinu.",
  "it": "Propongo di aumentare di un terzo il contributo al fondo riparazioni.",
  "task": "Obietta formalmente: l'aumento peserebbe troppo su molti proprietari.",
  "choices": [
   {
    "t": "Dovolte mi namítnout, že by takové zvýšení řadu vlastníků neúměrně zatížilo.",
    "tr": "Mi permetta di obiettare che un simile aumento graverebbe in modo sproporzionato su molti proprietari.",
    "ok": true,
    "why": "Řada + genitivo plurale all'accusativo: řadu vlastníků. Neúměrně è il termine giusto per il registro.",
    "next": "c1_s2"
   },
   {
    "t": "Dovolte mi namítnout, že by takové zvýšení řada vlastníků neúměrně zatížilo.",
    "ok": false,
    "why": "Řada è l'oggetto del verbo: accusativo, řadu."
   },
   {
    "t": "Dovolte mi namítnout, že to zvýšení je fakt úplně blbý.",
    "ok": false,
    "why": "Inizio formale e fine da pub: il registro stride."
   }
  ]
 },
 "c1_s2": {
  "lvl": "c1",
  "place": "Schůze SVJ",
  "hour": 15,
  "time": "15:20",
  "who": "Sousedka",
  "say": "No jo, to se vám to mluví, když bydlíte v přízemí!",
  "it": "Eh già, facile parlare per lei, che abita al pianterreno!",
  "task": "Che cosa vuol dire la vicina?",
  "choices": [
   {
    "t": "Per te è facile parlare",
    "plain": true,
    "ok": true,
    "why": "To se vám to mluví: costruzione ironica, «facile per lei».",
    "next": "c1_s3"
   },
   {
    "t": "Parli molto bene",
    "plain": true,
    "ok": false,
    "why": "Non è un complimento: il tono è ironico."
   },
   {
    "t": "Stai parlando troppo piano",
    "plain": true,
    "ok": false,
    "why": "Non parla del volume: se vám to mluví è ironia."
   }
  ]
 },
 "c1_s3": {
  "lvl": "c1",
  "place": "Schůze SVJ",
  "hour": 15,
  "time": "15:22",
  "who": "Předseda",
  "say": "Prosím, klid. Chcete na to reagovat?",
  "it": "Per favore, calma. Vuole rispondere?",
  "task": "Riporta la discussione sul punto, senza alzare i toni.",
  "choices": [
   {
    "t": "Nechme osobní narážky stranou a držme se věci.",
    "tr": "Lasciamo da parte le allusioni personali e atteniamoci ai fatti.",
    "ok": true,
    "why": "Držet se věci = restare in tema. La prima persona plurale coinvolge tutti.",
    "next": "c1_5"
   },
   {
    "t": "Nechme osobní narážky stranou a mluvme od věci.",
    "ok": false,
    "why": "Od věci significa «a sproposito»: l'esatto contrario."
   },
   {
    "t": "Do toho vám nic není, a basta.",
    "ok": false,
    "why": "Alza i toni invece di calmarli."
   }
  ]
 },
 "c1_k1": {
  "lvl": "c1",
  "place": "Konference",
  "hour": 15,
  "time": "15:00",
  "who": "Panelistka",
  "say": "Nemyslíte, že jsou vaše závěry poněkud unáhlené?",
  "it": "Non pensa che le sue conclusioni siano un po' affrettate?",
  "task": "Ammetti il limite, ma difendi il risultato.",
  "choices": [
   {
    "t": "Připouštím, že vzorek byl omezený, nicméně výsledky ukazují jasný trend.",
    "tr": "Ammetto che il campione era limitato, tuttavia i risultati mostrano una tendenza chiara.",
    "ok": true,
    "why": "Připouštím… nicméně: concedi e poi ti opponi. È la struttura classica della replica.",
    "next": "c1_k2"
   },
   {
    "t": "Připouštím, že vzorek byl omezený, jelikož výsledky ukazují jasný trend.",
    "ok": false,
    "why": "Jelikož dà una causa: qui serve un contrasto, nicméně."
   },
   {
    "t": "Připouštím, že vzorek byl omezený, tudíž výsledky ukazují jasný trend.",
    "ok": false,
    "why": "Tudíž significa «quindi»: il legame logico è sbagliato."
   }
  ]
 },
 "c1_k2": {
  "lvl": "c1",
  "place": "Konference",
  "hour": 15,
  "time": "15:20",
  "who": "Moderátor",
  "say": "Takže to byl z vaší strany tak trochu výstřel do tmy?",
  "it": "Quindi da parte sua è stato un po' un colpo alla cieca?",
  "task": "Che cosa vuol dire il moderatore?",
  "choices": [
   {
    "t": "Un tentativo alla cieca",
    "plain": true,
    "ok": true,
    "why": "Výstřel do tmy: agire senza sapere se funzionerà.",
    "next": "c1_5"
   },
   {
    "t": "Un grande successo",
    "plain": true,
    "ok": false,
    "why": "È il contrario di una cosa sicura, non un successo."
   },
   {
    "t": "Un esperimento fatto di notte",
    "plain": true,
    "ok": false,
    "why": "È in senso figurato: la notte non c'entra."
   }
  ]
 },
 "c1_5": {
  "lvl": "c1",
  "place": "Zpráva od Hany",
  "hour": 18,
  "time": "18:00",
  "who": "Hana",
  "say": "Čau, dneska jsem fakt vyřízená, nikam se mi nechce.",
  "it": "Ciao, oggi sono proprio distrutta, non ho voglia di andare da nessuna parte.",
  "task": "Com'è Hana stasera?",
  "choices": [
   {
    "t": "Distrutta dalla stanchezza",
    "plain": true,
    "ok": true,
    "why": "Vyřízený in senso colloquiale: stremato.",
    "next": "c1_6"
   },
   {
    "t": "Ha sbrigato tutto",
    "plain": true,
    "ok": false,
    "why": "Falsa pista: vyřídit è sbrigare, ma detto di una persona vuol dire stremata."
   },
   {
    "t": "È arrabbiata",
    "plain": true,
    "ok": false,
    "why": "Arrabbiata si dice naštvaná."
   }
  ]
 },
 "c1_6": {
  "lvl": "c1",
  "place": "Zpráva od Hany",
  "hour": 18,
  "time": "18:05",
  "who": "Hana",
  "say": "Nikam, fakt. Leda bys mě přemluvil{|a}.",
  "it": "Da nessuna parte, davvero. A meno che tu non mi convinca.",
  "task": "Rispondi in modo amichevole: proponi almeno un caffè.",
  "choices": [
   {
    "t": "To znám. Dáme aspoň kafe, ne?",
    "tr": "Ti capisco. Ci prendiamo almeno un caffè, no?",
    "ok": true,
    "why": "Dáme kafe: parlato naturale, con kafe al posto di káva.",
    "next": "c1_7"
   },
   {
    "t": "Vážená Hano, dovoluji si navrhnout setkání při kávě.",
    "ok": false,
    "why": "Corretto, ma è un'amica: suona come una lettera d'ufficio."
   },
   {
    "t": "Znám to. Dejme káva, ne?",
    "ok": false,
    "why": "Káva dovrebbe essere all'accusativo, e dejme suona strano: dáme kafe."
   }
  ]
 },
 "c1_7": {
  "lvl": "c1",
  "place": "Kavárna",
  "hour": 19,
  "time": "19:00",
  "who": "Hana",
  "say": "Hele, píšu mail šéfovi. Napsala jsem: dělala jsem s těma novejma lidma. To tam takhle nemůžu dát, že?",
  "it": "Senti, scrivo una mail al capo. Ho scritto: ho lavorato con quei nuovi. Così non posso metterlo, vero?",
  "task": "Hana ti chiede di riscriverlo in ceco standard per una mail: «s těma novejma lidma».",
  "choices": [
   {
    "t": "Správně je: s těmi novými lidmi.",
    "tr": "La forma giusta è: s těmi novými lidmi.",
    "ok": true,
    "why": "Nello scritto lo strumentale plurale è -ými, -ími: těmi novými lidmi.",
    "next": "c1_8"
   },
   {
    "t": "Správně je: s těmi novýma lidmi.",
    "ok": false,
    "why": "Forma ibrida: novýma è ancora parlato. Serve novými."
   },
   {
    "t": "Správně je: s těma novými lidma.",
    "ok": false,
    "why": "Těma e lidma sono parlati: servono těmi e lidmi."
   }
  ]
 },
 "c1_8": {
  "lvl": "c1",
  "place": "Kavárna",
  "hour": 20,
  "time": "20:00",
  "who": "Hana",
  "say": "Tak co, myslíš, že to všechno dobře dopadne?",
  "it": "Allora, pensi che andrà tutto bene?",
  "task": "Chiudi con il proverbio giusto: non dire gatto finché non è nel sacco.",
  "choices": [
   {
    "t": "Neříkej hop, dokud nepřeskočíš.",
    "tr": "Non dire gatto se non ce l'hai nel sacco.",
    "ok": true,
    "why": "Il proverbio ha questa forma fissa, con il perfettivo: nepřeskočíš.",
    "next": null
   },
   {
    "t": "Neříkej hop, dokud jsi {nepřeskočil|nepřeskočila}.",
    "ok": false,
    "why": "Il proverbio guarda al futuro: nepřeskočíš, non il passato."
   },
   {
    "t": "Neříkej skok, dokud nepřeskakuješ.",
    "ok": false,
    "why": "Il proverbio dice hop, e serve il perfettivo: nepřeskočíš."
   }
  ]
 }
});

const LEVELS = {
 "a1": {
  "first": "bar1",
  "money": 1000,
  "lead": "Hai mille corone e un giorno intero. Ordina al bar, compra il biglietto, chiedi la strada. Ogni scelta cambia la tua giornata: se sbagli frase nessuno ti capisce e il tuo umore scende."
 },
 "a2": {
  "first": "a2_1",
  "money": 1000,
  "lead": "Abiti a Praga da poco e oggi hai mille commissioni: mercato, posta o parrucchiere, dentista, e la sera con Tomáš. Userai il passato, il futuro e i confronti.",
  "recap": "Una giornata di commissioni:"
 },
 "b1": {
  "first": "b1_1",
  "money": 0,
  "lead": "Cerchi casa, hai un colloquio di lavoro e la sera vedi Eva. Serviranno il condizionale, le frasi con který e kdyby, e l'aspetto giusto del verbo.",
  "recap": "Una giornata importante:"
 },
 "b2": {
  "first": "b2_1",
  "money": 0,
  "lead": "Ufficio stranieri, banca o riunione, una e-mail formale e una discussione al pub. Conta il registro: passivo, frasi con aby, ceco scritto e cortesia nel disaccordo.",
  "recap": "Una giornata di carte e discussioni:"
 },
 "c1": {
  "first": "c1_1",
  "money": 0,
  "lead": "Vivi qui da dieci anni: intervista alla radio, assemblea di condominio o convegno, poi Hana. Modi di dire, sfumature, e il passaggio fra ceco formale e ceco parlato.",
  "recap": "Una giornata da quasi-ceco:"
 }
};

/* Il negozio: sei tu che vendi. Ogni giorno 5 clienti a caso fra 10 (prima quelli mai visti). */
Object.assign(STORY, {
 "ob_open": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Dodavatel",
  "time": "7:30",
  "hour": 7,
  "say": "Dobré ráno! Vezu vám zeleninu. Kam to mám dát?",
  "it": "Buongiorno! Le porto la verdura. Dove la metto?",
  "task": "Digli di metterla nel magazzino (sklad).",
  "choices": [
   {
    "t": "Dejte to prosím do skladu.",
    "tr": "La metta in magazzino, per favore.",
    "ok": true,
    "why": "do + genitivo: sklad diventa skladu. Dejte è l’imperativo di cortesia.",
    "next": "@next"
   },
   {
    "t": "Dejte to prosím ve skladu.",
    "ok": false,
    "why": "Ve skladu indica dove sta una cosa; per il movimento verso un luogo serve do + genitivo."
   },
   {
    "t": "Dej to prosím do sklad.",
    "ok": false,
    "why": "Dopo do serve il genitivo (skladu), e al fornitore si dà del lei: dejte."
   }
  ]
 },
 "ob_c1a": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Paní Dvořáková",
  "cust": "c1",
  "say": "Dobrý den, {pane prodavači|paní prodavačko}! Máte dneska čerstvé rohlíky?",
  "it": "Buongiorno! Oggi ha i panini freschi?",
  "task": "Rispondi di sì: li hanno portati stamattina.",
  "choices": [
   {
    "t": "Ano, přivezli je dneska ráno.",
    "tr": "Sì, li hanno portati stamattina.",
    "ok": true,
    "why": "Přivezli: passato, terza persona plurale, come l’italiano «li hanno portati».",
    "next": "ob_c1b"
   },
   {
    "t": "Ano, přivezli je zítra ráno.",
    "ok": false,
    "why": "Zítra vuol dire «domani»: non va con il passato."
   },
   {
    "t": "Ano, jsou čerstvý.",
    "ok": false,
    "why": "Rohlíky è plurale: l’aggettivo fa čerstvé. Čerstvý è la forma parlata, ma si scrive čerstvé."
   }
  ]
 },
 "ob_c1b": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Paní Dvořáková",
  "cust": "c1",
  "say": "Tak mi dejte šest rohlíků a chleba.",
  "it": "Allora mi dia sei panini e del pane.",
  "task": "Chiedile se vuole il pane intero o metà (půlka).",
  "choices": [
   {
    "t": "Chcete celý chleba, nebo půlku?",
    "tr": "Vuole il pane intero o metà?",
    "ok": true,
    "why": "Půlku: accusativo di půlka, è l’oggetto di chcete.",
    "next": "ob_c1c"
   },
   {
    "t": "Chcete celý chleba, nebo půlka?",
    "ok": false,
    "why": "Dopo chcete serve l’accusativo: půlka diventa půlku."
   },
   {
    "t": "Chcete celou chleba, nebo půlku?",
    "ok": false,
    "why": "Chleba è maschile: celý chleba, non celou."
   }
  ]
 },
 "ob_c1c": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Paní Dvořáková",
  "cust": "c1",
  "say": "Půlku stačí. Kolik to dělá?",
  "it": "Basta la metà. Quanto fa?",
  "task": "Sei panini a 4 corone e mezzo pane a 31: fa 55 corone.",
  "choices": [
   {
    "t": "Padesát pět korun.",
    "tr": "Cinquantacinque corone.",
    "ok": true,
    "why": "Da cinque in su si usa korun, il genitivo plurale.",
    "next": "@next",
    "earn": 55,
    "log": "La signora Dvořáková ha comprato panini e mezzo pane."
   },
   {
    "t": "Padesát pět koruny.",
    "ok": false,
    "why": "Koruny si usa solo con 2, 3 e 4. Con 55: korun."
   },
   {
    "t": "Padesát pět korunu.",
    "ok": false,
    "why": "Korunu è accusativo singolare («una corona»): con 55 serve korun."
   }
  ]
 },
 "ob_c2a": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Student",
  "cust": "c2",
  "say": "Čau! Máš banány?",
  "it": "Ciao! Hai banane?",
  "task": "Dagli del tu anche tu: sì, sono là accanto alle mele.",
  "choices": [
   {
    "t": "Jo, jsou tamhle vedle jablek.",
    "tr": "Sì, sono là accanto alle mele.",
    "ok": true,
    "why": "vedle + genitivo: jablka diventa jablek.",
    "next": "ob_c2b"
   },
   {
    "t": "Jo, jsou tamhle vedle jablka.",
    "ok": false,
    "why": "Vedle vuole il genitivo plurale: jablek."
   },
   {
    "t": "Jo, jsou tamhle vedle jablkách.",
    "ok": false,
    "why": "Jablkách è locativo (v jablkách): vedle vuole il genitivo, jablek."
   }
  ]
 },
 "ob_c2b": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Student",
  "cust": "c2",
  "say": "Super. A kolik stojí kilo?",
  "it": "Super. E quanto costa al chilo?",
  "task": "Costano 39 corone al chilo.",
  "choices": [
   {
    "t": "Třicet devět korun za kilo.",
    "tr": "Trentanove corone al chilo.",
    "ok": true,
    "why": "Per il prezzo unitario si usa za + accusativo: za kilo, za kus.",
    "next": "ob_c2c"
   },
   {
    "t": "Třicet devět korun na kilo.",
    "ok": false,
    "why": "Per il prezzo si dice za kilo: «per un chilo»."
   },
   {
    "t": "Třicet devět koruny za kilo.",
    "ok": false,
    "why": "Con 39 si usa korun: koruny solo con 2, 3, 4."
   }
  ]
 },
 "ob_c2c": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Student",
  "cust": "c2",
  "say": "Tak mi dej asi kilo. Můžu platit kartou?",
  "it": "Allora dammene circa un chilo. Posso pagare con la carta?",
  "task": "Oggi il lettore di carte non funziona: chiedigli se ha contanti.",
  "choices": [
   {
    "t": "Bohužel, terminál dneska nefunguje. Máš hotovost?",
    "tr": "Purtroppo il terminale oggi non funziona. Hai contanti?",
    "ok": true,
    "why": "Hotovost = contanti. A chi ti dà del tu rispondi con il tu: máš.",
    "next": "@next",
    "earn": 39,
    "log": "Uno studente ha comprato un chilo di banane."
   },
   {
    "t": "Bohužel, terminál dneska nefunguju. Máš hotovost?",
    "ok": false,
    "why": "Nefunguju è «io non funziono»: il soggetto è il terminale, quindi nefunguje."
   },
   {
    "t": "Bohužel, terminál dneska nefunguje. Máš hotovosti?",
    "ok": false,
    "why": "Mít vuole l’accusativo: hotovost, uguale al nominativo."
   }
  ]
 },
 "ob_c3a": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Pán se psem",
  "cust": "c3",
  "say": "Dobrý den, máte jahody?",
  "it": "Buongiorno, ha fragole?",
  "task": "Le fragole sono finite: digli che oggi non ci sono, arrivano solo domani.",
  "choices": [
   {
    "t": "Bohužel dneska nejsou, přijdou až zítra.",
    "tr": "Purtroppo oggi non ci sono, arrivano solo domani.",
    "ok": true,
    "why": "Až zítra: «solo domani, non prima». Přijdou: futuro di přijít.",
    "next": "ob_c3b"
   },
   {
    "t": "Bohužel dneska nejsou, přišly až zítra.",
    "ok": false,
    "why": "Přišly è passato: con zítra serve il futuro, přijdou."
   },
   {
    "t": "Bohužel dneska není jahody.",
    "ok": false,
    "why": "Jahody è plurale: nejsou jahody."
   }
  ]
 },
 "ob_c3b": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Pán se psem",
  "cust": "c3",
  "say": "Škoda. A co mi doporučíte místo nich?",
  "it": "Peccato. E che cosa mi consiglia al loro posto?",
  "task": "Consigliagli i lamponi (maliny): oggi sono molto dolci.",
  "choices": [
   {
    "t": "Vezměte si maliny, dneska jsou moc sladké.",
    "tr": "Prenda i lamponi, oggi sono molto dolci.",
    "ok": true,
    "why": "Maliny è femminile plurale: sladké.",
    "next": "ob_c3c"
   },
   {
    "t": "Vezměte si malinami, dneska jsou moc sladké.",
    "ok": false,
    "why": "Malinami è strumentale: serve l’accusativo, maliny."
   },
   {
    "t": "Vezměte si maliny, dneska jsou moc sladký.",
    "ok": false,
    "why": "Maliny è femminile plurale: sladké. Sladký va con un maschile singolare."
   }
  ]
 },
 "ob_c3c": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Pán se psem",
  "cust": "c3",
  "say": "Tak jo, jednu krabičku. A nemáte něco pro psa?",
  "it": "D’accordo, una vaschetta. E non ha qualcosa per il cane?",
  "task": "Hai dei biscotti per cani (psí piškoty): diglielo e di’ il totale, 89 corone.",
  "choices": [
   {
    "t": "Máme psí piškoty. Dohromady to bude osmdesát devět korun.",
    "tr": "Abbiamo biscotti per cani. In tutto fa ottantanove corone.",
    "ok": true,
    "why": "Dohromady: «in tutto». Bude to…: il totale.",
    "next": "@next",
    "earn": 89,
    "log": "Un signore con il cane ha preso lamponi e biscotti per cani."
   },
   {
    "t": "Máme psích piškotů. Dohromady to bude osmdesát devět korun.",
    "ok": false,
    "why": "Mít vuole l’accusativo: psí piškoty. Il genitivo psích piškotů va dopo una quantità."
   },
   {
    "t": "Jsme psí piškoty. Dohromady to bude osmdesát devět korun.",
    "ok": false,
    "why": "Jsme vuol dire «siamo»: hai detto «siamo biscotti per cani»."
   }
  ]
 },
 "ob_c4a": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Maminka",
  "cust": "c4",
  "say": "Dobrý den. Kolik stojí ty broskve?",
  "it": "Buongiorno. Quanto costano quelle pesche?",
  "task": "Costano 12 corone al pezzo.",
  "choices": [
   {
    "t": "Dvanáct korun za kus.",
    "tr": "Dodici corone al pezzo.",
    "ok": true,
    "why": "Za kus: «al pezzo». Con 12: korun.",
    "next": "ob_c4b"
   },
   {
    "t": "Dvanáct koruny za kus.",
    "ok": false,
    "why": "Con dodici: korun. Koruny solo con 2, 3, 4."
   },
   {
    "t": "Dvanáct korun za kusy.",
    "ok": false,
    "why": "Il prezzo è per un pezzo: za kus, al singolare."
   }
  ]
 },
 "ob_c4b": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Malá Anička",
  "cust": "c4",
  "say": "Mami, já chci tu velkou broskev!",
  "it": "Mamma, voglio quella pesca grande!",
  "task": "Offri la pesca alla bambina dandole del tu.",
  "choices": [
   {
    "t": "Tady máš, vyber si.",
    "tr": "Ecco, scegli tu.",
    "ok": true,
    "why": "Ai bambini si dà del tu: máš, vyber si.",
    "next": "ob_c4c"
   },
   {
    "t": "Na, tady je ta velká broskev.",
    "tr": "Tieni, ecco la pesca grande.",
    "ok": true,
    "why": "Na! («tieni!») si dice ai bambini e agli amici.",
    "next": "ob_c4c"
   },
   {
    "t": "Tady máte, vyberte si.",
    "ok": false,
    "why": "Così dai del lei: a una bambina si dà del tu."
   }
  ]
 },
 "ob_c4c": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Maminka",
  "cust": "c4",
  "say": "Tak čtyři broskve, prosím. A máte papírový sáček?",
  "it": "Allora quattro pesche, per favore. Ha un sacchetto di carta?",
  "task": "Dalle il sacchetto e di’ il totale: quattro pesche fanno 48 corone.",
  "choices": [
   {
    "t": "Ano, tady je. Dělá to čtyřicet osm korun.",
    "tr": "Sì, eccolo. Fa quarantotto corone.",
    "ok": true,
    "why": "Dělá to…: «fa…», per dire il totale.",
    "next": "@next",
    "earn": 48,
    "log": "Una mamma con la bambina ha comprato quattro pesche."
   },
   {
    "t": "Ano, tady jsou. Dělá to čtyřicet osm korun.",
    "ok": false,
    "why": "Il sacchetto è uno solo: tady je, non tady jsou."
   },
   {
    "t": "Ano, tady je. Dělá to čtyřicet osm korunách.",
    "ok": false,
    "why": "Korunách è locativo: dopo il numero serve korun."
   }
  ]
 },
 "ob_c5a": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Turistka",
  "cust": "c5",
  "say": "Dobrý den… chci… voda? Bez bublinky?",
  "it": "Buongiorno… voglio… acqua? Senza bollicine?",
  "task": "Vuole acqua non gassata (neperlivá): dille che è qui, nel frigo.",
  "choices": [
   {
    "t": "Neperlivá voda je tady, v lednici.",
    "tr": "L’acqua naturale è qui, nel frigo.",
    "ok": true,
    "why": "Neperlivá = naturale, perlivá = gassata. V lednici: locativo di lednice.",
    "next": "ob_c5b"
   },
   {
    "t": "Neperlivá voda je tady, v lednice.",
    "ok": false,
    "why": "Dopo v (stato in luogo) serve il locativo: v lednici."
   },
   {
    "t": "Perlivá voda je tady, v lednici.",
    "ok": false,
    "why": "Perlivá è gassata: lei la vuole senza bollicine, neperlivá."
   }
  ]
 },
 "ob_c5b": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Turistka",
  "cust": "c5",
  "say": "Děkuju. Kolik… stojí?",
  "it": "Grazie. Quanto… costa?",
  "task": "Una bottiglia costa 25 corone. Dillo chiaro e semplice.",
  "choices": [
   {
    "t": "Dvacet pět korun.",
    "tr": "Venticinque corone.",
    "ok": true,
    "why": "Numeri chiari e semplici aiutano chi impara il ceco, proprio come te!",
    "next": "@next",
    "earn": 25,
    "log": "Una turista ha comprato una bottiglia d’acqua."
   },
   {
    "t": "Dvacet pět korunu.",
    "ok": false,
    "why": "Korunu è accusativo singolare: con 25 si usa korun."
   },
   {
    "t": "Dvacet pět korunami.",
    "ok": false,
    "why": "Korunami è strumentale («con le corone»): il prezzo è dvacet pět korun."
   }
  ]
 },
 "ob_c6a": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Pan Novák",
  "cust": "c6",
  "say": "Nazdar! Tak co, jak jde obchod?",
  "it": "Ciao! Allora, come vanno gli affari?",
  "task": "Rispondi che va bene, ma oggi c’è poca gente perché piove.",
  "choices": [
   {
    "t": "Dobře, ale dneska je málo lidí, protože prší.",
    "tr": "Bene, ma oggi c’è poca gente perché piove.",
    "ok": true,
    "why": "Málo + genitivo plurale: lidé diventa lidí.",
    "next": "ob_c6b"
   },
   {
    "t": "Dobře, ale dneska je málo lidé, protože prší.",
    "ok": false,
    "why": "Dopo málo serve il genitivo: málo lidí."
   },
   {
    "t": "Dobře, ale dneska je málo lidí, protože pršelo.",
    "ok": false,
    "why": "Pršelo è passato: piove adesso, quindi prší."
   }
  ]
 },
 "ob_c6b": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Pan Novák",
  "cust": "c6",
  "say": "To věřím. Tak mi dejte dvacet deka sýra a deset deka šunky.",
  "it": "Ci credo. Allora mi dia venti deca di formaggio e dieci di prosciutto.",
  "task": "Ripeti l’ordine per conferma.",
  "choices": [
   {
    "t": "Takže dvacet deka sýra a deset deka šunky.",
    "tr": "Quindi venti deca di formaggio e dieci di prosciutto.",
    "ok": true,
    "why": "Deka (dieci grammi) vuole il genitivo: sýra, šunky.",
    "next": "ob_c6c"
   },
   {
    "t": "Takže dvacet deka sýr a deset deka šunka.",
    "ok": false,
    "why": "Dopo una quantità serve il genitivo: sýra, šunky."
   },
   {
    "t": "Takže dvacet deka sýrů a deset deka šunek.",
    "ok": false,
    "why": "Il formaggio è uno: genitivo singolare sýra, šunky. Sýrů e šunek sono plurali."
   }
  ]
 },
 "ob_c6c": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Pan Novák",
  "cust": "c6",
  "say": "Přesně tak. Kolik to bude?",
  "it": "Esatto. Quanto sarà?",
  "task": "Formaggio 56 corone e prosciutto 39: in tutto 95 corone.",
  "choices": [
   {
    "t": "Bude to devadesát pět korun.",
    "tr": "Saranno novantacinque corone.",
    "ok": true,
    "why": "Bude to…: «sarà…», il modo più comune per dire il totale.",
    "next": "@next",
    "earn": 95,
    "log": "Il signor Novák ha preso formaggio e prosciutto."
   },
   {
    "t": "Byl to devadesát pět korun.",
    "ok": false,
    "why": "Byl è passato: per il totale si usa bude to."
   },
   {
    "t": "Bude to devadesát pět koruny.",
    "ok": false,
    "why": "Con 95 si usa korun."
   }
  ]
 },
 "ob_c7a": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Kuchař z restaurace",
  "cust": "c7",
  "say": "Dobrý den, potřeboval bych na zítra deset kil cibule a pět kil mrkve. Šlo by to?",
  "it": "Buongiorno, per domani avrei bisogno di dieci chili di cipolle e cinque di carote. Sarebbe possibile?",
  "task": "Rispondi di sì: glielo prepari per domattina.",
  "choices": [
   {
    "t": "Ano, připravím vám to na zítra ráno.",
    "tr": "Sì, glielo preparo per domattina.",
    "ok": true,
    "why": "Připravím: perfettivo al presente, vale come futuro. Vám: dativo, «a lei».",
    "next": "ob_c7b"
   },
   {
    "t": "Ano, připravím vás to na zítra ráno.",
    "ok": false,
    "why": "A chi prepari? A lui: dativo vám, non accusativo vás."
   },
   {
    "t": "Ano, připravím vám to v zítra ráno.",
    "ok": false,
    "why": "Per dire «per domani» si usa na zítra."
   }
  ]
 },
 "ob_c7b": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Kuchař z restaurace",
  "cust": "c7",
  "say": "Výborně. A mohl bych zaplatit na fakturu?",
  "it": "Ottimo. E potrei pagare con fattura?",
  "task": "Sì: chiedigli il numero della sua azienda (IČO).",
  "choices": [
   {
    "t": "Samozřejmě. Můžete mi dát IČO vaší firmy?",
    "tr": "Certo. Mi può dare il numero della sua ditta?",
    "ok": true,
    "why": "Vaší firmy: genitivo di vaše firma, «della sua ditta».",
    "next": "@next",
    "log": "Un cuoco ha ordinato cipolle e carote per domani."
   },
   {
    "t": "Samozřejmě. Můžete mi dát IČO vaše firma?",
    "ok": false,
    "why": "Serve il genitivo: il numero di chi? Vaší firmy."
   },
   {
    "t": "Samozřejmě. Můžeš mi dát IČO vaší firmy?",
    "ok": false,
    "why": "Con un cliente che ti dà del lei, usa il lei anche tu: můžete."
   }
  ]
 },
 "ob_c8a": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Pan Kříž",
  "cust": "c8",
  "say": "Dobrý den. Včera jsem si tady koupil jablka a dvě byla shnilá.",
  "it": "Buongiorno. Ieri ho comprato qui delle mele e due erano marce.",
  "task": "Scusati e offri di cambiargliele subito.",
  "choices": [
   {
    "t": "To se omlouvám. Hned vám je vyměním.",
    "tr": "Mi scusi. Gliele cambio subito.",
    "ok": true,
    "why": "Omlouvám se: «mi scuso». Je = le (le mele, accusativo plurale).",
    "next": "ob_c8b"
   },
   {
    "t": "To se omlouvám. Hned vám ho vyměním.",
    "ok": false,
    "why": "Le mele sono plurale: je, non ho (lo)."
   },
   {
    "t": "To mě omlouvá. Hned vám je vyměním.",
    "ok": false,
    "why": "Per scusarsi si dice omlouvám se, oppure promiňte."
   }
  ]
 },
 "ob_c8b": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Pan Kříž",
  "cust": "c8",
  "say": "Děkuju, to je od vás hezké.",
  "it": "Grazie, è gentile da parte sua.",
  "task": "Rispondi «non c’è di che» e salutalo.",
  "choices": [
   {
    "t": "Není zač. Na shledanou!",
    "tr": "Non c’è di che. Arrivederci!",
    "ok": true,
    "why": "Není zač: «non c’è di che», la risposta a děkuju.",
    "next": "@next",
    "log": "Il signor Kříž ha avuto mele nuove al posto di quelle marce."
   },
   {
    "t": "Není co. Na shledanou!",
    "ok": false,
    "why": "Si dice není zač; «není co» vuol dire «non c’è niente»."
   },
   {
    "t": "Prosím. Dobrou noc!",
    "ok": false,
    "why": "Dobrou noc è «buonanotte»: si dice solo la sera tardi."
   }
  ]
 },
 "ob_c9a": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Paní Olena",
  "cust": "c9",
  "say": "Dobrý den, máte pohanku?",
  "it": "Buongiorno, ha il grano saraceno?",
  "task": "Sì: è nel secondo scaffale a sinistra.",
  "choices": [
   {
    "t": "Ano, je v druhém regálu vlevo.",
    "tr": "Sì, è nel secondo scaffale a sinistra.",
    "ok": true,
    "why": "v + locativo: druhý regál diventa druhém regálu.",
    "next": "ob_c9b"
   },
   {
    "t": "Ano, je v druhý regál vlevo.",
    "ok": false,
    "why": "Dopo v (stato in luogo) serve il locativo: v druhém regálu."
   },
   {
    "t": "Ano, je do druhého regálu vlevo.",
    "ok": false,
    "why": "Do indica il movimento verso un luogo; qui è stato in luogo: v druhém regálu."
   }
  ]
 },
 "ob_c9b": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Paní Olena",
  "cust": "c9",
  "say": "Děkuju. A čerstvý kopr nemáte?",
  "it": "Grazie. E non ha dell’aneto fresco?",
  "task": "Sì: è là, accanto al prezzemolo (petržel).",
  "choices": [
   {
    "t": "Máme, je tamhle vedle petržele.",
    "tr": "Sì che ce l’abbiamo, è là accanto al prezzemolo.",
    "ok": true,
    "why": "vedle + genitivo: petržel diventa petržele.",
    "next": "ob_c9c"
   },
   {
    "t": "Máme, je tamhle vedle petržel.",
    "ok": false,
    "why": "Vedle vuole il genitivo: petržele."
   },
   {
    "t": "Máme, je tamhle vedle petrželí.",
    "ok": false,
    "why": "Petrželí è strumentale: vedle vuole il genitivo, petržele."
   }
  ]
 },
 "ob_c9c": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Paní Olena",
  "cust": "c9",
  "say": "Výborně. Tak pohanku a jeden kopr. Tady je stovka.",
  "it": "Ottimo. Allora il grano saraceno e un mazzetto di aneto. Ecco cento corone.",
  "task": "Il totale è 72 corone: dalle 28 corone di resto.",
  "choices": [
   {
    "t": "Děkuju. Tady máte dvacet osm korun zpátky.",
    "tr": "Grazie. Ecco ventotto corone di resto.",
    "ok": true,
    "why": "Zpátky: «di resto», letteralmente «indietro». Con 28: korun.",
    "next": "@next",
    "earn": 72,
    "log": "La signora Olena ha comprato grano saraceno e aneto."
   },
   {
    "t": "Děkuju. Tady máte dvacet osm koruny zpátky.",
    "ok": false,
    "why": "Con 28 si usa korun."
   },
   {
    "t": "Děkuju. Tady máš dvacet osm korun zpátky.",
    "ok": false,
    "why": "A una cliente adulta che non conosci si dà del lei: máte."
   }
  ]
 },
 "ob_c10a": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Pan Horák",
  "cust": "c10",
  "say": "Dobrý den, {nedal byste|nedala byste} mi slevu na ty banány? Už jsou trochu hnědé.",
  "it": "Buongiorno, non mi farebbe uno sconto su quelle banane? Sono già un po’ scure.",
  "task": "Daglieli a metà prezzo (za polovic).",
  "choices": [
   {
    "t": "Dobře, dám vám je za polovic.",
    "tr": "Va bene, gliele do a metà prezzo.",
    "ok": true,
    "why": "Za polovic: «a metà prezzo». Vám = a lei, je = le (le banane).",
    "next": "ob_c10b"
   },
   {
    "t": "Dobře, dám vás je za polovic.",
    "ok": false,
    "why": "A chi dai? Dativo: vám."
   },
   {
    "t": "Dobře, dám vám ho za polovic.",
    "ok": false,
    "why": "Le banane sono plurale: je, non ho."
   }
  ]
 },
 "ob_c10b": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Pan Horák",
  "cust": "c10",
  "say": "To je od vás laskavé. Kolik to tedy bude?",
  "it": "È gentile da parte sua. Allora quanto fa?",
  "task": "Un chilo e mezzo a metà prezzo: 30 corone.",
  "choices": [
   {
    "t": "Třicet korun.",
    "tr": "Trenta corone.",
    "ok": true,
    "why": "Třicet + genitivo plurale: korun.",
    "next": "@next",
    "earn": 30,
    "log": "Il signor Horák ha avuto banane a metà prezzo."
   },
   {
    "t": "Třicet koruny.",
    "ok": false,
    "why": "Con 30 si usa korun."
   },
   {
    "t": "Třicátá koruna.",
    "ok": false,
    "why": "Třicátá è un ordinale («trentesima»): il prezzo è třicet korun."
   }
  ]
 },
 "ob_close": {
  "lvl": "obchod",
  "place": "Obchod",
  "who": "Soused z vedlejšího obchodu",
  "time": "18:00",
  "hour": 18,
  "say": "Tak co, jaký byl dneska den?",
  "it": "Allora, com’è andata oggi?",
  "task": "Rispondi che sono venuti tanti clienti e sei stanc{o|a}.",
  "choices": [
   {
    "t": "Přišlo hodně zákazníků a jsem docela {unavený|unavená}.",
    "tr": "Sono venuti molti clienti e sono piuttosto stanc{o|a}.",
    "ok": true,
    "why": "Hodně + genitivo plurale (zákazníků), e il verbo va al neutro singolare: přišlo.",
    "next": null,
    "log": "È stata una giornata piena."
   },
   {
    "t": "Přišli hodně zákazníci a jsem docela {unavený|unavená}.",
    "ok": false,
    "why": "Dopo hodně serve il genitivo (zákazníků) e il verbo al neutro: přišlo."
   },
   {
    "t": "Přišlo hodně zákazníků a jsem docela {unavená|unavený}.",
    "ok": false,
    "why": "Attenzione al genere: parli di te al {maschile|femminile}."
   }
  ]
 }
});
Object.assign(TR.cs, {
 "do + genitivo: sklad diventa skladu. Dejte è l’imperativo di cortesia.": "do + 2. pád: sklad → skladu. Dejte je zdvořilý rozkazovací způsob.",
 "Ve skladu indica dove sta una cosa; per il movimento verso un luogo serve do + genitivo.": "Ve skladu znamená, kde něco je; pro pohyb kam je potřeba do + 2. pád.",
 "Dopo do serve il genitivo (skladu), e al fornitore si dà del lei: dejte.": "Po do je 2. pád (skladu) a dodavateli se vyká: dejte.",
 "Digli di metterla nel magazzino (sklad).": "Řekni mu, ať to dá do skladu.",
 "Přivezli: passato, terza persona plurale, come l’italiano «li hanno portati».": "Přivezli: minulý čas, 3. osoba množného čísla.",
 "Zítra vuol dire «domani»: non va con il passato.": "Zítra je budoucnost, s minulým časem nejde dohromady.",
 "Rohlíky è plurale: l’aggettivo fa čerstvé. Čerstvý è la forma parlata, ma si scrive čerstvé.": "Rohlíky jsou v množném čísle: čerstvé. Čerstvý je hovorové.",
 "Rispondi di sì: li hanno portati stamattina.": "Odpověz, že ano: přivezli je dnes ráno.",
 "Půlku: accusativo di půlka, è l’oggetto di chcete.": "Půlku: 4. pád od půlka, je to předmět slovesa chcete.",
 "Dopo chcete serve l’accusativo: půlka diventa půlku.": "Po chcete je 4. pád: půlku.",
 "Chleba è maschile: celý chleba, non celou.": "Chleba je mužského rodu: celý chleba.",
 "Chiedile se vuole il pane intero o metà (půlka).": "Zeptej se, jestli chce celý chleba, nebo půlku.",
 "Da cinque in su si usa korun, il genitivo plurale.": "Od pěti výš se říká korun (2. pád množného čísla).",
 "La signora Dvořáková ha comprato panini e mezzo pane.": "Paní Dvořáková si koupila rohlíky a půlku chleba.",
 "Koruny si usa solo con 2, 3 e 4. Con 55: korun.": "Koruny jen po 2, 3, 4. Po 55: korun.",
 "Korunu è accusativo singolare («una corona»): con 55 serve korun.": "Korunu je 4. pád jednotného čísla: po 55 je korun.",
 "Sei panini a 4 corone e mezzo pane a 31: fa 55 corone.": "Šest rohlíků po 4 korunách a půlka chleba za 31: dělá to 55 korun.",
 "vedle + genitivo: jablka diventa jablek.": "vedle + 2. pád: jablka → jablek.",
 "Vedle vuole il genitivo plurale: jablek.": "Vedle se pojí s 2. pádem: jablek.",
 "Jablkách è locativo (v jablkách): vedle vuole il genitivo, jablek.": "Jablkách je 6. pád: po vedle je 2. pád, jablek.",
 "Dagli del tu anche tu: sì, sono là accanto alle mele.": "Tykej mu taky: ano, jsou tamhle vedle jablek.",
 "Per il prezzo unitario si usa za + accusativo: za kilo, za kus.": "Cena za jednotku: za + 4. pád, za kilo, za kus.",
 "Per il prezzo si dice za kilo: «per un chilo».": "U ceny se říká za kilo.",
 "Con 39 si usa korun: koruny solo con 2, 3, 4.": "Po 39 je korun; koruny jen po 2, 3, 4.",
 "Costano 39 corone al chilo.": "Stojí 39 korun za kilo.",
 "Hotovost = contanti. A chi ti dà del tu rispondi con il tu: máš.": "Hotovost = peníze v ruce. Kdo ti tyká, tomu taky tykáš: máš.",
 "Uno studente ha comprato un chilo di banane.": "Student si koupil kilo banánů.",
 "Nefunguju è «io non funziono»: il soggetto è il terminale, quindi nefunguje.": "Nefunguju je 1. osoba („já“): terminál nefunguje.",
 "Mít vuole l’accusativo: hotovost, uguale al nominativo.": "Mít + 4. pád: hotovost.",
 "Oggi il lettore di carte non funziona: chiedigli se ha contanti.": "Terminál dnes nefunguje: zeptej se, jestli má hotovost.",
 "Až zítra: «solo domani, non prima». Přijdou: futuro di přijít.": "Až zítra = ne dřív než zítra. Přijdou je budoucí čas.",
 "Přišly è passato: con zítra serve il futuro, přijdou.": "Přišly je minulý čas: se zítra je přijdou.",
 "Jahody è plurale: nejsou jahody.": "Jahody jsou v množném čísle: nejsou.",
 "Le fragole sono finite: digli che oggi non ci sono, arrivano solo domani.": "Jahody došly: řekni, že dnes nejsou, přijdou až zítra.",
 "Maliny è femminile plurale: sladké.": "Maliny jsou ženského rodu v množném čísle: sladké.",
 "Malinami è strumentale: serve l’accusativo, maliny.": "Malinami je 7. pád: tady je 4. pád, maliny.",
 "Maliny è femminile plurale: sladké. Sladký va con un maschile singolare.": "Maliny: sladké. Sladký patří k mužskému rodu.",
 "Consigliagli i lamponi (maliny): oggi sono molto dolci.": "Doporuč mu maliny: dnes jsou moc sladké.",
 "Dohromady: «in tutto». Bude to…: il totale.": "Dohromady = celkem. Bude to…: celková cena.",
 "Un signore con il cane ha preso lamponi e biscotti per cani.": "Pán se psem si vzal maliny a psí piškoty.",
 "Mít vuole l’accusativo: psí piškoty. Il genitivo psích piškotů va dopo una quantità.": "Mít + 4. pád: psí piškoty. 2. pád jen po množství (kilo psích piškotů).",
 "Jsme vuol dire «siamo»: hai detto «siamo biscotti per cani».": "Jsme = „my jsme“: řekl jsi, že jste piškoty.",
 "Hai dei biscotti per cani (psí piškoty): diglielo e di’ il totale, 89 corone.": "Máš psí piškoty: řekni mu to a řekni cenu, 89 korun.",
 "Za kus: «al pezzo». Con 12: korun.": "Za kus = za jednu. Po 12: korun.",
 "Con dodici: korun. Koruny solo con 2, 3, 4.": "Po dvanácti: korun.",
 "Il prezzo è per un pezzo: za kus, al singolare.": "Cena je za jeden kus: za kus.",
 "Costano 12 corone al pezzo.": "Stojí 12 korun za kus.",
 "Ai bambini si dà del tu: máš, vyber si.": "Dětem se tyká: máš, vyber si.",
 "Na! («tieni!») si dice ai bambini e agli amici.": "Na! se říká dětem a kamarádům.",
 "Così dai del lei: a una bambina si dà del tu.": "Tak vykáš: holčičce se tyká.",
 "Offri la pesca alla bambina dandole del tu.": "Nabídni holčičce broskev a tykej jí.",
 "Dělá to…: «fa…», per dire il totale.": "Dělá to… = celkem stojí.",
 "Una mamma con la bambina ha comprato quattro pesche.": "Maminka s holčičkou koupila čtyři broskve.",
 "Il sacchetto è uno solo: tady je, non tady jsou.": "Sáček je jeden: tady je.",
 "Korunách è locativo: dopo il numero serve korun.": "Korunách je 6. pád: po čísle je korun.",
 "Dalle il sacchetto e di’ il totale: quattro pesche fanno 48 corone.": "Dej jí sáček a řekni cenu: čtyři broskve dělají 48 korun.",
 "Neperlivá = naturale, perlivá = gassata. V lednici: locativo di lednice.": "Neperlivá = bez bublinek. V lednici: 6. pád.",
 "Dopo v (stato in luogo) serve il locativo: v lednici.": "Po v (kde?) je 6. pád: v lednici.",
 "Perlivá è gassata: lei la vuole senza bollicine, neperlivá.": "Perlivá má bublinky: ona chce neperlivou.",
 "Vuole acqua non gassata (neperlivá): dille che è qui, nel frigo.": "Chce neperlivou vodu: řekni, že je tady v lednici.",
 "Numeri chiari e semplici aiutano chi impara il ceco, proprio come te!": "Jasná čísla pomáhají každému, kdo se učí česky.",
 "Una turista ha comprato una bottiglia d’acqua.": "Turistka si koupila láhev vody.",
 "Korunu è accusativo singolare: con 25 si usa korun.": "Korunu je 4. pád jednotného čísla: po 25 je korun.",
 "Korunami è strumentale («con le corone»): il prezzo è dvacet pět korun.": "Korunami je 7. pád: cena je dvacet pět korun.",
 "Una bottiglia costa 25 corone. Dillo chiaro e semplice.": "Láhev stojí 25 korun. Řekni to jasně a jednoduše.",
 "Málo + genitivo plurale: lidé diventa lidí.": "Málo + 2. pád množného čísla: lidí.",
 "Dopo málo serve il genitivo: málo lidí.": "Po málo je 2. pád: málo lidí.",
 "Pršelo è passato: piove adesso, quindi prší.": "Pršelo je minulý čas: teď prší.",
 "Rispondi che va bene, ma oggi c’è poca gente perché piove.": "Odpověz, že dobře, ale dnes je málo lidí, protože prší.",
 "Deka (dieci grammi) vuole il genitivo: sýra, šunky.": "Po deka je 2. pád: sýra, šunky.",
 "Dopo una quantità serve il genitivo: sýra, šunky.": "Po množství je 2. pád: sýra, šunky.",
 "Il formaggio è uno: genitivo singolare sýra, šunky. Sýrů e šunek sono plurali.": "Jde o jeden sýr: 2. pád jednotného čísla, sýra, šunky.",
 "Ripeti l’ordine per conferma.": "Zopakuj objednávku pro kontrolu.",
 "Bude to…: «sarà…», il modo più comune per dire il totale.": "Bude to… je nejběžnější způsob, jak říct cenu.",
 "Il signor Novák ha preso formaggio e prosciutto.": "Pan Novák si vzal sýr a šunku.",
 "Byl è passato: per il totale si usa bude to.": "Byl je minulý čas: cena se říká bude to.",
 "Con 95 si usa korun.": "Po 95 je korun.",
 "Formaggio 56 corone e prosciutto 39: in tutto 95 corone.": "Sýr 56 korun a šunka 39: celkem 95 korun.",
 "Připravím: perfettivo al presente, vale come futuro. Vám: dativo, «a lei».": "Připravím: dokonavé sloveso v přítomném tvaru má význam budoucí. Vám: 3. pád.",
 "A chi prepari? A lui: dativo vám, non accusativo vás.": "Komu? 3. pád: vám, ne vás.",
 "Per dire «per domani» si usa na zítra.": "Říká se na zítra.",
 "Rispondi di sì: glielo prepari per domattina.": "Odpověz, že ano: připravíš mu to na zítra ráno.",
 "Vaší firmy: genitivo di vaše firma, «della sua ditta».": "Vaší firmy: 2. pád.",
 "Un cuoco ha ordinato cipolle e carote per domani.": "Kuchař objednal na zítra cibuli a mrkev.",
 "Serve il genitivo: il numero di chi? Vaší firmy.": "Je potřeba 2. pád: IČO čeho? Vaší firmy.",
 "Con un cliente che ti dà del lei, usa il lei anche tu: můžete.": "Zákazníkovi, který ti vyká, taky vykej: můžete.",
 "Sì: chiedigli il numero della sua azienda (IČO).": "Ano: zeptej se na IČO jeho firmy.",
 "Omlouvám se: «mi scuso». Je = le (le mele, accusativo plurale).": "Omlouvám se. Je = 4. pád množného čísla (jablka).",
 "Le mele sono plurale: je, non ho (lo).": "Jablka jsou množné číslo: je, ne ho.",
 "Per scusarsi si dice omlouvám se, oppure promiňte.": "Omlouvá se: omlouvám se, nebo promiňte.",
 "Scusati e offri di cambiargliele subito.": "Omluv se a nabídni, že mu je hned vyměníš.",
 "Není zač: «non c’è di che», la risposta a děkuju.": "Není zač je odpověď na děkuju.",
 "Il signor Kříž ha avuto mele nuove al posto di quelle marce.": "Pan Kříž dostal nová jablka místo shnilých.",
 "Si dice není zač; «není co» vuol dire «non c’è niente».": "Správně je není zač.",
 "Dobrou noc è «buonanotte»: si dice solo la sera tardi.": "Dobrou noc se říká až pozdě večer.",
 "Rispondi «non c’è di che» e salutalo.": "Odpověz „není zač“ a rozluč se.",
 "v + locativo: druhý regál diventa druhém regálu.": "v + 6. pád: v druhém regálu.",
 "Dopo v (stato in luogo) serve il locativo: v druhém regálu.": "Po v (kde?) je 6. pád: v druhém regálu.",
 "Do indica il movimento verso un luogo; qui è stato in luogo: v druhém regálu.": "Do je pro pohyb (kam?); tady je otázka kde?: v druhém regálu.",
 "Sì: è nel secondo scaffale a sinistra.": "Ano: je v druhém regálu vlevo.",
 "vedle + genitivo: petržel diventa petržele.": "vedle + 2. pád: petržele.",
 "Vedle vuole il genitivo: petržele.": "Po vedle je 2. pád: petržele.",
 "Petrželí è strumentale: vedle vuole il genitivo, petržele.": "Petrželí je 7. pád: po vedle je 2. pád.",
 "Sì: è là, accanto al prezzemolo (petržel).": "Ano: je tamhle vedle petržele.",
 "Zpátky: «di resto», letteralmente «indietro». Con 28: korun.": "Zpátky = vracím peníze. Po 28: korun.",
 "La signora Olena ha comprato grano saraceno e aneto.": "Paní Olena si koupila pohanku a kopr.",
 "Con 28 si usa korun.": "Po 28 je korun.",
 "A una cliente adulta che non conosci si dà del lei: máte.": "Dospělé zákaznici se vyká: máte.",
 "Il totale è 72 corone: dalle 28 corone di resto.": "Celkem 72 korun: vrať jí 28 korun.",
 "Za polovic: «a metà prezzo». Vám = a lei, je = le (le banane).": "Za polovic = za poloviční cenu. Vám je 3. pád, je 4. pád.",
 "A chi dai? Dativo: vám.": "Komu? 3. pád: vám.",
 "Le banane sono plurale: je, non ho.": "Banány jsou množné číslo: je.",
 "Daglieli a metà prezzo (za polovic).": "Dej mu je za polovic.",
 "Třicet + genitivo plurale: korun.": "Po třiceti: korun.",
 "Il signor Horák ha avuto banane a metà prezzo.": "Pan Horák dostal banány za polovic.",
 "Con 30 si usa korun.": "Po 30 je korun.",
 "Třicátá è un ordinale («trentesima»): il prezzo è třicet korun.": "Třicátá je řadová číslovka: cena je třicet korun.",
 "Un chilo e mezzo a metà prezzo: 30 corone.": "Kilo a půl za polovic: 30 korun.",
 "Hodně + genitivo plurale (zákazníků), e il verbo va al neutro singolare: přišlo.": "Po hodně je 2. pád množného čísla a sloveso je ve středním rodě: přišlo.",
 "È stata una giornata piena.": "Byl to plný den.",
 "Dopo hodně serve il genitivo (zákazníků) e il verbo al neutro: přišlo.": "Po hodně je 2. pád (zákazníků) a sloveso ve středním rodě: přišlo.",
 "Attenzione al genere: parli di te al {maschile|femminile}.": "Pozor na rod: mluvíš o sobě v {mužském|ženském} rodě.",
 "Rispondi che sono venuti tanti clienti e sei stanc{o|a}.": "Odpověz, že přišlo hodně zákazníků a že jsi {unavený|unavená}.",
 "Hai un negozio di frutta, verdura e alimentari. Ogni giorno entrano clienti diversi: servili, consiglia, di’ i prezzi e dai il resto. A fine giornata conti l’incasso.": "Máš obchod s ovocem, zeleninou a potravinami. Každý den přicházejí jiní zákazníci: obsluhuj je, raď, říkej ceny a vracej peníze. Večer spočítáš tržbu.",
 "Una giornata in negozio:": "Den v obchodě:",
 "Il negozio": "Obchod",
 "Kč incassate": "Kč tržba",
 "Hai incassato {n} Kč.": "{Utržil|Utržila} jsi {n} Kč.",
 "Clienti conosciuti finora: {a} su {b}": "Dosud poznaní zákazníci: {a} z {b}",
 "Ti restano {n} clienti da conoscere: domani ne entreranno altri.": "Zbývá ti poznat ještě {n} zákazníků: zítra přijdou další.",
 "Conosci tutti i clienti del quartiere.": "Znáš všechny zákazníky ze čtvrti.",
 "Negoziante alle prime armi": "Začínající {obchodník|obchodnice}",
 "Ottim{o|a} negoziante": "{Výborný obchodník|Výborná obchodnice}",
 "{Il re|La regina} del quartiere!": "{Král|Královna} čtvrti!",
 "Kč rimaste": "Kč zbývá"
});
Object.assign(TR.uk, {
 "La metta in magazzino, per favore.": "Поставте це, будь ласка, на склад.",
 "do + genitivo: sklad diventa skladu. Dejte è l’imperativo di cortesia.": "do + родовий: sklad → skladu. Dejte — ввічливий наказовий спосіб.",
 "Ve skladu indica dove sta una cosa; per il movimento verso un luogo serve do + genitivo.": "Ve skladu означає, де щось є; для руху кудись потрібно do + родовий.",
 "Dopo do serve il genitivo (skladu), e al fornitore si dà del lei: dejte.": "Після do потрібен родовий (skladu), а до постачальника звертаються на «ви»: dejte.",
 "Buongiorno! Le porto la verdura. Dove la metto?": "Доброго ранку! Везу вам овочі. Куди це поставити?",
 "Digli di metterla nel magazzino (sklad).": "Скажи йому поставити це на склад (sklad).",
 "Sì, li hanno portati stamattina.": "Так, їх привезли сьогодні вранці.",
 "Přivezli: passato, terza persona plurale, come l’italiano «li hanno portati».": "Přivezli: минулий час, 3-тя особа множини, як «їх привезли».",
 "Zítra vuol dire «domani»: non va con il passato.": "Zítra означає «завтра»: з минулим часом не поєднується.",
 "Rohlíky è plurale: l’aggettivo fa čerstvé. Čerstvý è la forma parlata, ma si scrive čerstvé.": "Rohlíky — множина: прикметник čerstvé. Čerstvý — розмовна форма.",
 "Buongiorno! Oggi ha i panini freschi?": "Добрий день! Сьогодні є свіжі рогалики?",
 "Rispondi di sì: li hanno portati stamattina.": "Відповідай, що так: їх привезли сьогодні вранці.",
 "Vuole il pane intero o metà?": "Хочете цілий хліб чи половину?",
 "Půlku: accusativo di půlka, è l’oggetto di chcete.": "Půlku: знахідний від půlka, це додаток до chcete.",
 "Dopo chcete serve l’accusativo: půlka diventa půlku.": "Після chcete потрібен знахідний: půlku.",
 "Chleba è maschile: celý chleba, non celou.": "Chleba — чоловічого роду: celý chleba, не celou.",
 "Allora mi dia sei panini e del pane.": "Тоді дайте мені шість рогаликів і хліб.",
 "Chiedile se vuole il pane intero o metà (půlka).": "Запитай, чи вона хоче цілий хліб, чи половину (půlka).",
 "Cinquantacinque corone.": "П’ятдесят п’ять крон.",
 "Da cinque in su si usa korun, il genitivo plurale.": "Від п’яти й більше кажуть korun (родовий множини).",
 "La signora Dvořáková ha comprato panini e mezzo pane.": "Пані Дворжакова купила рогалики й пів хліба.",
 "Koruny si usa solo con 2, 3 e 4. Con 55: korun.": "Koruny тільки після 2, 3, 4. Після 55: korun.",
 "Korunu è accusativo singolare («una corona»): con 55 serve korun.": "Korunu — знахідний однини: після 55 потрібно korun.",
 "Basta la metà. Quanto fa?": "Половини вистачить. Скільки це коштує?",
 "Sei panini a 4 corone e mezzo pane a 31: fa 55 corone.": "Шість рогаликів по 4 крони і пів хліба за 31: разом 55 крон.",
 "Sì, sono là accanto alle mele.": "Так, вони там біля яблук.",
 "vedle + genitivo: jablka diventa jablek.": "vedle + родовий: jablka → jablek.",
 "Vedle vuole il genitivo plurale: jablek.": "Vedle вимагає родового множини: jablek.",
 "Jablkách è locativo (v jablkách): vedle vuole il genitivo, jablek.": "Jablkách — місцевий відмінок: після vedle потрібен родовий, jablek.",
 "Ciao! Hai banane?": "Привіт! Маєш банани?",
 "Dagli del tu anche tu: sì, sono là accanto alle mele.": "Відповідай йому на «ти»: так, вони там біля яблук.",
 "Trentanove corone al chilo.": "Тридцять дев’ять крон за кілограм.",
 "Per il prezzo unitario si usa za + accusativo: za kilo, za kus.": "Ціна за одиницю: za + знахідний, za kilo, za kus.",
 "Per il prezzo si dice za kilo: «per un chilo».": "Про ціну кажуть za kilo.",
 "Con 39 si usa korun: koruny solo con 2, 3, 4.": "Після 39 — korun; koruny лише після 2, 3, 4.",
 "Super. E quanto costa al chilo?": "Супер. А скільки коштує кілограм?",
 "Costano 39 corone al chilo.": "Вони коштують 39 крон за кілограм.",
 "Purtroppo il terminale oggi non funziona. Hai contanti?": "На жаль, термінал сьогодні не працює. Маєш готівку?",
 "Hotovost = contanti. A chi ti dà del tu rispondi con il tu: máš.": "Hotovost = готівка. Хто звертається на «ти», тому відповідай на «ти»: máš.",
 "Uno studente ha comprato un chilo di banane.": "Студент купив кілограм бананів.",
 "Nefunguju è «io non funziono»: il soggetto è il terminale, quindi nefunguje.": "Nefunguju — 1-ша особа («я»): термінал nefunguje.",
 "Mít vuole l’accusativo: hotovost, uguale al nominativo.": "Mít + знахідний: hotovost.",
 "Allora dammene circa un chilo. Posso pagare con la carta?": "Тоді дай мені десь кілограм. Можна заплатити карткою?",
 "Oggi il lettore di carte non funziona: chiedigli se ha contanti.": "Термінал сьогодні не працює: запитай, чи має він готівку.",
 "Purtroppo oggi non ci sono, arrivano solo domani.": "На жаль, сьогодні нема, будуть лише завтра.",
 "Až zítra: «solo domani, non prima». Přijdou: futuro di přijít.": "Až zítra: «лише завтра». Přijdou — майбутній час.",
 "Přišly è passato: con zítra serve il futuro, přijdou.": "Přišly — минулий час: із zítra потрібно přijdou.",
 "Jahody è plurale: nejsou jahody.": "Jahody — множина: nejsou.",
 "Buongiorno, ha fragole?": "Добрий день, у вас є полуниці?",
 "Le fragole sono finite: digli che oggi non ci sono, arrivano solo domani.": "Полуниці закінчилися: скажи, що сьогодні їх нема, привезуть лише завтра.",
 "Prenda i lamponi, oggi sono molto dolci.": "Візьміть малину, сьогодні вона дуже солодка.",
 "Maliny è femminile plurale: sladké.": "Maliny — жіночий рід, множина: sladké.",
 "Malinami è strumentale: serve l’accusativo, maliny.": "Malinami — орудний: тут потрібен знахідний, maliny.",
 "Maliny è femminile plurale: sladké. Sladký va con un maschile singolare.": "Maliny: sladké. Sladký — для чоловічого роду однини.",
 "Peccato. E che cosa mi consiglia al loro posto?": "Шкода. А що порадите замість них?",
 "Consigliagli i lamponi (maliny): oggi sono molto dolci.": "Порадь йому малину (maliny): сьогодні вона дуже солодка.",
 "Abbiamo biscotti per cani. In tutto fa ottantanove corone.": "Маємо собаче печиво. Разом буде вісімдесят дев’ять крон.",
 "Dohromady: «in tutto». Bude to…: il totale.": "Dohromady: «разом». Bude to…: загальна сума.",
 "Un signore con il cane ha preso lamponi e biscotti per cani.": "Пан із собакою взяв малину й собаче печиво.",
 "Mít vuole l’accusativo: psí piškoty. Il genitivo psích piškotů va dopo una quantità.": "Mít + знахідний: psí piškoty. Родовий — після кількості.",
 "Jsme vuol dire «siamo»: hai detto «siamo biscotti per cani».": "Jsme = «ми є»: вийшло «ми — собаче печиво».",
 "D’accordo, una vaschetta. E non ha qualcosa per il cane?": "Гаразд, одну коробочку. А немаєте чогось для собаки?",
 "Hai dei biscotti per cani (psí piškoty): diglielo e di’ il totale, 89 corone.": "У тебе є собаче печиво (psí piškoty): скажи це й назви суму, 89 крон.",
 "Dodici corone al pezzo.": "Дванадцять крон за штуку.",
 "Za kus: «al pezzo». Con 12: korun.": "Za kus: «за штуку». Після 12: korun.",
 "Con dodici: korun. Koruny solo con 2, 3, 4.": "Після дванадцяти: korun.",
 "Il prezzo è per un pezzo: za kus, al singolare.": "Ціна за одну штуку: za kus, в однині.",
 "Buongiorno. Quanto costano quelle pesche?": "Добрий день. Скільки коштують ці персики?",
 "Costano 12 corone al pezzo.": "Вони коштують 12 крон за штуку.",
 "Ecco, scegli tu.": "Ось, вибирай.",
 "Ai bambini si dà del tu: máš, vyber si.": "До дітей звертаються на «ти»: máš, vyber si.",
 "Tieni, ecco la pesca grande.": "На, ось великий персик.",
 "Na! («tieni!») si dice ai bambini e agli amici.": "Na! («тримай!») кажуть дітям і друзям.",
 "Così dai del lei: a una bambina si dà del tu.": "Так ти звертаєшся на «ви»: до дівчинки — на «ти».",
 "Mamma, voglio quella pesca grande!": "Мамо, я хочу той великий персик!",
 "Offri la pesca alla bambina dandole del tu.": "Запропонуй дівчинці персик, звертаючись на «ти».",
 "Sì, eccolo. Fa quarantotto corone.": "Так, ось. Разом сорок вісім крон.",
 "Dělá to…: «fa…», per dire il totale.": "Dělá to…: «разом…», щоб назвати суму.",
 "Una mamma con la bambina ha comprato quattro pesche.": "Мама з донечкою купила чотири персики.",
 "Il sacchetto è uno solo: tady je, non tady jsou.": "Пакет один: tady je, не tady jsou.",
 "Korunách è locativo: dopo il numero serve korun.": "Korunách — місцевий: після числа потрібно korun.",
 "Allora quattro pesche, per favore. Ha un sacchetto di carta?": "Тоді чотири персики, будь ласка. А маєте паперовий пакет?",
 "Dalle il sacchetto e di’ il totale: quattro pesche fanno 48 corone.": "Дай їй пакет і назви суму: чотири персики — 48 крон.",
 "L’acqua naturale è qui, nel frigo.": "Негазована вода тут, у холодильнику.",
 "Neperlivá = naturale, perlivá = gassata. V lednici: locativo di lednice.": "Neperlivá = негазована, perlivá = газована. V lednici: місцевий відмінок.",
 "Dopo v (stato in luogo) serve il locativo: v lednici.": "Після v (де?) потрібен місцевий: v lednici.",
 "Perlivá è gassata: lei la vuole senza bollicine, neperlivá.": "Perlivá — газована: вона хоче без бульбашок, neperlivá.",
 "Buongiorno… voglio… acqua? Senza bollicine?": "Добрий день… я хочу… вода? Без бульбашок?",
 "Vuole acqua non gassata (neperlivá): dille che è qui, nel frigo.": "Вона хоче негазовану воду (neperlivá): скажи, що вона тут, у холодильнику.",
 "Venticinque corone.": "Двадцять п’ять крон.",
 "Numeri chiari e semplici aiutano chi impara il ceco, proprio come te!": "Прості числа допомагають тим, хто вчить чеську, як і ти!",
 "Una turista ha comprato una bottiglia d’acqua.": "Туристка купила пляшку води.",
 "Korunu è accusativo singolare: con 25 si usa korun.": "Korunu — знахідний однини: після 25 — korun.",
 "Korunami è strumentale («con le corone»): il prezzo è dvacet pět korun.": "Korunami — орудний: ціна — dvacet pět korun.",
 "Grazie. Quanto… costa?": "Дякую. Скільки… коштує?",
 "Una bottiglia costa 25 corone. Dillo chiaro e semplice.": "Пляшка коштує 25 крон. Скажи це чітко й просто.",
 "Bene, ma oggi c’è poca gente perché piove.": "Добре, але сьогодні мало людей, бо йде дощ.",
 "Málo + genitivo plurale: lidé diventa lidí.": "Málo + родовий множини: lidé → lidí.",
 "Dopo málo serve il genitivo: málo lidí.": "Після málo — родовий: málo lidí.",
 "Pršelo è passato: piove adesso, quindi prší.": "Pršelo — минулий час: дощ іде зараз, тож prší.",
 "Ciao! Allora, come vanno gli affari?": "Здоров! Ну що, як іде торгівля?",
 "Rispondi che va bene, ma oggi c’è poca gente perché piove.": "Відповідай, що добре, але сьогодні мало людей, бо йде дощ.",
 "Quindi venti deca di formaggio e dieci di prosciutto.": "Отже, двадцять дека сиру і десять дека шинки.",
 "Deka (dieci grammi) vuole il genitivo: sýra, šunky.": "Після deka (десять грамів) — родовий: sýra, šunky.",
 "Dopo una quantità serve il genitivo: sýra, šunky.": "Після кількості — родовий: sýra, šunky.",
 "Il formaggio è uno: genitivo singolare sýra, šunky. Sýrů e šunek sono plurali.": "Ідеться про один сир: родовий однини, sýra, šunky.",
 "Ci credo. Allora mi dia venti deca di formaggio e dieci di prosciutto.": "Вірю. Тоді дайте мені двадцять дека сиру і десять дека шинки.",
 "Ripeti l’ordine per conferma.": "Повтори замовлення, щоб перевірити.",
 "Saranno novantacinque corone.": "Буде дев’яносто п’ять крон.",
 "Bude to…: «sarà…», il modo più comune per dire il totale.": "Bude to…: «буде…», найпоширеніший спосіб назвати суму.",
 "Il signor Novák ha preso formaggio e prosciutto.": "Пан Новак узяв сир і шинку.",
 "Byl è passato: per il totale si usa bude to.": "Byl — минулий час: суму кажуть bude to.",
 "Con 95 si usa korun.": "Після 95 — korun.",
 "Esatto. Quanto sarà?": "Саме так. Скільки буде?",
 "Formaggio 56 corone e prosciutto 39: in tutto 95 corone.": "Сир 56 крон і шинка 39: разом 95 крон.",
 "Sì, glielo preparo per domattina.": "Так, підготую вам це на завтра вранці.",
 "Připravím: perfettivo al presente, vale come futuro. Vám: dativo, «a lei».": "Připravím: доконаний вид у формі теперішнього означає майбутнє. Vám: давальний.",
 "A chi prepari? A lui: dativo vám, non accusativo vás.": "Кому? Давальний: vám, не vás.",
 "Per dire «per domani» si usa na zítra.": "Кажуть na zítra («на завтра»).",
 "Buongiorno, per domani avrei bisogno di dieci chili di cipolle e cinque di carote. Sarebbe possibile?": "Добрий день, мені б на завтра десять кілограмів цибулі та п’ять кілограмів моркви. Можна?",
 "Rispondi di sì: glielo prepari per domattina.": "Відповідай, що так: ти підготуєш це на завтра вранці.",
 "Certo. Mi può dare il numero della sua ditta?": "Звичайно. Можете дати мені IČO вашої фірми?",
 "Vaší firmy: genitivo di vaše firma, «della sua ditta».": "Vaší firmy: родовий від vaše firma.",
 "Un cuoco ha ordinato cipolle e carote per domani.": "Кухар замовив на завтра цибулю й моркву.",
 "Serve il genitivo: il numero di chi? Vaší firmy.": "Потрібен родовий: IČO чого? Vaší firmy.",
 "Con un cliente che ti dà del lei, usa il lei anche tu: můžete.": "Клієнтові, що звертається на «ви», теж відповідай на «ви»: můžete.",
 "Ottimo. E potrei pagare con fattura?": "Чудово. А можна заплатити за рахунком-фактурою?",
 "Sì: chiedigli il numero della sua azienda (IČO).": "Так: запитай номер його фірми (IČO).",
 "Mi scusi. Gliele cambio subito.": "Перепрошую. Зараз вам їх поміняю.",
 "Omlouvám se: «mi scuso». Je = le (le mele, accusativo plurale).": "Omlouvám se: «перепрошую». Je = їх (знахідний множини).",
 "Le mele sono plurale: je, non ho (lo).": "Яблука — множина: je, не ho.",
 "Per scusarsi si dice omlouvám se, oppure promiňte.": "Щоб перепроситися, кажуть omlouvám se або promiňte.",
 "Buongiorno. Ieri ho comprato qui delle mele e due erano marce.": "Добрий день. Учора я купив тут яблука, і два були гнилі.",
 "Scusati e offri di cambiargliele subito.": "Перепросися й запропонуй одразу їх поміняти.",
 "Non c’è di che. Arrivederci!": "Нема за що. До побачення!",
 "Není zač: «non c’è di che», la risposta a děkuju.": "Není zač: «нема за що», відповідь на děkuju.",
 "Il signor Kříž ha avuto mele nuove al posto di quelle marce.": "Пан Кржіж отримав нові яблука замість гнилих.",
 "Si dice není zač; «není co» vuol dire «non c’è niente».": "Правильно: není zač; «není co» означає «нічого нема».",
 "Dobrou noc è «buonanotte»: si dice solo la sera tardi.": "Dobrou noc — «на добраніч»: кажуть лише пізно ввечері.",
 "Grazie, è gentile da parte sua.": "Дякую, це мило з вашого боку.",
 "Rispondi «non c’è di che» e salutalo.": "Відповідай «нема за що» й попрощайся.",
 "Sì, è nel secondo scaffale a sinistra.": "Так, на другому стелажі ліворуч.",
 "v + locativo: druhý regál diventa druhém regálu.": "v + місцевий: druhý regál → druhém regálu.",
 "Dopo v (stato in luogo) serve il locativo: v druhém regálu.": "Після v (де?) — місцевий: v druhém regálu.",
 "Do indica il movimento verso un luogo; qui è stato in luogo: v druhém regálu.": "Do — для руху (куди?); тут питання де?: v druhém regálu.",
 "Buongiorno, ha il grano saraceno?": "Добрий день, у вас є гречка?",
 "Sì: è nel secondo scaffale a sinistra.": "Так: вона на другому стелажі ліворуч.",
 "Sì che ce l’abbiamo, è là accanto al prezzemolo.": "Маємо, він там біля петрушки.",
 "vedle + genitivo: petržel diventa petržele.": "vedle + родовий: petržel → petržele.",
 "Vedle vuole il genitivo: petržele.": "Після vedle — родовий: petržele.",
 "Petrželí è strumentale: vedle vuole il genitivo, petržele.": "Petrželí — орудний: після vedle — родовий, petržele.",
 "Grazie. E non ha dell’aneto fresco?": "Дякую. А свіжого кропу у вас нема?",
 "Sì: è là, accanto al prezzemolo (petržel).": "Так: він там, біля петрушки (petržel).",
 "Grazie. Ecco ventotto corone di resto.": "Дякую. Ось двадцять вісім крон решти.",
 "Zpátky: «di resto», letteralmente «indietro». Con 28: korun.": "Zpátky: «решта», дослівно «назад». Після 28: korun.",
 "La signora Olena ha comprato grano saraceno e aneto.": "Пані Олена купила гречку й кріп.",
 "Con 28 si usa korun.": "Після 28 — korun.",
 "A una cliente adulta che non conosci si dà del lei: máte.": "До дорослої незнайомої клієнтки звертаються на «ви»: máte.",
 "Ottimo. Allora il grano saraceno e un mazzetto di aneto. Ecco cento corone.": "Чудово. Тоді гречку й один кріп. Ось сотня.",
 "Il totale è 72 corone: dalle 28 corone di resto.": "Разом 72 крони: дай їй 28 крон решти.",
 "Va bene, gliele do a metà prezzo.": "Добре, віддам вам їх за півціни.",
 "Za polovic: «a metà prezzo». Vám = a lei, je = le (le banane).": "Za polovic: «за півціни». Vám = вам, je = їх (банани).",
 "A chi dai? Dativo: vám.": "Кому? Давальний: vám.",
 "Le banane sono plurale: je, non ho.": "Банани — множина: je, не ho.",
 "Buongiorno, non mi farebbe uno sconto su quelle banane? Sono già un po’ scure.": "Добрий день, не зробите мені знижку на ці банани? Вони вже трохи коричневі.",
 "Daglieli a metà prezzo (za polovic).": "Віддай їх йому за півціни (za polovic).",
 "Trenta corone.": "Тридцять крон.",
 "Třicet + genitivo plurale: korun.": "Třicet + родовий множини: korun.",
 "Il signor Horák ha avuto banane a metà prezzo.": "Пан Горак отримав банани за півціни.",
 "Con 30 si usa korun.": "Після 30 — korun.",
 "Třicátá è un ordinale («trentesima»): il prezzo è třicet korun.": "Třicátá — порядковий числівник: ціна — třicet korun.",
 "È gentile da parte sua. Allora quanto fa?": "Це дуже люб’язно з вашого боку. То скільки буде?",
 "Un chilo e mezzo a metà prezzo: 30 corone.": "Півтора кілограма за півціни: 30 крон.",
 "Sono venuti molti clienti e sono piuttosto stanc{o|a}.": "Прийшло багато клієнтів, і я досить {втомлений|втомлена}.",
 "Hodně + genitivo plurale (zákazníků), e il verbo va al neutro singolare: přišlo.": "Після hodně — родовий множини (zákazníků), а дієслово в середньому роді однини: přišlo.",
 "È stata una giornata piena.": "День був насичений.",
 "Dopo hodně serve il genitivo (zákazníků) e il verbo al neutro: přišlo.": "Після hodně — родовий (zákazníků), дієслово в середньому роді: přišlo.",
 "Attenzione al genere: parli di te al {maschile|femminile}.": "Увага на рід: ти говориш про себе в {чоловічому|жіночому} роді.",
 "Allora, com’è andata oggi?": "Ну що, який сьогодні був день?",
 "Rispondi che sono venuti tanti clienti e sei stanc{o|a}.": "Відповідай, що прийшло багато клієнтів і ти {втомлений|втомлена}.",
 "Hai un negozio di frutta, verdura e alimentari. Ogni giorno entrano clienti diversi: servili, consiglia, di’ i prezzi e dai il resto. A fine giornata conti l’incasso.": "У тебе крамниця з фруктами, овочами та продуктами. Щодня приходять інші клієнти: обслуговуй їх, радь, називай ціни й давай решту. Увечері порахуєш виторг.",
 "Una giornata in negozio:": "День у крамниці:",
 "Il negozio": "Крамниця",
 "Kč incassate": "Kč виторгу",
 "Hai incassato {n} Kč.": "Ти {заробив|заробила} {n} Kč.",
 "Clienti conosciuti finora: {a} su {b}": "Знайомих клієнтів: {a} з {b}",
 "Ti restano {n} clienti da conoscere: domani ne entreranno altri.": "Ще {n} клієнтів не знайомі: завтра прийдуть інші.",
 "Conosci tutti i clienti del quartiere.": "Ти знаєш усіх клієнтів району.",
 "Negoziante alle prime armi": "{Початківець|Початківиця} в торгівлі",
 "Ottim{o|a} negoziante": "{Чудовий продавець|Чудова продавчиня}",
 "{Il re|La regina} del quartiere!": "{Король|Королева} району!",
 "Kč rimaste": "Kč залишилося"
});
LEVELS.obchod = {
 "first": "ob_open",
 "money": 0,
 "till": true,
 "customers": [
  "ob_c1a",
  "ob_c2a",
  "ob_c3a",
  "ob_c4a",
  "ob_c5a",
  "ob_c6a",
  "ob_c7a",
  "ob_c8a",
  "ob_c9a",
  "ob_c10a"
 ],
 "perDay": 5,
 "close": "ob_close",
 "lead": "Hai un negozio di frutta, verdura e alimentari. Ogni giorno entrano clienti diversi: servili, consiglia, di’ i prezzi e dai il resto. A fine giornata conti l’incasso.",
 "recap": "Una giornata in negozio:"
};

/* English */
TR.en = {
  "← Menu": "← Menu",
  "Umore": "Mood",
  "Una giornata a Praga": "A day in Prague",
  "Hai mille corone e un giorno intero. Ordina al bar, compra il biglietto, chiedi la strada. Ogni scelta cambia la tua giornata: se sbagli frase nessuno ti capisce e il tuo umore scende.": "You have a thousand crowns and a whole day. Order at the café, buy a ticket, ask the way. Every choice changes your day: if you pick the wrong sentence nobody understands you and your mood drops.",
  "Parli di te al": "You talk about yourself in the",
  "Maschile: byl jsem": "Masculine: byl jsem",
  "Femminile: byla jsem": "Feminine: byla jsem",
  "Mostra subito l'italiano": "Show the English right away",
  "Inizia la giornata": "Start the day",
  "Avanti": "Next",
  "al primo colpo": "first try",
  "umore": "mood",
  "Kč rimaste": "CZK left",
  "Da ripassare": "To review",
  "Le frasi della tua giornata": "The sentences of your day",
  "Rivivi la giornata": "Live the day again",
  "Traduci": "Translate",
  "Luoghi visti finora: {a} su {b}": "Places seen so far: {a} of {b}",
  "Hai speso {n} Kč.": "You spent {n} CZK.",
  "Fine della giornata": "End of the day",
  "Sei sopravvissut{o|a} a Praga": "You survived Prague",
  "Quasi {un praghese|una praghese}!": "Almost a Praguer!",
  "Ottim{o|a} turista": "Excellent tourist",
  "al Castello": "at the Castle",
  "al Museo Nazionale": "at the National Museum",
  "un gulasch al ristorante": "goulash at the restaurant",
  "un hot dog al chiosco": "a hot dog at the kiosk",
  "un salto in farmacia": "a quick stop at the pharmacy",
  "una tazza come souvenir": "a mug as a souvenir",
  "Mattina {m}, pranzo con {l}, {a} e la sera in hospoda con Eva.": "Morning {m}, lunch: {l}, {a} and in the evening at the hospoda with Eva.",
  "Avevi scelto \"{w}\". {y}": "You had chosen \"{w}\". {y}",
  "Ti restano {n} luoghi da vedere: la prossima volta scegli strade diverse.": "You still have {n} places to see: next time choose different paths.",
  "Hai visto tutti i luoghi della giornata.": "You saw all the places of the day.",
  "Il tuo programma": "Your plan",
  "Al ristorante: più caro e con calma.": "At the restaurant: more expensive and relaxed.",
  "Al chiosco: veloce ed economico.": "At the kiosk: quick and cheap.",
  "Ordina un caffè con latte.": "Order a coffee with milk.",
  "Decidi tu: solo il caffè, o anche un dolce (koláč)?": "You decide: just the coffee, or a pastry (koláč) too?",
  "Paga con la carta.": "Pay by card.",
  "Dove vuoi andare?": "Where do you want to go?",
  "Compra un biglietto del tram.": "Buy a tram ticket.",
  "Il viaggio è breve: prendi quello da 30 minuti.": "The trip is short: take the 30-minute one.",
  "Chiedi a una signora se questo tram va al Castello.": "Ask a lady if this tram goes to the Castle.",
  "Fra quante fermate devi scendere?": "In how many stops do you have to get off?",
  "È il controllore: mostra il biglietto.": "It's the ticket inspector: show your ticket.",
  "Non trovi la cattedrale: chiedi a un signore.": "You can't find the cathedral: ask a man.",
  "Da che parte vai?": "Which way do you go?",
  "Compra un biglietto.": "Buy a ticket.",
  "Quanto devi pagare?": "How much do you have to pay?",
  "Vuoi lasciare il cappotto (šatna = guardaroba). Da che parte vai?": "You want to leave your coat (šatna = cloakroom). Which way do you go?",
  "Dove mangi?": "Where will you eat?",
  "Non hai prenotato: chiedi un tavolo per una persona.": "You haven't booked: ask for a table for one.",
  "Scegli da bere.": "Choose a drink.",
  "Ordina il gulasch con i canederli (knedlík).": "Order goulash with dumplings (knedlík).",
  "Hai finito: chiedi il conto.": "You've finished: ask for the bill.",
  "Quanto paghi?": "How much do you pay?",
  "Ordina un hot dog (párek v rohlíku).": "Order a hot dog (párek v rohlíku).",
  "Scegli la senape (hořčice).": "Choose the mustard (hořčice).",
  "Come passi il pomeriggio?": "How will you spend the afternoon?",
  "Dì che ti fa male la testa.": "Say that you have a headache.",
  "Quando devi prendere le pastiglie?": "When do you have to take the tablets?",
  "Vedi una bella tazza (hrnek): chiedi quanto costa.": "You see a nice mug (hrnek): ask how much it costs.",
  "La prendi.": "You take it.",
  "Eva è un'amica: rispondi e chiedi come sta.": "Eva is a friend: answer and ask how she is.",
  "Racconta dove sei {stato|stata} stamattina.": "Tell her where you were this morning.",
  "Rispondi con quello che hai mangiato davvero.": "Answer with what you really ate.",
  "Decidi tu.": "You decide.",
  "Salutala.": "Say goodbye to her.",
  "Fra tre fermate": "In three stops",
  "Fra due fermate": "In two stops",
  "Fra cinque fermate": "In five stops",
  "Dritto, poi a sinistra": "Straight on, then left",
  "Dritto, poi a destra": "Straight on, then right",
  "A sinistra, poi dritto": "Left, then straight on",
  "200 corone": "200 crowns",
  "20 corone": "20 crowns",
  "2000 corone": "2000 crowns",
  "A sinistra": "Left",
  "A destra": "Right",
  "Sempre dritto": "Straight ahead",
  "350 corone": "350 crowns",
  "150 corone": "150 crowns",
  "530 corone": "530 crowns",
  "60 corone": "60 crowns",
  "16 corone": "16 crowns",
  "600 corone": "600 crowns",
  "Dopo mangiato": "After meals",
  "Prima di mangiare": "Before meals",
  "Durante la notte": "During the night",
  "kartou è lo strumentale di karta: \"con la carta\".": "kartou is the instrumental of karta: \"by card\".",
  "Serve il mezzo con cui paghi: lo strumentale kartou, non il nominativo.": "You need the means you pay with: the instrumental kartou, not the nominative.",
  "Con l'accusativo sembra che tu stia chiedendo una carta.": "With the accusative it sounds as if you are asking for a card.",
  "Per ordinare si usa l'accusativo: káva diventa kávu.": "To order you use the accusative: káva becomes kávu.",
  "Hai detto \"sono un caffè con latte\". Jsem vuol dire \"sono\".": "You said \"I am a coffee with milk\". Jsem means \"I am\".",
  "Hai detto \"ho un caffè con latte\": il barista pensa che ce l'hai già.": "You said \"I have a coffee with milk\": the barista thinks you already have one.",
  "To je všechno: frase utilissima alla cassa.": "To je všechno: a very useful sentence at the till.",
  "Ještě jeden: \"ancora uno\". Il dolce ti mette di buon umore.": "Ještě jeden: \"one more\". The pastry puts you in a good mood.",
  "Dobrou noc è \"buonanotte\": sono le otto di mattina.": "Dobrou noc means \"good night\": it's eight in the morning.",
  "Accusativo: jedna jízdenka diventa jednu jízdenku.": "Accusative: jedna jízdenka becomes jednu jízdenku.",
  "Hai detto \"voglio un tram\". Purtroppo non li vendono.": "You said \"I want a tram\". Unfortunately they don't sell them.",
  "Così è solo un pezzo di frase: serve l'accusativo e prosím.": "That's only part of a sentence: you need the accusative and prosím.",
  "na + accusativo indica la durata prevista.": "na + accusative gives the intended duration.",
  "Za třicet minut significa \"fra trenta minuti\".": "Za třicet minut means \"in thirty minutes\".",
  "La frase è giusta, ma hai chiesto quello da novanta minuti.": "The sentence is correct, but you asked for the ninety-minute one.",
  "Promiňte per chiedere con gentilezza; na Hrad è movimento, quindi accusativo.": "Promiňte to ask politely; na Hrad is movement, so accusative.",
  "Non ha senso, e con jsi le dai del tu.": "It makes no sense, and with jsi you are using the informal \"you\".",
  "Mancano la preposizione e il soggetto giusto: jedu vuol dire \"vado io\".": "The preposition and the right subject are missing: jedu means \"I am going\".",
  "za + accusativo per il futuro: za tři zastávky.": "za + accusative for the future: za tři zastávky.",
  "Due si dice dvě. Ha detto tři.": "Two is dvě. She said tři.",
  "Cinque si dice pět. Ha detto tři.": "Five is pět. She said tři.",
  "Tady je: \"eccolo, è qui\".": "Tady je: \"here it is\".",
  "Hai detto \"sono un biglietto\".": "You said \"I am a ticket\".",
  "Hai detto \"grazie, non voglio\": il controllore non offre nulla.": "You said \"thanks, I don't want any\": the inspector isn't offering anything.",
  "Kde je…? è la domanda base per trovare un posto.": "Kde je…? is the basic question for finding a place.",
  "Hai detto \"dove sono io cattedrale\". Per un luogo serve je.": "You said \"where am I cathedral\". For a place you need je.",
  "Kam vuol dire \"verso dove\", con il movimento. Per trovare un luogo si dice kde.": "Kam means \"where to\", with movement. To find a place you say kde.",
  "rovně = dritto, doleva = a sinistra, doprava = a destra.": "rovně = straight on, doleva = to the left, doprava = to the right.",
  "A destra sarebbe doprava. Ha detto doleva, a sinistra.": "Right would be doprava. He said doleva, left.",
  "Ha detto prima rovně, dritto, e poi doleva.": "He first said rovně, straight on, and then doleva.",
  "Lístek è maschile inanimato: all'accusativo non cambia.": "Lístek is masculine inanimate: it doesn't change in the accusative.",
  "Lístku non è la forma giusta qui: basta jeden lístek.": "Lístku is not the right form here: jeden lístek is enough.",
  "Sto vuol dire \"cento\": hai chiesto cento biglietti.": "Sto means \"a hundred\": you asked for a hundred tickets.",
  "dvě stě = duecento.": "dvě stě = two hundred.",
  "Venti si dice dvacet.": "Twenty is dvacet.",
  "Duemila si dice dva tisíce.": "Two thousand is dva tisíce.",
  "vlevo = a sinistra, vpravo = a destra.": "vlevo = on the left, vpravo = on the right.",
  "A destra ci sono i bagni: vpravo. La šatna è vlevo.": "The toilets are on the right: vpravo. The šatna is vlevo.",
  "Dritto sarebbe rovně. Ha detto vlevo.": "Straight on would be rovně. He said vlevo.",
  "pro + accusativo: \"per\".": "pro + accusative: \"for\".",
  "Hai detto \"sì, sono una prenotazione\".": "You said \"yes, I am a reservation\".",
  "Hai detto solo \"non ho un tavolo\": non hai chiesto niente.": "You only said \"I don't have a table\": you didn't ask for anything.",
  "Pivo è neutro: all'accusativo non cambia.": "Pivo is neuter: it doesn't change in the accusative.",
  "Perlivá voda è frizzante, neperlivá è naturale. Accusativo: vodu.": "Perlivá voda is sparkling, neperlivá is still. Accusative: vodu.",
  "Pít non vuole se: frase senza senso.": "Pít doesn't take se: the sentence makes no sense.",
  "s + strumentale: knedlík diventa knedlíkem.": "s + instrumental: knedlík becomes knedlíkem.",
  "Dopo s serve lo strumentale: knedlíkem.": "After s you need the instrumental: knedlíkem.",
  "Hai detto \"sono un gulasch\".": "You said \"I am a goulash\".",
  "Zaplatím è la frase standard per chiedere il conto.": "Zaplatím is the standard phrase to ask for the bill.",
  "Molto maleducato: dej dà del tu e kluk vuol dire \"ragazzo\".": "Very rude: dej is the informal \"you\" and kluk means \"boy\".",
  "Hai chiesto che ore sono.": "You asked what time it is.",
  "tři sta = trecento, padesát = cinquanta.": "tři sta = three hundred, padesát = fifty.",
  "Centocinquanta si dice sto padesát.": "A hundred and fifty is sto padesát.",
  "Cinquecentotrenta si dice pět set třicet.": "Five hundred and thirty is pět set třicet.",
  "v + locativo: la salsiccia è dentro il panino, v rohlíku.": "v + locative: the sausage is inside the roll, v rohlíku.",
  "Senza movimento, dopo v serve il locativo: v rohlíku.": "Without movement, after v you need the locative: v rohlíku.",
  "Hai detto \"sono una salsiccia\".": "You said \"I am a sausage\".",
  "s + strumentale: hořčice diventa hořčicí.": "s + instrumental: hořčice becomes hořčicí.",
  "Dopo s nel senso di \"con\" serve lo strumentale: hořčicí.": "After s meaning \"with\" you need the instrumental: hořčicí.",
  "Grammatica giusta, ma significa \"senza senape\".": "Correct grammar, but it means \"without mustard\".",
  "šedesát = sessanta. Attenzione a šestnáct, sedici.": "šedesát = sixty. Careful with šestnáct, sixteen.",
  "Sedici si dice šestnáct.": "Sixteen is šestnáct.",
  "Seicento si dice šest set.": "Six hundred is šest set.",
  "Il soggetto è hlava, la parte che fa male. Mě è la persona.": "The subject is hlava, the part that hurts. Mě is the person.",
  "Bolím vorrebbe dire \"io faccio male\". Il soggetto è hlava: bolí mě hlava.": "Bolím would mean \"I hurt\". The subject is hlava: bolí mě hlava.",
  "Hai detto \"ho una testa\". Vero, ma non aiuta.": "You said \"I have a head\". True, but it doesn't help.",
  "po + locativo: po jídle, \"dopo il pasto\".": "po + locative: po jídle, \"after the meal\".",
  "Prima di mangiare sarebbe před jídlem.": "Before meals would be před jídlem.",
  "Di notte sarebbe v noci. Ha detto po jídle.": "At night would be v noci. She said po jídle.",
  "Kolik stojí…? è la domanda base per il prezzo.": "Kolik stojí…? is the basic question for the price.",
  "Hai chiesto alla commessa \"quanto costa lei?\".": "You asked the shop assistant \"how much do you cost?\".",
  "Hai chiesto dov'è la tazza, ma ce l'hai davanti.": "You asked where the mug is, but it's right in front of you.",
  "Hrnek è maschile in ceco, quindi ho. In italiano \"tazza\" è femminile.": "Hrnek is masculine in Czech, so ho.",
  "Ji è femminile, ma hrnek è maschile: ho.": "Ji is feminine, but hrnek is masculine: ho.",
  "Vzít si vuole si, non se: si prende qualcosa per sé.": "Vzít si takes si, not se: you take something for yourself.",
  "Con gli amici si dà del tu: ahoj, a ty?": "With friends you use the informal \"you\": ahoj, a ty?",
  "Troppo formale: è un'amica, si usa ahoj e il tu.": "Too formal: she's a friend, you use ahoj and the informal \"you\".",
  "Calco dall'italiano: \"sto bene\" si dice mám se dobře.": "\"I'm fine\" is mám se dobře, literally \"I have myself well\".",
  "být + na + locativo: Pražský hrad diventa Pražském hradě.": "být + na + locative: Pražský hrad becomes Pražském hradě.",
  "být + v + locativo: Národní muzeum diventa Národním muzeu.": "být + v + locative: Národní muzeum becomes Národním muzeu.",
  "Do indica movimento. Con být serve il locativo: v muzeu.": "Do shows movement. With být you need the locative: v muzeu.",
  "Frase corretta, ma vuol dire \"sono stato sulla Luna\".": "Correct sentence, but it means \"I was on the Moon\".",
  "Mít è il modo normale di dire cosa hai mangiato.": "Mít is the normal way to say what you ate.",
  "È al presente: \"ho il pranzo\". Eva chiede del passato.": "It's in the present: \"I'm having lunch\". Eva is asking about the past.",
  "È al futuro: \"mangerò\".": "It's in the future: \"I will eat\".",
  "Rád per un uomo, ráda per una donna.": "Rád for a man, ráda for a woman.",
  "Musím jít: \"devo andare\". Domů è \"a casa\", con il movimento.": "Musím jít: \"I have to go\". Domů means \"home\", with movement.",
  "Hai detto \"no, sono una birra\".": "You said \"no, I am a beer\".",
  "Ahoj si usa anche per salutare quando te ne vai.": "Ahoj is also used to say goodbye when you leave.",
  "Formale e al maschile: pane vuol dire \"signore\".": "Formal and masculine: pane means \"sir\".",
  "Dobré ráno è \"buongiorno\", di mattina presto.": "Dobré ráno means \"good morning\", early in the morning.",
  "Con la carta, per favore.": "By card, please.",
  "Buongiorno, che cosa prende?": "Good morning, what will you have?",
  "Un caffè con latte, per favore.": "A coffee with milk, please.",
  "Qualcos'altro?": "Anything else?",
  "No, è tutto, grazie.": "No, that's all, thank you.",
  "Sì, ancora un dolce, per favore.": "Yes, a pastry too, please.",
  "Sono novanta corone. Paga con carta o in contanti?": "That's ninety crowns. Card or cash?",
  "Sono centotrenta corone. Paga con carta o in contanti?": "That's a hundred and thirty crowns. Card or cash?",
  "È una bella mattina. Dove andrai?": "It's a lovely morning. Where will you go?",
  "Al Castello di Praga.": "To Prague Castle.",
  "Al Museo Nazionale.": "To the National Museum.",
  "Buongiorno, desidera?": "Good morning, can I help you?",
  "Un biglietto, per favore.": "One ticket, please.",
  "Da trenta minuti o da novanta?": "Thirty minutes or ninety?",
  "Da trenta minuti, per favore.": "Thirty minutes, please.",
  "Scusi, questo tram va al Castello?": "Excuse me, does this tram go to the Castle?",
  "Sì, ci va. Scenda fra tre fermate.": "Yes, it does. Get off in three stops.",
  "Buongiorno, biglietti, per favore.": "Good morning, tickets, please.",
  "Eccolo, prego.": "Here it is.",
  "Scusi, dov'è la cattedrale?": "Excuse me, where is the cathedral?",
  "Vada dritto e poi a sinistra.": "Go straight on and then left.",
  "Buongiorno. Quanti biglietti?": "Good morning. How many tickets?",
  "Sono duecento corone.": "That's two hundred crowns.",
  "I bagni sono a destra, il guardaroba è a sinistra.": "The toilets are on the right, the cloakroom is on the left.",
  "È mezzogiorno e hai fame.": "It's midday and you're hungry.",
  "Buongiorno. Ha una prenotazione?": "Good afternoon. Do you have a reservation?",
  "No. Ha un tavolo libero per una persona?": "No. Do you have a free table for one?",
  "Che cosa prende da bere?": "What would you like to drink?",
  "Una birra piccola, per favore.": "A small beer, please.",
  "Acqua naturale, per favore.": "Still water, please.",
  "E da mangiare?": "And to eat?",
  "Gulasch con i canederli, per favore.": "Goulash with dumplings, please.",
  "Vorrei pagare, per favore.": "I'd like to pay, please.",
  "Sono trecentocinquanta corone.": "That's three hundred and fifty crowns.",
  "Che cosa le do?": "What can I get you?",
  "Un hot dog, per favore.": "A hot dog, please.",
  "Con la senape o con il ketchup?": "With mustard or ketchup?",
  "Con la senape, per favore.": "With mustard, please.",
  "Sessanta corone.": "Sixty crowns.",
  "È pomeriggio. E adesso?": "It's afternoon. What now?",
  "Mi fa male la testa, vado in farmacia.": "I have a headache, I'm going to the pharmacy.",
  "Mi compro un souvenir.": "I'll buy myself a souvenir.",
  "Buongiorno, che disturbo ha?": "Good afternoon, what's the problem?",
  "Mi fa male la testa.": "I have a headache.",
  "Ecco le pastiglie. Le prenda dopo mangiato.": "Here are the tablets. Take them after meals.",
  "Quanto costa questa tazza?": "How much is this mug?",
  "Centocinquanta corone.": "A hundred and fifty crowns.",
  "La prendo.": "I'll take it.",
  "Ciao! Come stai?": "Hi! How are you?",
  "Ciao, sto bene, e tu?": "Hi, I'm fine, and you?",
  "Che cosa hai fatto oggi?": "What did you do today?",
  "{Sono stato|Sono stata} al Castello di Praga.": "I was at Prague Castle.",
  "{Sono stato|Sono stata} al Museo Nazionale.": "I was at the National Museum.",
  "E che cosa hai mangiato a pranzo?": "And what did you have for lunch?",
  "Ho mangiato gulasch con i canederli.": "I had goulash with dumplings.",
  "Ho mangiato un hot dog.": "I had a hot dog.",
  "Prendi un'altra birra?": "Will you have another beer?",
  "Sì, volentieri.": "Yes, I'd love one.",
  "No, grazie, devo andare a casa.": "No, thanks, I have to go home.",
  "Allora ciao, stammi bene!": "Bye then, take care!",
  "Ciao, anche tu!": "Bye, you too!",
  "Buongiorno! Che cosa le do?": "Good morning! What can I get you?",
  "Ti servono due chili di patate.": "You need two kilos of potatoes.",
  "Due chili di patate, per favore.": "Two kilos of potatoes, please.",
  "Dopo una quantità serve il genitivo: brambory diventa brambor.": "After a quantity you need the genitive: brambory becomes brambor.",
  "Dopo una quantità serve il genitivo plurale: brambor.": "After a quantity you need the genitive plural: brambor.",
  "Kilo è neutro: si dice dvě kila, non dva.": "Kilo is neuter: you say dvě kila, not dva.",
  "Prenda anche i pomodori. Oggi costano meno di ieri.": "Take some tomatoes too. They're cheaper today than yesterday.",
  "Com'è il prezzo dei pomodori (rajčata)?": "What is the price of the tomatoes (rajčata) like?",
  "Oggi costano meno di ieri": "They're cheaper today than yesterday",
  "levný = economico, levnější = più economico; než = di.": "levný = cheap, levnější = cheaper; než = than.",
  "Oggi costano più di ieri": "They're more expensive today than yesterday",
  "Più caro sarebbe dražší. Ha detto levnější.": "More expensive would be dražší. She said levnější.",
  "Oggi costano come ieri": "They cost the same as yesterday",
  "Come ieri sarebbe stejně jako včera. Ha detto levnější než.": "The same as yesterday would be stejně jako včera. She said levnější než.",
  "Sono centoventi corone.": "That's a hundred and twenty crowns.",
  "Hai solo una banconota da mille: chiedi se puoi pagare con quella.": "You only have a thousand-crown note: ask if you can pay with it.",
  "Scusi, non ho spiccioli. Posso pagare con una banconota da mille?": "Sorry, I don't have any change. Can I pay with a thousand-crown note?",
  "Lo strumentale indica il mezzo: tisícovka diventa tisícovkou.": "The instrumental gives the means: tisícovka becomes tisícovkou.",
  "Con l'accusativo sembra che tu voglia pagare mille corone, non con la banconota.": "With the accusative it sounds as if you want to pay a thousand crowns, not with the note.",
  "Il nominativo non va bene: serve lo strumentale, tisícovkou.": "The nominative doesn't work: you need the instrumental, tisícovkou.",
  "Hai due ore di tempo. Che cosa fai?": "You have two hours. What will you do?",
  "Che cosa fai adesso?": "What will you do now?",
  "Vado alla posta: devo spedire un pacco.": "I'm going to the post office: I have to send a parcel.",
  "hai spedito un pacco a Brno,": "you sent a parcel to Brno,",
  "Vado dalla parrucchiera: ho i capelli troppo lunghi.": "I'm going to the hairdresser's: my hair is too long.",
  "ti sei tagliat{o|a} i capelli,": "you had your hair cut,",
  "Buongiorno, che cosa posso fare per lei?": "Good morning, what can I do for you?",
  "Vuoi spedire un pacco a Brno.": "You want to send a parcel to Brno.",
  "Vorrei spedire un pacco a Brno.": "I'd like to send a parcel to Brno.",
  "Chtěl bych è il modo gentile. Poslat è perfettivo: lo fai una volta sola. Do + genitivo: do Brna.": "Chtěl bych is the polite way. Poslat is perfective: you do it just once. Do + genitive: do Brna.",
  "Posílat è imperfettivo (azione ripetuta), e dopo do serve il genitivo: Brna.": "Posílat is imperfective (repeated action), and after do you need the genitive: Brna.",
  "Per le città si usa do, non na: do Brna.": "For towns you use do, not na: do Brna.",
  "Il pacco sarà lì domani, al più tardi venerdì.": "The parcel will be there tomorrow, by Friday at the latest.",
  "Quando arriva il pacco?": "When will the parcel arrive?",
  "Domani, al più tardi venerdì": "Tomorrow, by Friday at the latest",
  "nejpozději = al più tardi: è il superlativo di pozdě.": "nejpozději = at the latest: it's the superlative of pozdě.",
  "Solo venerdì": "Only on Friday",
  "Ha detto prima zítra, domani.": "She first said zítra, tomorrow.",
  "Ieri": "Yesterday",
  "Ieri si dice včera. Ha detto zítra, domani.": "Yesterday is včera. She said zítra, tomorrow.",
  "Buongiorno, allora come tagliamo oggi?": "Good morning, so how are we cutting it today?",
  "Chiedi di accorciarli solo un po'.": "Ask for it to be shortened just a little.",
  "Solo accorciare un po', per favore.": "Just shorten it a little, please.",
  "Zkrátit viene da krátký, corto: rendere più corto.": "Zkrátit comes from krátký, short: to make shorter.",
  "Hai detto «un po' lunghi»: non è una richiesta.": "You said «a bit long»: that's not a request.",
  "Málo vuol dire «poco, troppo poco»: per «un po'» si dice trochu. E serve il perfettivo zkrátit.": "Málo means «little, too little»: for «a little» you say trochu. And you need the perfective zkrátit.",
  "E anche lavarli?": "Shall I wash it too?",
  "Prima di pagare, chiedi quanto costerà.": "Before paying, ask how much it will cost.",
  "Sì, grazie. Quanto costerà?": "Yes, thank you. How much will it cost?",
  "Bude stát: futuro di stát con budu + infinito.": "Bude stát: future of stát with budu + infinitive.",
  "Stálo è al passato: «quanto è costato».": "Stálo is past: «how much did it cost».",
  "Hai chiesto alla parrucchiera quanto costa lei.": "You asked the hairdresser how much she costs.",
  "Studio dentistico, buongiorno.": "Dental surgery, good morning.",
  "Ti fa male un dente: prendi un appuntamento per una visita.": "You have a toothache: make an appointment for a check-up.",
  "Buongiorno, vorrei prendere un appuntamento per una visita.": "Good morning, I'd like to make an appointment for a check-up.",
  "Objednat se na + accusativo: prendere un appuntamento.": "Objednat se na + accusative: to make an appointment.",
  "Sembra che tu voglia ordinare un dente, come al ristorante.": "It sounds as if you want to order a tooth, like at a restaurant.",
  "Dopo objednat se si usa na + accusativo: na prohlídku.": "After objednat se you use na + accusative: na prohlídku.",
  "Può giovedì alle tre?": "Can you come on Thursday at three?",
  "Giovedì lavori: spiegalo e proponi venerdì.": "You work on Thursday: explain and suggest Friday.",
  "Giovedì non posso perché lavoro. Posso solo venerdì.": "I can't on Thursday because I work. I can only on Friday.",
  "Až = non prima di: až v pátek, solo venerdì. E ve čtvrtek prende la e, perché v davanti a čt è difficile da dire.": "Až = not before: až v pátek, only on Friday. And ve čtvrtek takes an e, because v before čt is hard to say.",
  "Il lavoro di giovedì è nel futuro: non puoi usare il passato.": "Thursday's work is in the future: you can't use the past.",
  "Hai invertito i giorni: è giovedì che lavori.": "You swapped the days: it's on Thursday that you work.",
  "Ciao! Andiamo al cinema stasera, o vieni da noi a cena?": "Hi! Shall we go to the cinema tonight, or will you come to us for dinner?",
  "Che cosa preferisci?": "What do you prefer?",
  "Andiamo al cinema.": "Let's go to the cinema.",
  "poi sei andat{o|a} al cinema con Tomáš.": "then you went to the cinema with Tomáš.",
  "Vengo da voi a cena.": "I'll come to you for dinner.",
  "poi hai cenato da Tomáš.": "then you had dinner at Tomáš's.",
  "Buonasera, per che ora?": "Good evening, for what time?",
  "Compra due biglietti per le otto.": "Buy two tickets for eight o'clock.",
  "Due biglietti per le otto, per favore.": "Two tickets for eight o'clock, please.",
  "Lístek è maschile: dva lístky. Per l'orario di uno spettacolo si usa na + accusativo.": "Lístek is masculine: dva lístky. For the time of a show you use na + accusative.",
  "Dvě è per femminili e neutri. Lístek è maschile: dva.": "Dvě is for feminine and neuter nouns. Lístek is masculine: dva.",
  "Non è una forma possibile: si dice na osmou.": "That's not a possible form: you say na osmou.",
  "Allora, ti è piaciuto il film?": "So, did you like the film?",
  "Rispondi che ti è piaciuto molto.": "Answer that you liked it a lot.",
  "Mi è piaciuto molto.": "I liked it a lot.",
  "Come in italiano: il film piace a me. Mi è il dativo.": "Literally «the film was pleasing to me». Mi is the dative.",
  "Hai detto che sei tu a essere piaciut{o|a}.": "You said that you were the one who was liked.",
  "Mě è accusativo. Con líbit se serve se mi.": "Mě is accusative. With líbit se you need se mi.",
  "Mangi carne? Ho fatto le cotolette.": "Do you eat meat? I've made schnitzels.",
  "Non mangi carne, ma ti piacciono le verdure.": "You don't eat meat, but you like vegetables.",
  "Non mangio carne, ma mangio volentieri le verdure.": "I don't eat meat, but I like eating vegetables.",
  "Rád + verbo: fare volentieri. Zelenina all'accusativo diventa zeleninu.": "Rád + verb: to like doing something. Zelenina in the accusative becomes zeleninu.",
  "Nemám = non ho. E dopo mám rád serve l'accusativo: zeleninu.": "Nemám = I don't have. And after mám rád you need the accusative: zeleninu.",
  "Líbit se è per ciò che vedi. Per il cibo si dice mám rád, chutná mi.": "Líbit se is for what you see. For food you say mám rád, chutná mi.",
  "Ecco le verdure al forno. Ti piacciono?": "Here are the roast vegetables. Do you like them?",
  "Di' che sono più buone di quelle del ristorante.": "Say they're better than at the restaurant.",
  "È meglio che al ristorante!": "It's better than at the restaurant!",
  "Dobrý ha un comparativo irregolare: lepší. Il secondo termine si introduce con než.": "Dobrý has an irregular comparative: lepší. The second term is introduced with než.",
  "Dobřejší non esiste: il comparativo è lepší.": "Dobřejší doesn't exist: the comparative is lepší.",
  "Dopo il comparativo si usa než, non jako.": "After the comparative you use než, not jako.",
  "Che cosa farai nel fine settimana?": "What will you do at the weekend?",
  "Di' che andrai in montagna.": "Say you'll go to the mountains.",
  "Andrò in montagna.": "I'll go to the mountains.",
  "I verbi di movimento fanno il futuro con po-: jet diventa pojedu.": "Verbs of motion form the future with po-: jet becomes pojedu.",
  "Con jet non si usa budu: il futuro è pojedu.": "With jet you don't use budu: the future is pojedu.",
  "È passato: Tomáš chiede del futuro.": "It's past: Tomáš is asking about the future.",
  "Allora buonanotte e buon fine settimana!": "Good night then and have a nice weekend!",
  "Ricambia l'augurio.": "Return the good wishes.",
  "Grazie, altrettanto!": "Thanks, you too!",
  "Nápodobně: la risposta perfetta a ogni augurio.": "Nápodobně: the perfect answer to any good wishes.",
  "È sera: dobré ráno è il saluto del mattino presto.": "It's evening: dobré ráno is the early morning greeting.",
  "Tomáš è un amico: niente pane, «signore».": "Tomáš is a friend: no pane, «sir».",
  "Novák, pronto.": "Novák speaking.",
  "Chiami per l'annuncio: chiedi se l'appartamento è ancora libero.": "You're calling about the ad: ask if the flat is still available.",
  "Buongiorno, chiamo per l'annuncio. L'appartamento è ancora libero?": "Good afternoon, I'm calling about the ad. Is the flat still available?",
  "Kvůli vuole il dativo: inzerát diventa inzerátu.": "Kvůli takes the dative: inzerát becomes inzerátu.",
  "Dopo kvůli serve il dativo: inzerátu.": "After kvůli you need the dative: inzerátu.",
  "Pro indica lo scopo o il destinatario. Per il motivo si usa kvůli.": "Pro gives the purpose or the recipient. For the reason you use kvůli.",
  "Sì, lo è. L'affitto è quindicimila più le utenze, e la cauzione sono due affitti.": "Yes, it is. The rent is fifteen thousand plus bills, and the deposit is two months' rent.",
  "Quanto è la cauzione (kauce)?": "How much is the deposit (kauce)?",
  "Trentamila corone": "Thirty thousand crowns",
  "Due affitti da quindicimila: dva nájmy = trentamila.": "Two rents of fifteen thousand: dva nájmy = thirty thousand.",
  "Quindicimila corone": "Fifteen thousand crowns",
  "Quello è un solo affitto. La cauzione sono dva nájmy.": "That's just one month's rent. The deposit is dva nájmy.",
  "Duemila corone": "Two thousand crowns",
  "Dva si riferisce agli affitti, non alle migliaia.": "Dva refers to the rents, not to the thousands.",
  "Ecco il soggiorno e la cucina. Ha qualche domanda?": "Here is the living room and the kitchen. Do you have any questions?",
  "Chiedi gentilmente se potresti tenere un gatto.": "Ask politely if you could keep a cat.",
  "Potrei tenere qui un gatto?": "Could I keep a cat here?",
  "Condizionale: participio + bych. È la forma più gentile per chiedere.": "Conditional: participle + bych. It's the most polite way to ask.",
  "Dopo můžu serve l'infinito: mít.": "After můžu you need the infinitive: mít.",
  "Bych non può stare al primo posto: va in seconda posizione.": "Bych can't be in first place: it goes in second position.",
  "Il gatto va bene. Allora, lo prende?": "A cat is fine. So, will you take it?",
  "Che cosa decidi?": "What do you decide?",
  "Lo prendi subito.": "You take it straight away.",
  "hai preso l'appartamento,": "you took the flat,",
  "Ci vuoi pensare ancora.": "You want to think about it.",
  "ti sei pres{o|a} tempo per l'appartamento,": "you took some time to think about the flat,",
  "Ottimo. Firmiamo il contratto giovedì.": "Great. We'll sign the contract on Thursday.",
  "Chiedi che cosa devi portare.": "Ask what you need to bring.",
  "Che cosa devo portare?": "What do I need to bring?",
  "Porti tutto una volta sola: perfettivo, přinést.": "You bring everything just once: perfective, přinést.",
  "Přinášet è imperfettivo: suona come un'abitudine, ogni volta.": "Přinášet is imperfective: it sounds like a habit, every time.",
  "Dopo musím serve l'infinito, non il participio.": "After musím you need the infinitive, not the participle.",
  "Va bene, ma si faccia sentire entro domani. Gli interessati sono parecchi.": "All right, but let me know by tomorrow. There are quite a few people interested.",
  "Entro quando devi farti sentire?": "By when do you have to get back to him?",
  "Entro domani": "By tomorrow",
  "do + genitivo: do zítřka, entro domani.": "do + genitive: do zítřka, by tomorrow.",
  "Fra una settimana": "In a week",
  "Fra una settimana sarebbe za týden.": "In a week would be za týden.",
  "Non deve richiamare": "You don't have to call back",
  "Ozvěte se è un imperativo: si faccia sentire.": "Ozvěte se is an imperative: get back to me.",
  "Perché vuole lavorare proprio da noi?": "Why do you want to work for us in particular?",
  "Rispondi: ti interessa il loro lavoro e vuoi imparare molto.": "Answer: you're interested in their work and want to learn a lot.",
  "Mi interesso al vostro lavoro e vorrei imparare molto.": "I'm interested in your work and I'd like to learn a lot.",
  "Zajímat se o + accusativo: interessarsi a qualcosa.": "Zajímat se o + accusative: to be interested in something.",
  "La preposizione giusta è o, non na.": "The right preposition is o, not na.",
  "Senza se significa «sono io interessante per il vostro lavoro».": "Without se it means «I am interesting for your work».",
  "Che esperienza ha?": "What experience do you have?",
  "Hai lavorato tre anni in un negozio dove ti occupavi dei clienti.": "You worked for three years in a shop where you looked after customers.",
  "Ho lavorato tre anni in un negozio, dove mi occupavo dei clienti.": "I worked for three years in a shop, where I looked after customers.",
  "Imperfettivo per un'attività durata nel tempo; jsem e se stanno dopo la prima parola.": "Imperfective for an activity that lasted; jsem and se come after the first word.",
  "Který sostituisce un nome, qui serve kde: un luogo.": "Který replaces a noun, here you need kde: a place.",
  "Per un'attività di tre anni serve l'imperfettivo: pracoval, staral se.": "For an activity lasting three years you need the imperfective: pracoval, staral se.",
  "Se le offrissimo il posto, quando potrebbe iniziare?": "If we offered you the job, when could you start?",
  "Potresti iniziare il primo marzo.": "You could start on the first of March.",
  "Potrei iniziare il primo marzo.": "I could start on the first of March.",
  "Le date vogliono il genitivo: prvního března.": "Dates take the genitive: prvního března.",
  "Nelle date si usa il genitivo: prvního března.": "In dates you use the genitive: prvního března.",
  "Dopo kdybych non si usa il futuro, ma il participio: kdybych mohl.": "After kdybych you don't use the future, but the participle: kdybych mohl.",
  "Il colloquio è finito. E adesso?": "The interview is over. What now?",
  "Che cosa fai?": "What will you do?",
  "Vai a restituire le scarpe rotte.": "You go to return the broken shoes.",
  "hai fatto il reclamo per le scarpe": "you complained about the shoes",
  "Vai dalla dottoressa: ti fa male la gola.": "You go to the doctor: you have a sore throat.",
  "sei andat{o|a} dalla dottoressa": "you went to the doctor",
  "Buongiorno, in che cosa posso aiutarla?": "Good afternoon, how can I help you?",
  "Le scarpe comprate la settimana scorsa si sono rotte: vuoi fare reclamo.": "The shoes you bought last week have broken: you want to make a complaint.",
  "La settimana scorsa ho comprato qui delle scarpe e si sono già rotte. Vorrei fare reclamo.": "I bought some shoes here last week and they've already broken. I'd like to make a complaint.",
  "Boty è plurale: il verbo prende -y (rozbily) e il pronome è je.": "Boty is plural: the verb takes -y (rozbily) and the pronoun is je.",
  "L'acquisto è concluso: koupil. E boty è plurale, non singolare.": "The purchase is complete: koupil. And boty is plural, not singular.",
  "Rozbít se è riflessivo qui, e reklamovat non vuole se.": "Rozbít se is reflexive here, and reklamovat doesn't take se.",
  "Ha lo scontrino?": "Do you have the receipt?",
  "Lo scontrino l'hai perso, ma hai l'estratto conto.": "You lost the receipt, but you have the bank statement.",
  "Purtroppo l'ho perso, ma ho l'estratto conto.": "Unfortunately I've lost it, but I have the bank statement.",
  "Účtenka è femminile: il pronome è ji.": "Účtenka is feminine: the pronoun is ji.",
  "Ho è maschile. Účtenka è femminile: ji.": "Ho is masculine. Účtenka is feminine: ji.",
  "Jsem deve stare in seconda posizione: bohužel jsem ji ztratil.": "Jsem must be in second position: bohužel jsem ji ztratil.",
  "Da tre giorni ti fa male la gola e hai la febbre.": "You've had a sore throat and a temperature for three days.",
  "Da tre giorni mi fa male la gola e ho la febbre.": "I've had a sore throat and a temperature for three days.",
  "Bolí mě v krku è l'espressione fissa. Už tři dny usa il presente: l'azione continua.": "Bolí mě v krku is the fixed expression. Už tři dny uses the present: the situation is still going on.",
  "Před vuole lo strumentale (před třemi dny) e vuol dire «tre giorni fa».": "Před takes the instrumental (před třemi dny) and means «three days ago».",
  "Il soggetto non sei tu: è la parte del corpo che fa male.": "The subject isn't you: it's the part of the body that hurts.",
  "Le scrivo una ricetta. Se entro venerdì non migliorasse, torni.": "I'll write you a prescription. If you're not better by Friday, come back.",
  "Che cosa devi fare se venerdì non stai meglio?": "What do you have to do if you're not better by Friday?",
  "Tornare dalla dottoressa": "Go back to the doctor",
  "Kdyby = se (ipotesi); přijďte znovu = torni.": "Kdyby = if (hypothesis); přijďte znovu = come back.",
  "Cambiare ricetta da sol{o|a}": "Change the prescription yourself",
  "Non lo ha detto: ha detto přijďte znovu.": "She didn't say that: she said přijďte znovu.",
  "Aspettare ancora una settimana": "Wait another week",
  "Il termine è do pátku, venerdì.": "The deadline is do pátku, Friday.",
  "Allora, com'è andato il colloquio?": "So, how did the interview go?",
  "Di' che secondo te è andata bene, anche se eri nervos{o|a}.": "Say you think it went well, even though you were nervous.",
  "Credo che sia andata bene, anche se ero nervos{o|a}.": "I think it went well, even though I was nervous.",
  "I když = anche se. Dopo la congiunzione, jsem viene subito.": "I když = even though. After the conjunction, jsem comes straight away.",
  "Jsem sta subito dopo la congiunzione: i když jsem byl.": "Jsem comes right after the conjunction: i když jsem byl.",
  "Protože dà il motivo: come se fosse andata bene grazie al nervosismo.": "Protože gives the reason: as if it went well thanks to your nerves.",
  "Se avessi più tempo, che cosa faresti?": "If you had more time, what would you do?",
  "Rispondi: se avessi più tempo, studieresti di più il ceco.": "Answer: if you had more time, you would study Czech more.",
  "Se avessi più tempo, studierei di più il ceco.": "If I had more time, I would study Czech more.",
  "Kdybych + participio, poi condizionale: ipotesi irreale.": "Kdybych + participle, then the conditional: an unreal hypothesis.",
  "Když budu è una condizione reale: non si combina con il condizionale.": "Když budu is a real condition: it doesn't go with the conditional.",
  "Dopo kdybych non si usa il presente, ma il participio: měl.": "After kdybych you don't use the present, but the participle: měl.",
  "Buongiorno, per che cosa viene?": "Good morning, what have you come for?",
  "Sei qui per chiedere la proroga del permesso di soggiorno.": "You're here to apply for an extension of your residence permit.",
  "Sono venut{o|a} a presentare la domanda di proroga del permesso di soggiorno.": "I've come to submit an application for an extension of my residence permit.",
  "Collocazioni fisse: podat žádost, žádost o + accusativo, povolení k + dativo.": "Fixed collocations: podat žádost, žádost o + accusative, povolení k + dative.",
  "Le preposizioni sono sbagliate: žádost o, povolení k.": "The prepositions are wrong: žádost o, povolení k.",
  "Žádanka è un modulo interno e dát è troppo generico: in ufficio si dice podat žádost.": "Žádanka is an internal form and dát is too general: in an office you say podat žádost.",
  "Purtroppo le manca il documento sull'alloggio, che non può avere più di novanta giorni.": "Unfortunately you're missing the proof of accommodation, which can't be more than ninety days old.",
  "Qual è il problema?": "What is the problem?",
  "Manca un documento recente sull'alloggio": "A recent proof of accommodation is missing",
  "Chybí vám = le manca; nesmí být starší = non può essere più vecchio.": "Chybí vám = you are missing; nesmí být starší = it can't be older.",
  "Deve tornare fra novanta giorni": "You have to come back in ninety days",
  "I novanta giorni sono l'età massima del documento.": "The ninety days are the maximum age of the document.",
  "Il permesso è già scaduto": "The permit has already expired",
  "Non ha parlato di scadenza del permesso: manca un doklad.": "She didn't mention the permit expiring: a doklad is missing.",
  "Senza quello non posso accettare la domanda.": "Without it I can't accept the application.",
  "Chiedi con tatto se puoi consegnarlo in un secondo momento.": "Ask tactfully if you can hand it in later.",
  "Sarebbe possibile presentarlo in seguito?": "Would it be possible to submit it later?",
  "Bylo by možné: forma impersonale e cortese. Doložit è il verbo degli uffici.": "Bylo by možné: an impersonal, polite form. Doložit is the verb used in offices.",
  "Dopo můžu serve l'infinito: doložit.": "After můžu you need the infinitive: doložit.",
  "Corretto, ma troppo colloquiale per un ufficio.": "Correct, but too colloquial for an office.",
  "Sì, ma il termine è di quindici giorni dal giorno di recapito dell'avviso.": "Yes, but the deadline is fifteen days from the day the notice is delivered.",
  "Da quando si contano i quindici giorni?": "From when are the fifteen days counted?",
  "Da quando ricevi l'avviso": "From when you receive the notice",
  "Doručení = recapito; výzva = invito ufficiale.": "Doručení = delivery; výzva = official request.",
  "Da oggi": "From today",
  "Ha detto ode dne doručení, non ode dneška.": "She said ode dne doručení, not ode dneška.",
  "Dalla scadenza del permesso": "From the expiry of the permit",
  "Non ha parlato di scadenza: il riferimento è doručení.": "She didn't talk about expiry: the reference is doručení.",
  "In mattinata hai ancora due cose. Quale è più importante?": "You still have two things to do this morning. Which is more important?",
  "Dove vai?": "Where are you going?",
  "In banca: ti hanno addebitato due volte la stessa somma.": "To the bank: they charged you the same amount twice.",
  "in banca hai contestato un addebito": "at the bank you disputed a charge",
  "In ufficio: il progetto è in ritardo.": "To the office: the project is behind schedule.",
  "in riunione hai difeso la tua proposta": "at the meeting you defended your proposal",
  "Buongiorno, come posso aiutarla?": "Good morning, how can I help you?",
  "Spiega il problema e chiedi la restituzione.": "Explain the problem and ask for a refund.",
  "Dal mio conto è stata addebitata due volte la stessa somma. Ne chiedo la restituzione.": "The same amount has been debited from my account twice. I'm asking for a refund.",
  "Passivo: byla stržena concorda con částka, femminile. Tipico del linguaggio formale.": "Passive: byla stržena agrees with částka, feminine. Typical of formal language.",
  "Il participio deve concordare con částka: byla stržena.": "The participle must agree with částka: byla stržena.",
  "Non si addebita il conto, ma una somma dal conto: z účtu.": "You don't debit the account, but an amount from the account: z účtu.",
  "Dobbiamo verificare il reclamo. La pratica può durare fino a trenta giorni.": "We have to look into the complaint. The process can take up to thirty days.",
  "Va bene, ma vuoi che te lo confermino per iscritto.": "All right, but you want them to confirm it in writing.",
  "Capisco. Vorrei che me lo confermaste per iscritto.": "I understand. I'd like you to confirm it to me in writing.",
  "Abyste è una forma unica: aby + ste.": "Abyste is a single form: aby + ste.",
  "Errore classico, anche dei cechi: si scrive abyste, mai aby jste.": "A classic mistake, even among Czechs: it's written abyste, never aby jste.",
  "Dopo chtít con un'altra persona si usa aby, non že.": "After chtít with another person you use aby, not že.",
  "Il progetto è in ritardo. Che cosa propone?": "The project is behind schedule. What do you suggest?",
  "Proponi di spostare la scadenza, perché il team riesca a testare tutto.": "Suggest moving the deadline, so that the team can test everything.",
  "Proporrei di spostare la scadenza, perché il team riesca a testare tutto.": "I would suggest moving the deadline, so that the team can test everything.",
  "Aby + participio esprime lo scopo; soggetto diverso: aby tým stihl.": "Aby + participle expresses purpose; different subject: aby tým stihl.",
  "Abych è per io. Il soggetto è tým: aby.": "Abych is for «I». The subject is tým: aby.",
  "Dopo aby si usa il participio, non il futuro: stihl.": "After aby you use the participle, not the future: stihl.",
  "Non sono d'accordo. Il cliente non lo accetterebbe.": "I don't agree. The client wouldn't accept it.",
  "Non sei d'accordo: rispondi con cortesia ma resta sulla tua idea.": "You don't agree: answer politely but stick to your idea.",
  "Capisco le vostre preoccupazioni, tuttavia penso che sia l'unica soluzione.": "I understand your concerns, nevertheless I think it's the only solution.",
  "Přesto introduce la contrapposizione: riconosci l'obiezione e confermi la tua idea.": "Přesto introduces the contrast: you acknowledge the objection and confirm your idea.",
  "Protože dà una causa: la frase perde senso. Serve un contrasto: přesto.": "Protože gives a cause: the sentence loses its meaning. You need a contrast: přesto.",
  "Troppo aggressivo per una riunione: blbost è volgare.": "Too aggressive for a meeting: blbost is vulgar.",
  "Scrivi una e-mail al proprietario, il signor Novák: la caldaia è guasta. Scegli l'inizio.": "Write an email to the landlord, Mr Novák: the boiler is broken. Choose the opening.",
  "Egregio signor Novák, vorrei segnalarLe un guasto alla caldaia.": "Dear Mr Novák, I would like to report a fault with the boiler.",
  "Nell'intestazione si usa il vocativo: pane Nováku. Vás maiuscolo è cortesia.": "In the greeting you use the vocative: pane Nováku. Capital Vás is a courtesy.",
  "Nell'intestazione serve il vocativo: Vážený pane Nováku.": "The greeting needs the vocative: Vážený pane Nováku.",
  "Ahoj e v háji sono da amici, non per un'e-mail formale.": "Ahoj and v háji are for friends, not for a formal email.",
  "Concludi l'e-mail in modo formale.": "End the email formally.",
  "La ringrazio in anticipo. Cordiali saluti": "Thank you in advance. Kind regards",
  "Děkuji (non děkuju) nel ceco scritto. S pozdravem è la chiusura standard.": "Děkuji (not děkuju) in written Czech. S pozdravem is the standard closing.",
  "Čau è da amici, e nello scritto formale si usa děkuji.": "Čau is for friends, and in formal writing you use děkuji.",
  "Děkovat za + accusativo: za vyřízení.": "Děkovat za + accusative: za vyřízení.",
  "Pensi che le auto in centro dovrebbero essere vietate?": "Do you think cars should be banned in the centre?",
  "Sei d'accordo solo in parte: dipende dal trasporto pubblico.": "You only partly agree: it depends on public transport.",
  "Fino a un certo punto sono d'accordo con te, ma dipende da come funzionerà il trasporto.": "Up to a point I agree with you, but it depends on how transport will work.",
  "Záležet na + locativo: záleží na tom, jak… Do jisté míry attenua l'accordo.": "Záležet na + locative: záleží na tom, jak… Do jisté míry softens the agreement.",
  "Záležet vuole il locativo: na tom, non na to.": "Záležet takes the locative: na tom, not na to.",
  "Si dice do jisté míry e souhlasit s + strumentale: s tebou.": "You say do jisté míry and souhlasit s + instrumental: s tebou.",
  "Se avessi saputo quanto è caro il parcheggio qui, non avrei mai comprato la macchina.": "If I had known how expensive parking is here, I would never have bought the car.",
  "Petr ha comprato la macchina?": "Did Petr buy the car?",
  "Sì, e se n'è pentito": "Yes, and he regrets it",
  "Kdybych býval věděl: condizionale passato, parla di un fatto già accaduto.": "Kdybych býval věděl: past conditional, about something that has already happened.",
  "No, non l'ha ancora comprata": "No, he hasn't bought it yet",
  "Býval věděl indica il passato: ormai l'ha comprata.": "Býval věděl refers to the past: he has already bought it.",
  "Sì, e ne è contento": "Yes, and he's happy with it",
  "Nikdy bych si nekoupil: è un rimpianto.": "Nikdy bych si nekoupil: it's a regret.",
  "E allora che cosa devo fare?": "So what should I do?",
  "Consiglialo: al suo posto, la venderesti.": "Give him advice: in his place, you would sell it.",
  "Al posto tuo la venderei.": "If I were you, I'd sell it.",
  "Na tvém místě + condizionale: l'espressione del consiglio.": "Na tvém místě + conditional: the expression for giving advice.",
  "L'espressione fissa usa na: na tvém místě.": "The fixed expression uses na: na tvém místě.",
  "Serve il condizionale: non sei davvero al suo posto.": "You need the conditional: you aren't really in his place.",
  "Benvenut{o|a} in studio. Vive in Cechia da dieci anni. Che cosa l'ha sorpres{o|a} di più?": "Welcome to the studio. You've lived in Czechia for ten years. What surprised you most?",
  "Rispondi con un registro curato: ti ha colpito quanto qui si tenga alla privacy.": "Answer in a careful register: you were struck by how much people here value their privacy.",
  "Mi ha sorpres{o|a} soprattutto quanto qui le persone tengano alla privacy.": "What surprised me most is how much people here value their privacy.",
  "Cenit si + genitivo: soukromí (uguale nella forma, ma è genitivo).": "Cenit si + genitive: soukromí (same form, but it's genitive).",
  "Cenit si non vuole lo strumentale, ma il genitivo: soukromí.": "Cenit si doesn't take the instrumental, but the genitive: soukromí.",
  "Si deve stare in seconda posizione nella frase: jak moc si tu lidé.": "Si must be in second position in the clause: jak moc si tu lidé.",
  "A molti stranieri il ceco sembra arabo. E a lei?": "Many foreigners find Czech is all Greek to them. And you?",
  "Che cosa significa «španělská vesnice»?": "What does «španělská vesnice» mean?",
  "Una cosa incomprensibile": "Something incomprehensible",
  "Španělská vesnice corrisponde all'italiano «è arabo per me».": "Španělská vesnice corresponds to the English «it's all Greek to me».",
  "Un bel posto per le vacanze": "A nice place for a holiday",
  "Non si parla di vacanze: è un modo di dire.": "It's not about holidays: it's an idiom.",
  "Una lingua simile allo spagnolo": "A language similar to Spanish",
  "La Spagna non c'entra: indica qualcosa di oscuro.": "Spain has nothing to do with it: it means something obscure.",
  "E la burocrazia ceca?": "And Czech bureaucracy?",
  "Critica con tatto, senza offendere nessuno in diretta.": "Criticise tactfully, without offending anyone live on air.",
  "Direi che sotto questo aspetto si potrebbe ancora migliorare qualcosa.": "I'd say that in this respect a few things could still be improved.",
  "Řekl bych attenua, leccos è vago e dalo by se è impersonale: critica educata.": "Řekl bych softens, leccos is vague and dalo by se is impersonal: polite criticism.",
  "Na houby è colloquiale, stonato in un'intervista alla radio.": "Na houby is colloquial, out of place in a radio interview.",
  "Zlepšitelná è un calco innaturale: nessuno parla così.": "Zlepšitelná is an unnatural calque: nobody talks like that.",
  "Per il pomeriggio hai due inviti. Dove vai?": "You have two invitations for the afternoon. Where will you go?",
  "All'assemblea di condominio: vogliono aumentare il fondo riparazioni.": "To the residents' meeting: they want to increase the repair fund.",
  "all'assemblea di condominio hai tenuto testa ai vicini": "at the residents' meeting you stood up to the neighbours",
  "Al convegno: presenti una ricerca.": "To the conference: you're presenting some research.",
  "al convegno hai difeso la tua ricerca": "at the conference you defended your research",
  "Propongo di aumentare di un terzo il contributo al fondo riparazioni.": "I propose increasing the contribution to the repair fund by a third.",
  "Obietta formalmente: l'aumento peserebbe troppo su molti proprietari.": "Object formally: the increase would weigh too heavily on many owners.",
  "Mi permetta di obiettare che un simile aumento graverebbe in modo sproporzionato su molti proprietari.": "Allow me to object that such an increase would place a disproportionate burden on many owners.",
  "Řada + genitivo plurale all'accusativo: řadu vlastníků. Neúměrně è il termine giusto per il registro.": "Řada + genitive plural, in the accusative: řadu vlastníků. Neúměrně is the right word for the register.",
  "Řada è l'oggetto del verbo: accusativo, řadu.": "Řada is the object of the verb: accusative, řadu.",
  "Inizio formale e fine da pub: il registro stride.": "A formal beginning and a pub ending: the register clashes.",
  "Eh già, facile parlare per lei, che abita al pianterreno!": "Well, that's easy for you to say, you live on the ground floor!",
  "Che cosa vuol dire la vicina?": "What does the neighbour mean?",
  "Per te è facile parlare": "It's easy for you to talk",
  "To se vám to mluví: costruzione ironica, «facile per lei».": "To se vám to mluví: an ironic construction, «easy for you».",
  "Parli molto bene": "You speak very well",
  "Non è un complimento: il tono è ironico.": "It's not a compliment: the tone is ironic.",
  "Stai parlando troppo piano": "You're speaking too quietly",
  "Non parla del volume: se vám to mluví è ironia.": "It's not about volume: se vám to mluví is irony.",
  "Per favore, calma. Vuole rispondere?": "Please, calm down. Would you like to respond?",
  "Riporta la discussione sul punto, senza alzare i toni.": "Bring the discussion back to the point, without raising the tone.",
  "Lasciamo da parte le allusioni personali e atteniamoci ai fatti.": "Let's leave personal remarks aside and stick to the facts.",
  "Držet se věci = restare in tema. La prima persona plurale coinvolge tutti.": "Držet se věci = to stay on topic. The first person plural includes everyone.",
  "Od věci significa «a sproposito»: l'esatto contrario.": "Od věci means «beside the point»: the exact opposite.",
  "Alza i toni invece di calmarli.": "It raises the tone instead of calming things down.",
  "Non pensa che le sue conclusioni siano un po' affrettate?": "Don't you think your conclusions are a bit hasty?",
  "Ammetti il limite, ma difendi il risultato.": "Admit the limitation, but defend the result.",
  "Ammetto che il campione era limitato, tuttavia i risultati mostrano una tendenza chiara.": "I admit the sample was limited, nevertheless the results show a clear trend.",
  "Připouštím… nicméně: concedi e poi ti opponi. È la struttura classica della replica.": "Připouštím… nicméně: you concede and then you object. It's the classic structure of a reply.",
  "Jelikož dà una causa: qui serve un contrasto, nicméně.": "Jelikož gives a cause: here you need a contrast, nicméně.",
  "Tudíž significa «quindi»: il legame logico è sbagliato.": "Tudíž means «therefore»: the logical link is wrong.",
  "Quindi da parte sua è stato un po' un colpo alla cieca?": "So on your part it was a bit of a shot in the dark?",
  "Che cosa vuol dire il moderatore?": "What does the moderator mean?",
  "Un tentativo alla cieca": "A blind attempt",
  "Výstřel do tmy: agire senza sapere se funzionerà.": "Výstřel do tmy: acting without knowing whether it will work.",
  "Un grande successo": "A great success",
  "È il contrario di una cosa sicura, non un successo.": "It's the opposite of a sure thing, not a success.",
  "Un esperimento fatto di notte": "An experiment done at night",
  "È in senso figurato: la notte non c'entra.": "It's figurative: night has nothing to do with it.",
  "Ciao, oggi sono proprio distrutta, non ho voglia di andare da nessuna parte.": "Hi, I'm completely shattered today, I don't feel like going anywhere.",
  "Com'è Hana stasera?": "How is Hana tonight?",
  "Distrutta dalla stanchezza": "Exhausted",
  "Vyřízený in senso colloquiale: stremato.": "Vyřízený in colloquial use: worn out.",
  "Ha sbrigato tutto": "She has got everything done",
  "Falsa pista: vyřídit è sbrigare, ma detto di una persona vuol dire stremata.": "False trail: vyřídit means to deal with, but said of a person it means worn out.",
  "È arrabbiata": "She's angry",
  "Arrabbiata si dice naštvaná.": "Angry is naštvaná.",
  "Da nessuna parte, davvero. A meno che tu non mi convinca.": "Nowhere, really. Unless you talk me into it.",
  "Rispondi in modo amichevole: proponi almeno un caffè.": "Answer in a friendly way: suggest at least a coffee.",
  "Ti capisco. Ci prendiamo almeno un caffè, no?": "I understand. We'll at least have a coffee, won't we?",
  "Dáme kafe: parlato naturale, con kafe al posto di káva.": "Dáme kafe: natural spoken Czech, with kafe instead of káva.",
  "Corretto, ma è un'amica: suona come una lettera d'ufficio.": "Correct, but she's a friend: it sounds like an official letter.",
  "Káva dovrebbe essere all'accusativo, e dejme suona strano: dáme kafe.": "Káva should be in the accusative, and dejme sounds odd: dáme kafe.",
  "Senti, scrivo una mail al capo. Ho scritto: ho lavorato con quei nuovi. Così non posso metterlo, vero?": "Listen, I'm writing an email to my boss. I wrote: I worked with those new people. I can't put it like that, can I?",
  "Hana ti chiede di riscriverlo in ceco standard per una mail: «s těma novejma lidma».": "Hana asks you to rewrite it in standard Czech for an email: «s těma novejma lidma».",
  "La forma giusta è: s těmi novými lidmi.": "The right form is: s těmi novými lidmi.",
  "Nello scritto lo strumentale plurale è -ými, -ími: těmi novými lidmi.": "In writing the instrumental plural is -ými, -ími: těmi novými lidmi.",
  "Forma ibrida: novýma è ancora parlato. Serve novými.": "Hybrid form: novýma is still spoken. You need novými.",
  "Těma e lidma sono parlati: servono těmi e lidmi.": "Těma and lidma are spoken forms: you need těmi and lidmi.",
  "Allora, pensi che andrà tutto bene?": "So, do you think everything will go well?",
  "Chiudi con il proverbio giusto: non dire gatto finché non è nel sacco.": "Finish with the right proverb: don't count your chickens before they hatch.",
  "Non dire gatto se non ce l'hai nel sacco.": "Don't count your chickens before they hatch (literally: don't say hop until you've jumped over).",
  "Il proverbio ha questa forma fissa, con il perfettivo: nepřeskočíš.": "The proverb has this fixed form, with the perfective: nepřeskočíš.",
  "Il proverbio guarda al futuro: nepřeskočíš, non il passato.": "The proverb looks to the future: nepřeskočíš, not the past.",
  "Il proverbio dice hop, e serve il perfettivo: nepřeskočíš.": "The proverb says hop, and you need the perfective: nepřeskočíš.",
  "Abiti a Praga da poco e oggi hai mille commissioni: mercato, posta o parrucchiere, dentista, e la sera con Tomáš. Userai il passato, il futuro e i confronti.": "You've only recently moved to Prague and today you have a thousand errands: market, post office or hairdresser, dentist, and the evening with Tomáš. You'll use the past, the future and comparisons.",
  "Una giornata di commissioni:": "A day of errands:",
  "Cerchi casa, hai un colloquio di lavoro e la sera vedi Eva. Serviranno il condizionale, le frasi con který e kdyby, e l'aspetto giusto del verbo.": "You're looking for a flat, you have a job interview and in the evening you see Eva. You'll need the conditional, sentences with který and kdyby, and the right aspect of the verb.",
  "Una giornata importante:": "An important day:",
  "Ufficio stranieri, banca o riunione, una e-mail formale e una discussione al pub. Conta il registro: passivo, frasi con aby, ceco scritto e cortesia nel disaccordo.": "Foreigners' office, bank or meeting, a formal email and a discussion at the pub. Register matters: passive, sentences with aby, written Czech and politeness when you disagree.",
  "Una giornata di carte e discussioni:": "A day of paperwork and discussions:",
  "Vivi qui da dieci anni: intervista alla radio, assemblea di condominio o convegno, poi Hana. Modi di dire, sfumature, e il passaggio fra ceco formale e ceco parlato.": "You've lived here for ten years: a radio interview, a residents' meeting or a conference, then Hana. Idioms, nuances, and switching between formal and spoken Czech.",
  "Una giornata da quasi-ceco:": "An almost-Czech day:",
  "Livello": "Level",
  "La metta in magazzino, per favore.": "Put it in the storeroom, please.",
  "do + genitivo: sklad diventa skladu. Dejte è l’imperativo di cortesia.": "do + genitive: sklad becomes skladu. Dejte is the polite imperative.",
  "Ve skladu indica dove sta una cosa; per il movimento verso un luogo serve do + genitivo.": "Ve skladu says where something is; for movement towards a place you need do + genitive.",
  "Dopo do serve il genitivo (skladu), e al fornitore si dà del lei: dejte.": "After do you need the genitive (skladu), and you address the supplier formally: dejte.",
  "Buongiorno! Le porto la verdura. Dove la metto?": "Good morning! I've brought the vegetables. Where shall I put them?",
  "Digli di metterla nel magazzino (sklad).": "Tell him to put them in the storeroom (sklad).",
  "Sì, li hanno portati stamattina.": "Yes, they brought them this morning.",
  "Přivezli: passato, terza persona plurale, come l’italiano «li hanno portati».": "Přivezli: past tense, third person plural, «they brought them».",
  "Zítra vuol dire «domani»: non va con il passato.": "Zítra means «tomorrow»: it doesn't go with the past.",
  "Rohlíky è plurale: l’aggettivo fa čerstvé. Čerstvý è la forma parlata, ma si scrive čerstvé.": "Rohlíky is plural: the adjective is čerstvé. Čerstvý is the spoken form, but it's written čerstvé.",
  "Buongiorno! Oggi ha i panini freschi?": "Good morning! Do you have fresh rolls today?",
  "Rispondi di sì: li hanno portati stamattina.": "Say yes: they brought them this morning.",
  "Vuole il pane intero o metà?": "Do you want a whole loaf or half?",
  "Půlku: accusativo di půlka, è l’oggetto di chcete.": "Půlku: accusative of půlka, it's the object of chcete.",
  "Dopo chcete serve l’accusativo: půlka diventa půlku.": "After chcete you need the accusative: půlka becomes půlku.",
  "Chleba è maschile: celý chleba, non celou.": "Chleba is masculine: celý chleba, not celou.",
  "Allora mi dia sei panini e del pane.": "Then give me six rolls and some bread.",
  "Chiedile se vuole il pane intero o metà (půlka).": "Ask her if she wants a whole loaf or half (půlka).",
  "Cinquantacinque corone.": "Fifty-five crowns.",
  "Da cinque in su si usa korun, il genitivo plurale.": "From five upwards you use korun, the genitive plural.",
  "La signora Dvořáková ha comprato panini e mezzo pane.": "Mrs Dvořáková bought rolls and half a loaf.",
  "Koruny si usa solo con 2, 3 e 4. Con 55: korun.": "Koruny is used only with 2, 3 and 4. With 55: korun.",
  "Korunu è accusativo singolare («una corona»): con 55 serve korun.": "Korunu is accusative singular («one crown»): with 55 you need korun.",
  "Basta la metà. Quanto fa?": "Half is enough. How much is that?",
  "Sei panini a 4 corone e mezzo pane a 31: fa 55 corone.": "Six rolls at 4 crowns and half a loaf at 31: that's 55 crowns.",
  "Sì, sono là accanto alle mele.": "Yes, they're over there next to the apples.",
  "vedle + genitivo: jablka diventa jablek.": "vedle + genitive: jablka becomes jablek.",
  "Vedle vuole il genitivo plurale: jablek.": "Vedle takes the genitive plural: jablek.",
  "Jablkách è locativo (v jablkách): vedle vuole il genitivo, jablek.": "Jablkách is locative (v jablkách): vedle takes the genitive, jablek.",
  "Ciao! Hai banane?": "Hi! Have you got bananas?",
  "Dagli del tu anche tu: sì, sono là accanto alle mele.": "Use the informal «you» back: yes, they're over there next to the apples.",
  "Trentanove corone al chilo.": "Thirty-nine crowns a kilo.",
  "Per il prezzo unitario si usa za + accusativo: za kilo, za kus.": "For the unit price you use za + accusative: za kilo, za kus.",
  "Per il prezzo si dice za kilo: «per un chilo».": "For the price you say za kilo: «per kilo».",
  "Con 39 si usa korun: koruny solo con 2, 3, 4.": "With 39 you use korun: koruny only with 2, 3, 4.",
  "Super. E quanto costa al chilo?": "Great. And how much are they a kilo?",
  "Costano 39 corone al chilo.": "They're 39 crowns a kilo.",
  "Purtroppo il terminale oggi non funziona. Hai contanti?": "Unfortunately the card machine isn't working today. Have you got cash?",
  "Hotovost = contanti. A chi ti dà del tu rispondi con il tu: máš.": "Hotovost = cash. To someone who uses the informal «you», answer the same way: máš.",
  "Uno studente ha comprato un chilo di banane.": "A student bought a kilo of bananas.",
  "Nefunguju è «io non funziono»: il soggetto è il terminale, quindi nefunguje.": "Nefunguju means «I don't work»: the subject is the card machine, so nefunguje.",
  "Mít vuole l’accusativo: hotovost, uguale al nominativo.": "Mít takes the accusative: hotovost, same as the nominative.",
  "Allora dammene circa un chilo. Posso pagare con la carta?": "Then give me about a kilo. Can I pay by card?",
  "Oggi il lettore di carte non funziona: chiedigli se ha contanti.": "The card reader isn't working today: ask him if he has cash.",
  "Purtroppo oggi non ci sono, arrivano solo domani.": "Unfortunately there aren't any today, they only arrive tomorrow.",
  "Až zítra: «solo domani, non prima». Přijdou: futuro di přijít.": "Až zítra: «only tomorrow, not before». Přijdou: future of přijít.",
  "Přišly è passato: con zítra serve il futuro, přijdou.": "Přišly is past: with zítra you need the future, přijdou.",
  "Jahody è plurale: nejsou jahody.": "Jahody is plural: nejsou jahody.",
  "Buongiorno, ha fragole?": "Good morning, do you have strawberries?",
  "Le fragole sono finite: digli che oggi non ci sono, arrivano solo domani.": "The strawberries have run out: tell him there aren't any today, they only arrive tomorrow.",
  "Prenda i lamponi, oggi sono molto dolci.": "Take the raspberries, they're very sweet today.",
  "Maliny è femminile plurale: sladké.": "Maliny is feminine plural: sladké.",
  "Malinami è strumentale: serve l’accusativo, maliny.": "Malinami is instrumental: you need the accusative, maliny.",
  "Maliny è femminile plurale: sladké. Sladký va con un maschile singolare.": "Maliny is feminine plural: sladké. Sladký goes with a masculine singular.",
  "Peccato. E che cosa mi consiglia al loro posto?": "Pity. And what would you recommend instead?",
  "Consigliagli i lamponi (maliny): oggi sono molto dolci.": "Recommend the raspberries (maliny): they're very sweet today.",
  "Abbiamo biscotti per cani. In tutto fa ottantanove corone.": "We have dog biscuits. Altogether that's eighty-nine crowns.",
  "Dohromady: «in tutto». Bude to…: il totale.": "Dohromady: «altogether». Bude to…: the total.",
  "Un signore con il cane ha preso lamponi e biscotti per cani.": "A man with a dog took raspberries and dog biscuits.",
  "Mít vuole l’accusativo: psí piškoty. Il genitivo psích piškotů va dopo una quantità.": "Mít takes the accusative: psí piškoty. The genitive psích piškotů goes after a quantity.",
  "Jsme vuol dire «siamo»: hai detto «siamo biscotti per cani».": "Jsme means «we are»: you said «we are dog biscuits».",
  "D’accordo, una vaschetta. E non ha qualcosa per il cane?": "All right, one punnet. And don't you have something for the dog?",
  "Hai dei biscotti per cani (psí piškoty): diglielo e di’ il totale, 89 corone.": "You have dog biscuits (psí piškoty): tell him and give the total, 89 crowns.",
  "Dodici corone al pezzo.": "Twelve crowns each.",
  "Za kus: «al pezzo». Con 12: korun.": "Za kus: «each». With 12: korun.",
  "Con dodici: korun. Koruny solo con 2, 3, 4.": "With twelve: korun. Koruny only with 2, 3, 4.",
  "Il prezzo è per un pezzo: za kus, al singolare.": "The price is for one piece: za kus, in the singular.",
  "Buongiorno. Quanto costano quelle pesche?": "Good morning. How much are those peaches?",
  "Costano 12 corone al pezzo.": "They're 12 crowns each.",
  "Ecco, scegli tu.": "Here you are, you choose.",
  "Ai bambini si dà del tu: máš, vyber si.": "You use the informal «you» with children: máš, vyber si.",
  "Tieni, ecco la pesca grande.": "Here, have the big peach.",
  "Na! («tieni!») si dice ai bambini e agli amici.": "Na! («here!») is said to children and friends.",
  "Così dai del lei: a una bambina si dà del tu.": "That's the formal «you»: with a little girl you use the informal one.",
  "Mamma, voglio quella pesca grande!": "Mummy, I want that big peach!",
  "Offri la pesca alla bambina dandole del tu.": "Offer the peach to the girl using the informal «you».",
  "Sì, eccolo. Fa quarantotto corone.": "Yes, here it is. That's forty-eight crowns.",
  "Dělá to…: «fa…», per dire il totale.": "Dělá to…: «that makes…», to give the total.",
  "Una mamma con la bambina ha comprato quattro pesche.": "A mum with her little girl bought four peaches.",
  "Il sacchetto è uno solo: tady je, non tady jsou.": "There is only one bag: tady je, not tady jsou.",
  "Korunách è locativo: dopo il numero serve korun.": "Korunách is locative: after the number you need korun.",
  "Allora quattro pesche, per favore. Ha un sacchetto di carta?": "Four peaches then, please. Do you have a paper bag?",
  "Dalle il sacchetto e di’ il totale: quattro pesche fanno 48 corone.": "Give her the bag and the total: four peaches make 48 crowns.",
  "L’acqua naturale è qui, nel frigo.": "The still water is here, in the fridge.",
  "Neperlivá = naturale, perlivá = gassata. V lednici: locativo di lednice.": "Neperlivá = still, perlivá = sparkling. V lednici: locative of lednice.",
  "Dopo v (stato in luogo) serve il locativo: v lednici.": "After v (being in a place) you need the locative: v lednici.",
  "Perlivá è gassata: lei la vuole senza bollicine, neperlivá.": "Perlivá is sparkling: she wants it without bubbles, neperlivá.",
  "Buongiorno… voglio… acqua? Senza bollicine?": "Hello… I want… water? Without bubbles?",
  "Vuole acqua non gassata (neperlivá): dille che è qui, nel frigo.": "She wants still water (neperlivá): tell her it's here, in the fridge.",
  "Venticinque corone.": "Twenty-five crowns.",
  "Numeri chiari e semplici aiutano chi impara il ceco, proprio come te!": "Clear, simple numbers help people who are learning Czech, just like you!",
  "Una turista ha comprato una bottiglia d’acqua.": "A tourist bought a bottle of water.",
  "Korunu è accusativo singolare: con 25 si usa korun.": "Korunu is accusative singular: with 25 you use korun.",
  "Korunami è strumentale («con le corone»): il prezzo è dvacet pět korun.": "Korunami is instrumental («with crowns»): the price is dvacet pět korun.",
  "Grazie. Quanto… costa?": "Thanks. How much… is it?",
  "Una bottiglia costa 25 corone. Dillo chiaro e semplice.": "A bottle costs 25 crowns. Say it clearly and simply.",
  "Bene, ma oggi c’è poca gente perché piove.": "Fine, but there aren't many people today because it's raining.",
  "Málo + genitivo plurale: lidé diventa lidí.": "Málo + genitive plural: lidé becomes lidí.",
  "Dopo málo serve il genitivo: málo lidí.": "After málo you need the genitive: málo lidí.",
  "Pršelo è passato: piove adesso, quindi prší.": "Pršelo is past: it's raining now, so prší.",
  "Ciao! Allora, come vanno gli affari?": "Hi! So, how's business?",
  "Rispondi che va bene, ma oggi c’è poca gente perché piove.": "Answer that it's going well, but there aren't many people today because it's raining.",
  "Quindi venti deca di formaggio e dieci di prosciutto.": "So twenty decagrams of cheese and ten of ham.",
  "Deka (dieci grammi) vuole il genitivo: sýra, šunky.": "Deka (ten grams) takes the genitive: sýra, šunky.",
  "Dopo una quantità serve il genitivo: sýra, šunky.": "After a quantity you need the genitive: sýra, šunky.",
  "Il formaggio è uno: genitivo singolare sýra, šunky. Sýrů e šunek sono plurali.": "The cheese is one: genitive singular sýra, šunky. Sýrů and šunek are plural.",
  "Ci credo. Allora mi dia venti deca di formaggio e dieci di prosciutto.": "I believe it. Then give me twenty decagrams of cheese and ten of ham.",
  "Ripeti l’ordine per conferma.": "Repeat the order to confirm.",
  "Saranno novantacinque corone.": "That'll be ninety-five crowns.",
  "Bude to…: «sarà…», il modo più comune per dire il totale.": "Bude to…: «that'll be…», the most common way to give the total.",
  "Il signor Novák ha preso formaggio e prosciutto.": "Mr Novák took cheese and ham.",
  "Byl è passato: per il totale si usa bude to.": "Byl is past: for the total you use bude to.",
  "Con 95 si usa korun.": "With 95 you use korun.",
  "Esatto. Quanto sarà?": "Exactly. How much will it be?",
  "Formaggio 56 corone e prosciutto 39: in tutto 95 corone.": "Cheese 56 crowns and ham 39: altogether 95 crowns.",
  "Sì, glielo preparo per domattina.": "Yes, I'll have it ready for you tomorrow morning.",
  "Připravím: perfettivo al presente, vale come futuro. Vám: dativo, «a lei».": "Připravím: perfective in the present form, it works as the future. Vám: dative, «for you».",
  "A chi prepari? A lui: dativo vám, non accusativo vás.": "Who are you preparing it for? For him: dative vám, not accusative vás.",
  "Per dire «per domani» si usa na zítra.": "To say «for tomorrow» you use na zítra.",
  "Buongiorno, per domani avrei bisogno di dieci chili di cipolle e cinque di carote. Sarebbe possibile?": "Good morning, for tomorrow I'd need ten kilos of onions and five of carrots. Would that be possible?",
  "Rispondi di sì: glielo prepari per domattina.": "Say yes: you'll have it ready for him tomorrow morning.",
  "Certo. Mi può dare il numero della sua ditta?": "Of course. Could you give me your company number?",
  "Vaší firmy: genitivo di vaše firma, «della sua ditta».": "Vaší firmy: genitive of vaše firma, «of your company».",
  "Un cuoco ha ordinato cipolle e carote per domani.": "A cook ordered onions and carrots for tomorrow.",
  "Serve il genitivo: il numero di chi? Vaší firmy.": "You need the genitive: whose number? Vaší firmy.",
  "Con un cliente che ti dà del lei, usa il lei anche tu: můžete.": "With a customer who uses the formal «you», use it too: můžete.",
  "Ottimo. E potrei pagare con fattura?": "Great. And could I pay by invoice?",
  "Sì: chiedigli il numero della sua azienda (IČO).": "Yes: ask him for his company number (IČO).",
  "Mi scusi. Gliele cambio subito.": "I'm sorry. I'll exchange them for you straight away.",
  "Omlouvám se: «mi scuso». Je = le (le mele, accusativo plurale).": "Omlouvám se: «I apologise». Je = them (the apples, accusative plural).",
  "Le mele sono plurale: je, non ho (lo).": "The apples are plural: je, not ho (it).",
  "Per scusarsi si dice omlouvám se, oppure promiňte.": "To apologise you say omlouvám se, or promiňte.",
  "Buongiorno. Ieri ho comprato qui delle mele e due erano marce.": "Good morning. Yesterday I bought some apples here and two were rotten.",
  "Scusati e offri di cambiargliele subito.": "Apologise and offer to exchange them straight away.",
  "Non c’è di che. Arrivederci!": "You're welcome. Goodbye!",
  "Není zač: «non c’è di che», la risposta a děkuju.": "Není zač: «you're welcome», the answer to děkuju.",
  "Il signor Kříž ha avuto mele nuove al posto di quelle marce.": "Mr Kříž got new apples instead of the rotten ones.",
  "Si dice není zač; «není co» vuol dire «non c’è niente».": "You say není zač; «není co» means «there's nothing».",
  "Dobrou noc è «buonanotte»: si dice solo la sera tardi.": "Dobrou noc means «good night»: you only say it late in the evening.",
  "Grazie, è gentile da parte sua.": "Thank you, that's kind of you.",
  "Rispondi «non c’è di che» e salutalo.": "Say «you're welcome» and say goodbye to him.",
  "Sì, è nel secondo scaffale a sinistra.": "Yes, it's on the second shelf on the left.",
  "v + locativo: druhý regál diventa druhém regálu.": "v + locative: druhý regál becomes druhém regálu.",
  "Dopo v (stato in luogo) serve il locativo: v druhém regálu.": "After v (being in a place) you need the locative: v druhém regálu.",
  "Do indica il movimento verso un luogo; qui è stato in luogo: v druhém regálu.": "Do shows movement towards a place; here it's about location: v druhém regálu.",
  "Buongiorno, ha il grano saraceno?": "Good morning, do you have buckwheat?",
  "Sì: è nel secondo scaffale a sinistra.": "Yes: it's on the second shelf on the left.",
  "Sì che ce l’abbiamo, è là accanto al prezzemolo.": "Of course we do, it's over there next to the parsley.",
  "vedle + genitivo: petržel diventa petržele.": "vedle + genitive: petržel becomes petržele.",
  "Vedle vuole il genitivo: petržele.": "Vedle takes the genitive: petržele.",
  "Petrželí è strumentale: vedle vuole il genitivo, petržele.": "Petrželí is instrumental: vedle takes the genitive, petržele.",
  "Grazie. E non ha dell’aneto fresco?": "Thank you. And don't you have any fresh dill?",
  "Sì: è là, accanto al prezzemolo (petržel).": "Yes: it's over there, next to the parsley (petržel).",
  "Grazie. Ecco ventotto corone di resto.": "Thank you. Here's twenty-eight crowns change.",
  "Zpátky: «di resto», letteralmente «indietro». Con 28: korun.": "Zpátky: «change», literally «back». With 28: korun.",
  "La signora Olena ha comprato grano saraceno e aneto.": "Mrs Olena bought buckwheat and dill.",
  "Con 28 si usa korun.": "With 28 you use korun.",
  "A una cliente adulta che non conosci si dà del lei: máte.": "With an adult customer you don't know, use the formal «you»: máte.",
  "Ottimo. Allora il grano saraceno e un mazzetto di aneto. Ecco cento corone.": "Great. The buckwheat and a bunch of dill then. Here's a hundred crowns.",
  "Il totale è 72 corone: dalle 28 corone di resto.": "The total is 72 crowns: give her 28 crowns change.",
  "Va bene, gliele do a metà prezzo.": "All right, I'll let you have them at half price.",
  "Za polovic: «a metà prezzo». Vám = a lei, je = le (le banane).": "Za polovic: «at half price». Vám = to you, je = them (the bananas).",
  "A chi dai? Dativo: vám.": "Who are you giving them to? Dative: vám.",
  "Le banane sono plurale: je, non ho.": "The bananas are plural: je, not ho.",
  "Buongiorno, non mi farebbe uno sconto su quelle banane? Sono già un po’ scure.": "Good morning, could you give me a discount on those bananas? They're already a bit brown.",
  "Daglieli a metà prezzo (za polovic).": "Let him have them at half price (za polovic).",
  "Trenta corone.": "Thirty crowns.",
  "Třicet + genitivo plurale: korun.": "Třicet + genitive plural: korun.",
  "Il signor Horák ha avuto banane a metà prezzo.": "Mr Horák got bananas at half price.",
  "Con 30 si usa korun.": "With 30 you use korun.",
  "Třicátá è un ordinale («trentesima»): il prezzo è třicet korun.": "Třicátá is an ordinal («thirtieth»): the price is třicet korun.",
  "È gentile da parte sua. Allora quanto fa?": "That's kind of you. So how much is it?",
  "Un chilo e mezzo a metà prezzo: 30 corone.": "A kilo and a half at half price: 30 crowns.",
  "Sono venuti molti clienti e sono piuttosto stanc{o|a}.": "A lot of customers came and I'm rather tired.",
  "Hodně + genitivo plurale (zákazníků), e il verbo va al neutro singolare: přišlo.": "Hodně + genitive plural (zákazníků), and the verb goes in the neuter singular: přišlo.",
  "È stata una giornata piena.": "It was a busy day.",
  "Dopo hodně serve il genitivo (zákazníků) e il verbo al neutro: přišlo.": "After hodně you need the genitive (zákazníků) and the verb in the neuter: přišlo.",
  "Attenzione al genere: parli di te al {maschile|femminile}.": "Watch the gender: you talk about yourself in the {masculine|feminine}.",
  "Allora, com’è andata oggi?": "So, how did it go today?",
  "Rispondi che sono venuti tanti clienti e sei stanc{o|a}.": "Answer that a lot of customers came and you're tired.",
  "Hai un negozio di frutta, verdura e alimentari. Ogni giorno entrano clienti diversi: servili, consiglia, di’ i prezzi e dai il resto. A fine giornata conti l’incasso.": "You have a shop selling fruit, vegetables and groceries. Every day different customers come in: serve them, give advice, tell them the prices and give them their change. At the end of the day you count the takings.",
  "Una giornata in negozio:": "A day in the shop:",
  "Il negozio": "The shop",
  "Kč incassate": "CZK taken",
  "Hai incassato {n} Kč.": "You took {n} CZK.",
  "Clienti conosciuti finora: {a} su {b}": "Customers met so far: {a} of {b}",
  "Ti restano {n} clienti da conoscere: domani ne entreranno altri.": "You still have {n} customers to meet: tomorrow others will come in.",
  "Conosci tutti i clienti del quartiere.": "You know all the customers in the neighbourhood.",
  "Negoziante alle prime armi": "Beginner shopkeeper",
  "Ottim{o|a} negoziante": "Excellent shopkeeper",
  "{Il re|La regina} del quartiere!": "{The king|The queen} of the neighbourhood!"
};
