'use strict';

/* Testi e contenuti del gioco. */
const TR = {
 "cs": {
  "Dove abita Marie?": "Kde bydlí Marie?",
  "A che piano è l'appartamento?": "V kterém patře je byt?",
  "Che cosa fa la gatta tutto il giorno?": "Co dělá kočka celý den?",
  "Chi ha segnato il gol?": "Kdo dal gól?",
  "A che ora è cominciata la partita?": "V kolik hodin začal zápas?",
  "Quante persone c'erano allo stadio?": "Kolik lidí bylo na stadionu?",
  "Quando pioverà?": "Kdy bude pršet?",
  "Quanti gradi ci saranno nel pomeriggio?": "Kolik stupňů bude odpoledne?",
  "Che cosa devi portare?": "Co si máš vzít?",
  "Che cosa non c'è oggi nel negozio?": "Co dnes v obchodě nemají?",
  "Quante uova vuole?": "Kolik vajec chce?",
  "Come torna a casa?": "Jak jde domů?",
  "Chi scrive la lettera?": "Kdo píše dopis?",
  "Chi arriva domenica?": "Kdo přijede v neděli?",
  "Che cosa fa il nonno?": "Co dělá dědeček?",
  "Quale materia non gli piace?": "Který předmět nemá rád?",
  "In che classe è?": "Do které třídy chodí?",
  "A che ora torna a casa?": "V kolik hodin jde domů?",
  "Dove lavora la signora Nováková?": "Kde pracuje paní Nováková?",
  "Quanti anni ha Tereza?": "Kolik let je Tereze?",
  "Dove vanno nel fine settimana?": "Kam jezdí o víkendu?",
  "Che cosa è chiuso?": "Co bude zavřené?",
  "Quando riapre?": "Kdy znovu otevřou?",
  "Dove si possono restituire i libri?": "Kam můžete vrátit knihy?",
  "A che ora parte il treno?": "V kolik hodin jede vlak?",
  "Quanto dura il viaggio?": "Jak dlouho trvá cesta?",
  "Dove pranzano?": "Kde mají oběd?",
  "Quante uova servono?": "Kolik vajec potřebujete?",
  "Com'è la padella?": "Jaká musí být pánev?",
  "Con che cosa si servono?": "S čím se podávají?",
  "Chi ha segnato il gol della vittoria?": "Kdo dal vítězný gól?",
  "Per chi gioca Hrubý?": "Za koho hraje Hrubý?",
  "Quando è entrato in campo Kolář?": "Kdy přišel Kolář na hřiště?",
  "Dove è stato visto l'ultima volta?": "Kde ho viděli naposledy?",
  "Di che cosa ha paura Rex?": "Čeho se Rex bojí?",
  "Di che colore è il collare?": "Jakou barvu má obojek?",
  "Ogni quanto passa il tram la domenica?": "Jak často pojede tramvaj v neděli?",
  "Che cosa succede di notte?": "Co bude v noci?",
  "Che cosa cambia nel prezzo del biglietto?": "Co se změní u ceny jízdenky?",
  "Perché il viaggio è stato così lungo?": "Proč cesta trvala tak dlouho?",
  "Che cosa hanno fatto i primi tre giorni?": "Co dělali první tři dny?",
  "Come vogliono viaggiare la prossima volta?": "Jak chtějí cestovat příště?",
  "Ogni quanto si lavora di sabato?": "Jak často se pracuje v sobotu?",
  "Che cosa NON è necessario?": "Co NENÍ nutné?",
  "A che ora apre il negozio?": "V kolik hodin obchod otevírá?",
  "Che cosa ha detto la dottoressa?": "Co řekla lékařka?",
  "Quanto ha aspettato?": "Jak dlouho čekal?",
  "Che cosa deve bere?": "Co má pít?",
  "Perché Kateřina si è trasferita?": "Proč se Kateřina přestěhovala?",
  "Chi suona la tromba?": "Kdo hraje na trubku?",
  "Com'è il nuovo appartamento rispetto al vecchio?": "Jaký je nový byt ve srovnání se starým?",
  "Che cosa non è piaciuto all'autore?": "Co se autorovi nelíbilo?",
  "Perché ci tornerà?": "Proč se tam vrátí?",
  "Quando è chiuso il caffè?": "Kdy je kavárna zavřená?",
  "Quando ha preso il nome di Carlo?": "Kdy dostal jméno Karlův?",
  "Quante statue ci sono?": "Kolik je na mostě soch?",
  "Chi può passare oggi sul ponte?": "Kdo dnes může přes most?",
  "Che cosa devono portare i vicini?": "Co mají sousedé přinést?",
  "Che cosa succede se piove?": "Co bude, když bude pršet?",
  "Chi organizza la festa?": "Kdo akci pořádá?",
  "Com'era il risultato alla fine dei tempi regolamentari?": "Jaký byl stav na konci základní hrací doby?",
  "Chi ha sbagliato il rigore?": "Kdo nedal penaltu?",
  "Dove ha tirato Panenka?": "Kam Panenka vystřelil?",
  "Che cosa è costato meno dell'anno scorso?": "Co je levnější než loni?",
  "Com'è stato il risultato rispetto alle previsioni?": "Jaký byl výsledek ve srovnání s předpovědí?",
  "Che cosa potrebbe far risalire i prezzi?": "Co může ceny znovu zvednout?",
  "Chi ha vinto la causa?": "Kdo spor vyhrál?",
  "Che cosa deve comunque fare la vicina?": "Co musí sousedka přesto udělat?",
  "Il signor Krejčí farà ricorso?": "Odvolá se pan Krejčí?",
  "Chi ha annullato il viaggio?": "Kdo zájezd zrušil?",
  "Che cosa chiede il signor Vrba?": "Co pan Vrba žádá?",
  "Perché rifiuta il buono?": "Proč poukaz odmítá?",
  "Che cosa NON ha confermato lo studio?": "Co studie NEPOTVRDILA?",
  "Che cosa conta di più secondo lo studio?": "Co je podle studie nejdůležitější?",
  "Per chi non valgono i risultati?": "Pro koho výsledky neplatí?",
  "Che cosa c'è nella valigetta?": "Co je v kufříku?",
  "Perché la controllora non gli chiede niente?": "Proč se ho průvodčí na nic neptá?",
  "Che cosa cambia oggi?": "Co je dnes jinak?",
  "Che cosa nascerà sul terreno?": "Co na pozemku vznikne?",
  "Chi ha voluto il garage?": "Kdo prosadil garáž?",
  "Quando cominceranno i lavori?": "Kdy začne stavba?",
  "Dove partono gli autobus di sabato?": "Odkud jedou autobusy v sobotu?",
  "Che cosa è vietato sugli autobus?": "Co autobusy nevezou?",
  "Che cosa va cambiato alla cassa?": "Co je třeba vyměnit u pokladny?",
  "Che cosa pensa oggi delle spume e dei gel?": "Co si dnes myslí o pěnách a gelech?",
  "Qual è stato il suo riconoscimento più grande?": "Co bylo jeho největší ocenění?",
  "Che cosa ha detto la signora della svíčková?": "Co řekla paní o svíčkové?",
  "Dove la polizia ha fermato il corteo?": "Kde policie průvod zastavila?",
  "Quanti giorni dopo c'è stato lo sciopero generale?": "Za kolik dní byla generální stávka?",
  "Dov'era Václav Havel all'inizio del 1989?": "Kde byl Václav Havel začátkem roku 1989?",
  "← Menu": "← Menu",
  "Punti": "Body",
  "Leggi e ricorda": "Čti a pamatuj si",
  "Hai poco tempo per leggere un brano in ceco. Poi il testo sparisce e devi rispondere a 3 domande.": "Na přečtení českého textu máš málo času. Potom text zmizí a odpovíš na 3 otázky.",
  "Livello": "Úroveň",
  "Semplice": "Lehká",
  "Medio": "Střední",
  "Difficile": "Těžká",
  "Inizia a leggere": "Začít číst",
  "Ho finito di leggere": "Hotovo, přečteno",
  "giuste": "správně",
  "punti": "body",
  "brani letti": "přečtené texty",
  "Prossimo brano": "Další text",
  "Cambia livello": "Změnit úroveň",
  "Brani letti a questo livello: {n}. Risposte giuste: {a} su {b}.": "Přečtené texty na této úrovni: {n}. Správné odpovědi: {a} z {b}.",
  "Domanda {a} di {b}": "Otázka {a} z {b}",
  "Giusto": "Správně",
  "La risposta giusta è: {a}": "Správná odpověď: {a}",
  "Nel testo:": "V textu:",
  "Avanti": "Dál",
  "Vedi il risultato": "Zobrazit výsledek",
  "Perfetto!": "Výborně!",
  "Rileggi con calma": "Přečti si to v klidu znovu",
  "Bene, ma qualcosa è sfuggito": "Dobře, ale něco ti uniklo",
  "Dove va Petr?": "Kam jede Petr?",
  "Dove ha comprato il biglietto?": "Kde si koupil lístek?",
  "Che cosa mangia in treno?": "Co jí ve vlaku?",
  "Che cosa fa male a Jana?": "Co Janu bolí?",
  "Quanti giorni deve restare a casa?": "Kolik dní musí zůstat doma?",
  "Quanti anni compie Tomáš?": "Kolik let bude Tomášovi?",
  "Che torta prepara la mamma?": "Jaký dort peče maminka?",
  "Che cosa desidera Tomáš?": "Co si Tomáš přeje?",
  "Che cosa ordina Martin?": "Co si objedná Martin?",
  "Che cosa bevono?": "Co pijí?",
  "Come pagano?": "Jak zaplatí?",
  "Perché Klára si è trasferita?": "Proč se Klára přestěhovala?",
  "Quanto ci mette per andare al lavoro?": "Jak dlouho jí trvá cesta do práce?",
  "Dove lava i vestiti?": "Kde pere prádlo?",
  "Dove ha perso il portafoglio?": "Kde ztratil peněženku?",
  "Che cosa ha fatto subito?": "Co udělal hned?",
  "Che cosa mancava nel portafoglio?": "Co v peněžence chybělo?",
  "Quando va al corso?": "Kdy chodí na kurz?",
  "Che cosa è più difficile per lei?": "Co je pro ni nejtěžší?",
  "Che cosa le consiglia l'insegnante?": "Co jí radí učitel?",
  "A chi manda il pacco?": "Komu posílá balík?",
  "Quando arriverà il pacco?": "Kdy balík dorazí?",
  "Chi ha proposto la parola «robot»?": "Kdo navrhl slovo robot?",
  "Come voleva chiamarli all'inizio Karel Čapek?": "Jak jim chtěl Karel Čapek původně říkat?",
  "Che cosa vuol dire «robota»?": "Co znamená slovo robota?",
  "Di che colore è la linea B?": "Jakou barvu má linka B?",
  "Quale linea si sta costruendo?": "Která linka se staví?",
  "Che cosa ha di speciale la stazione Náměstí Míru?": "Čím je zvláštní stanice Náměstí Míru?",
  "Chi scoprì le sorgenti, secondo la leggenda?": "Kdo podle pověsti objevil prameny?",
  "Quanto è calda la sorgente Vřídlo?": "Jak teplý je pramen Vřídlo?",
  "Che cosa si mangia bevendo l'acqua?": "Co se jí k vodě?",
  "Perché il Krtek quasi non parla?": "Proč krtek skoro nemluví?",
  "Chi ha dato le voci ai personaggi?": "Kdo namluvil hlasy postav?",
  "Dove è andato il Krtek nel 2011?": "Kam se Krteček podíval v roce 2011?",
  "Quando vanno al mercato?": "Kdy jdou na trh?",
  "Che cosa riceve gratis il bambino?": "Co dostane dítě zadarmo?",
  "Quanto pagano?": "Kolik platí?",
  "Quanti anni ha Bobík?": "Kolik je Bobíkovi let?",
  "Dove dorme Bobík la sera?": "Kde Bobík večer spí?",
  "Che cosa non piace a Bobík?": "Co nemá Bobík rád?",
  "Perché Pavla ha cambiato lavoro?": "Proč Pavla změnila práci?",
  "Dove lavora adesso Pavla?": "Kde Pavla pracuje teď?",
  "Che cosa è cambiato con lo stipendio?": "Jak se změnil její plat?",
  "In quali montagne sono andati?": "Do kterých hor jeli?",
  "A che ora sono partiti a piedi?": "V kolik hodin vyšli?",
  "Com’era il tempo in cima?": "Jaké bylo počasí nahoře?",
  "Chi ha suggerito la parola «robot»?": "Kdo vymyslel slovo robot?",
  "Che cosa significava «robota»?": "Co znamenalo slovo robota?",
  "Come voleva chiamarli prima Čapek?": "Jak je chtěl Čapek nazvat původně?",
  "Chi ha costruito l’orologio astronomico?": "Kdo orloj sestrojil?",
  "Che cosa fa lo scheletro?": "Co dělá kostlivec?",
  "Quando sono arrivate le statue degli apostoli?": "Kdy přibyly sochy apoštolů?"
 },
 "uk": {
  "Dove abita Marie?": "Де живе Марія?",
  "A Brno": "У Брні",
  "A che piano è l'appartamento?": "На якому поверсі квартира?",
  "Al terzo piano": "На третьому поверсі",
  "Che cosa fa la gatta tutto il giorno?": "Що робить кішка цілий день?",
  "Dorme": "Спить",
  "Chi ha segnato il gol?": "Хто забив гол?",
  "Novák": "Новак",
  "A che ora è cominciata la partita?": "О котрій почався матч?",
  "Alle tre": "О третій",
  "Quante persone c'erano allo stadio?": "Скільки людей було на стадіоні?",
  "Mille": "Тисяча",
  "Quando pioverà?": "Коли йтиме дощ?",
  "La sera": "Увечері",
  "Quanti gradi ci saranno nel pomeriggio?": "Скільки градусів буде вдень?",
  "Dieci": "Десять",
  "Che cosa devi portare?": "Що треба взяти?",
  "L'ombrello": "Парасольку",
  "Che cosa non c'è oggi nel negozio?": "Чого сьогодні немає в магазині?",
  "Il latte": "Молока",
  "Quante uova vuole?": "Скільки яєць він хоче?",
  "Sei": "Шість",
  "Come torna a casa?": "Як він повертається додому?",
  "A piedi": "Пішки",
  "Chi scrive la lettera?": "Хто пише листа?",
  "La nonna": "Бабуся",
  "Chi arriva domenica?": "Хто приїде в неділю?",
  "La zia Jana": "Тітка Яна",
  "Che cosa fa il nonno?": "Що робить дідусь?",
  "Lavora in giardino": "Працює в саду",
  "Quale materia non gli piace?": "Який предмет йому не подобається?",
  "La geografia": "Географія",
  "In che classe è?": "У якому він класі?",
  "In quinta": "У п’ятому",
  "A che ora torna a casa?": "О котрій він іде додому?",
  "Alle due": "О другій",
  "Dove lavora la signora Nováková?": "Де працює пані Новакова?",
  "In ospedale": "У лікарні",
  "Quanti anni ha Tereza?": "Скільки років Терезі?",
  "Otto": "Вісім",
  "Dove vanno nel fine settimana?": "Куди вони їздять на вихідних?",
  "Al cottage": "На дачу",
  "Che cosa è chiuso?": "Що буде зачинено?",
  "La biblioteca": "Бібліотека",
  "Quando riapre?": "Коли знову відкриють?",
  "Lunedì": "У понеділок",
  "Dove si possono restituire i libri?": "Куди можна повернути книжки?",
  "Nella cassetta vicino alla porta": "У скриньку біля дверей",
  "A che ora parte il treno?": "О котрій їде потяг?",
  "Alle nove": "О дев’ятій",
  "Quanto dura il viaggio?": "Скільки триває поїздка?",
  "Quaranta minuti": "Сорок хвилин",
  "Dove pranzano?": "Де вони обідають?",
  "Al ristorante": "У ресторані",
  "Quante uova servono?": "Скільки яєць потрібно?",
  "Due": "Два",
  "Com'è la padella?": "Якою має бути сковорода?",
  "Calda": "Гарячою",
  "Con che cosa si servono?": "З чим їх подають?",
  "Con la marmellata": "З варенням",
  "Chi ha segnato il gol della vittoria?": "Хто забив переможний гол?",
  "Kolář": "Коларж",
  "Per chi gioca Hrubý?": "За кого грає Грубий?",
  "Per la Viktoria": "За «Вікторію»",
  "Quando è entrato in campo Kolář?": "Коли Коларж вийшов на поле?",
  "Nel secondo tempo": "У другому таймі",
  "Dove è stato visto l'ultima volta?": "Де його бачили востаннє?",
  "Vicino al parco giochi": "Біля дитячого майданчика",
  "Di che cosa ha paura Rex?": "Чого боїться Рекс?",
  "Delle auto": "Автомобілів",
  "Di che colore è il collare?": "Якого кольору нашийник?",
  "Rosso": "Червоного",
  "Ogni quanto passa il tram la domenica?": "Як часто їздитиме трамвай у неділю?",
  "Ogni quindici minuti": "Кожні п’ятнадцять хвилин",
  "Che cosa succede di notte?": "Що буде вночі?",
  "La linea non circola": "Лінія не їздитиме",
  "Che cosa cambia nel prezzo del biglietto?": "Що зміниться в ціні квитка?",
  "Niente, resta uguale": "Нічого, вона залишається такою самою",
  "Perché il viaggio è stato così lungo?": "Чому поїздка тривала так довго?",
  "C'era una lunga coda in autostrada": "На автомагістралі був затор",
  "Che cosa hanno fatto i primi tre giorni?": "Що вони робили перші три дні?",
  "Hanno giocato a carte": "Грали в карти",
  "Come vogliono viaggiare la prossima volta?": "Як вони хочуть подорожувати наступного разу?",
  "In aereo": "Літаком",
  "Ogni quanto si lavora di sabato?": "Як часто працюють у суботу?",
  "Una volta al mese": "Раз на місяць",
  "Che cosa NON è necessario?": "Що НЕ обов’язково?",
  "Avere esperienza": "Мати досвід",
  "A che ora apre il negozio?": "О котрій відкривається магазин?",
  "Alle sette": "О сьомій",
  "Che cosa ha detto la dottoressa?": "Що сказала лікарка?",
  "È solo un raffreddore": "Це лише застуда",
  "Quanto ha aspettato?": "Як довго він чекав?",
  "Quasi un'ora": "Майже годину",
  "Che cosa deve bere?": "Що вона має пити?",
  "Molto tè": "Багато чаю",
  "Perché Kateřina si è trasferita?": "Чому Катержина переїхала?",
  "Ha trovato un nuovo lavoro": "Отримала нову роботу",
  "Chi suona la tromba?": "Хто грає на трубі?",
  "Il signor Horák": "Пан Горак",
  "Com'è il nuovo appartamento rispetto al vecchio?": "Яка нова квартира порівняно зі старою?",
  "Più piccolo e più caro": "Менша й дорожча",
  "Che cosa non è piaciuto all'autore?": "Що не сподобалося авторові?",
  "Il servizio lento": "Повільне обслуговування",
  "Perché ci tornerà?": "Чому він туди повернеться?",
  "Per il giardino": "Через сад",
  "Quando è chiuso il caffè?": "Коли кав’ярня зачинена?",
  "Quando ha preso il nome di Carlo?": "Коли він отримав назву Карлів?",
  "Nell'Ottocento": "У дев’ятнадцятому столітті",
  "Quante statue ci sono?": "Скільки на мосту статуй?",
  "Trenta": "Тридцять",
  "Chi può passare oggi sul ponte?": "Хто сьогодні може пройти мостом?",
  "Solo i pedoni": "Лише пішоходи",
  "Che cosa devono portare i vicini?": "Що мають принести сусіди?",
  "Un'insalata o qualcosa di dolce": "Салат або щось солодке",
  "Che cosa succede se piove?": "Що буде, якщо йтиме дощ?",
  "Vanno nella saletta comune": "Перейдуть до клубної кімнати",
  "Chi organizza la festa?": "Хто організовує захід?",
  "Il comitato del condominio": "Комітет мешканців будинку",
  "Com'era il risultato alla fine dei tempi regolamentari?": "Який був рахунок наприкінці основного часу?",
  "Due a due": "Два-два",
  "Chi ha sbagliato il rigore?": "Хто не забив пенальті?",
  "Hoeness": "Генес",
  "Dove ha tirato Panenka?": "Куди пробив Паненка?",
  "In mezzo alla porta": "У центр воріт",
  "Che cosa è costato meno dell'anno scorso?": "Що дешевше, ніж торік?",
  "Frutta e verdura": "Фрукти й овочі",
  "Com'è stato il risultato rispetto alle previsioni?": "Яким був результат порівняно з прогнозом?",
  "I prezzi sono saliti meno del previsto": "Ціни зростали повільніше, ніж очікували",
  "Che cosa potrebbe far risalire i prezzi?": "Що може знову підняти ціни?",
  "L'aumento dell'energia in inverno": "Дорожча енергія взимку",
  "Chi ha vinto la causa?": "Хто виграв суд?",
  "La vicina": "Сусідка",
  "Che cosa deve comunque fare la vicina?": "Що сусідка все ж мусить зробити?",
  "Potare i rami oltre la recinzione": "Обрізати гілки, що звисають через паркан",
  "Il signor Krejčí farà ricorso?": "Чи подасть пан Крейчі апеляцію?",
  "Non ha ancora deciso": "Ще не вирішив",
  "Chi ha annullato il viaggio?": "Хто скасував поїздку?",
  "L'agenzia di viaggi": "Туристична агенція",
  "Che cosa chiede il signor Vrba?": "Чого вимагає пан Врба?",
  "La restituzione dell'intera somma": "Повернення всієї суми",
  "Perché rifiuta il buono?": "Чому він відмовляється від ваучера?",
  "In estate sarà all'estero": "Улітку буде за кордоном",
  "Che cosa NON ha confermato lo studio?": "Чого дослідження НЕ підтвердило?",
  "Che tutti abbiano bisogno di otto ore": "Що кожному потрібно вісім годин",
  "Che cosa conta di più secondo lo studio?": "Що, згідно з дослідженням, найважливіше?",
  "La regolarità": "Регулярність",
  "Per chi non valgono i risultati?": "Для кого результати не чинні?",
  "Per bambini e adolescenti": "Для дітей і підлітків",
  "Che cosa c'è nella valigetta?": "Що у валізці?",
  "La foto di una donna": "Фотографія жінки",
  "Perché la controllora non gli chiede niente?": "Чому провідниця його ні про що не питає?",
  "Lo conosce, viaggia regolarmente": "Знає його, він їздить регулярно",
  "Che cosa cambia oggi?": "Що сьогодні інакше?",
  "Per la prima volta esce in città": "Уперше виходить у місто",
  "Che cosa nascerà sul terreno?": "Що постане на ділянці?",
  "Un parco, con sotto un garage": "Парк, а під ним гараж",
  "Chi ha voluto il garage?": "Хто домігся гаража?",
  "Gli imprenditori della zona": "Місцеві підприємці",
  "Quando cominceranno i lavori?": "Коли почнеться будівництво?",
  "Non prima della prossima primavera": "Не раніше наступної весни",
  "Dove partono gli autobus di sabato?": "Звідки їдуть автобуси в суботу?",
  "Dalla stazione degli autobus": "З автовокзалу",
  "Che cosa è vietato sugli autobus?": "Чого не перевозять автобуси?",
  "Le biciclette": "Велосипедів",
  "Che cosa va cambiato alla cassa?": "Що треба обміняти в касі?",
  "Le prenotazioni del posto": "Плацкарти",
  "Che cosa pensa oggi delle spume e dei gel?": "Що він сьогодні думає про піни й гелі?",
  "Non li consiglierebbe": "Не порадив би їх",
  "Qual è stato il suo riconoscimento più grande?": "Що було його найбільшою нагородою?",
  "Le parole di una vecchia signora": "Слова старої пані",
  "Che cosa ha detto la signora della svíčková?": "Що пані сказала про svíčková?",
  "Sa di quella di sua madre": "На смак як у її мами",
  "Dove la polizia ha fermato il corteo?": "Де поліція зупинила ходу?",
  "In Národní třída": "На Národní třída",
  "Quanti giorni dopo c'è stato lo sciopero generale?": "Через скільки днів був загальний страйк?",
  "Dieci giorni dopo": "Через десять днів",
  "Dov'era Václav Havel all'inizio del 1989?": "Де був Вацлав Гавел на початку 1989 року?",
  "In prigione": "У в’язниці",
  "← Menu": "← Меню",
  "Punti": "Бали",
  "Leggi e ricorda": "Читай і запам’ятовуй",
  "Hai poco tempo per leggere un brano in ceco. Poi il testo sparisce e devi rispondere a 3 domande.": "У тебе мало часу, щоб прочитати чеський текст. Потім він зникне, і треба відповісти на 3 запитання.",
  "Livello": "Рівень",
  "Semplice": "Легкий",
  "Medio": "Середній",
  "Difficile": "Складний",
  "Inizia a leggere": "Почати читати",
  "Ho finito di leggere": "Готово, прочитано",
  "giuste": "правильно",
  "punti": "бали",
  "brani letti": "прочитані тексти",
  "Prossimo brano": "Наступний текст",
  "Cambia livello": "Змінити рівень",
  "Brani letti a questo livello: {n}. Risposte giuste: {a} su {b}.": "Прочитано текстів на цьому рівні: {n}. Правильних відповідей: {a} з {b}.",
  "Domanda {a} di {b}": "Запитання {a} з {b}",
  "Giusto": "Правильно",
  "La risposta giusta è: {a}": "Правильна відповідь: {a}",
  "Nel testo:": "У тексті:",
  "Avanti": "Далі",
  "Vedi il risultato": "Переглянути результат",
  "Perfetto!": "Чудово!",
  "Rileggi con calma": "Перечитай спокійно",
  "Bene, ma qualcosa è sfuggito": "Добре, але дещо вислизнуло",
  "Dove va Petr?": "Куди їде Петр?",
  "A Olomouc": "До Оломоуца",
  "Dove ha comprato il biglietto?": "Де він купив квиток?",
  "Al distributore automatico": "В автоматі",
  "Che cosa mangia in treno?": "Що він їсть у потязі?",
  "Un panino (rohlík)": "Рогалик",
  "Che cosa fa male a Jana?": "Що болить Яні?",
  "La gola": "Горло",
  "Quanti giorni deve restare a casa?": "Скільки днів вона мусить бути вдома?",
  "Tre giorni": "Три дні",
  "Tè": "Чай",
  "Quanti anni compie Tomáš?": "Скільки років виповнюється Томашу?",
  "Che torta prepara la mamma?": "Який торт пече мама?",
  "Una torta al cioccolato": "Шоколадний торт",
  "Che cosa desidera Tomáš?": "Чого бажає Томаш?",
  "Una bici nuova": "Новий велосипед",
  "Che cosa ordina Martin?": "Що замовляє Мартін?",
  "Formaggio fritto": "Смажений сир",
  "Che cosa bevono?": "Що вони п’ють?",
  "Limonata": "Лимонад",
  "Come pagano?": "Як вони платять?",
  "Con la carta": "Карткою",
  "Perché Klára si è trasferita?": "Чому Клара переїхала?",
  "Per un lavoro nuovo": "Через нову роботу",
  "Quanto ci mette per andare al lavoro?": "Скільки часу вона добирається на роботу?",
  "Venti minuti": "Двадцять хвилин",
  "Dove lava i vestiti?": "Де вона пере одяг?",
  "Dalla vicina": "У сусідки",
  "Dove ha perso il portafoglio?": "Де він загубив гаманець?",
  "Sul tram": "У трамваї",
  "Che cosa ha fatto subito?": "Що він зробив одразу?",
  "Ha bloccato la carta": "Заблокував картку",
  "Che cosa mancava nel portafoglio?": "Чого бракувало в гаманці?",
  "I soldi": "Гроші",
  "Quando va al corso?": "Коли вона ходить на курс?",
  "Martedì e giovedì": "У вівторок і четвер",
  "Che cosa è più difficile per lei?": "Що для неї найважче?",
  "I casi e le vocali lunghe": "Відмінки й довгі голосні",
  "Che cosa le consiglia l'insegnante?": "Що їй радить учитель?",
  "Leggere di più": "Більше читати",
  "A chi manda il pacco?": "Кому він надсилає посилку?",
  "Alla nonna": "Бабусі",
  "Quasi quaranta minuti": "Майже сорок хвилин",
  "Quando arriverà il pacco?": "Коли прийде посилка?",
  "Entro due giorni": "Протягом двох днів",
  "Chi ha proposto la parola «robot»?": "Хто запропонував слово «робот»?",
  "Josef Čapek": "Йозеф Чапек",
  "Come voleva chiamarli all'inizio Karel Čapek?": "Як Карел Чапек спочатку хотів їх назвати?",
  "Labori": "Labori",
  "Che cosa vuol dire «robota»?": "Що означає слово «robota»?",
  "Lavoro pesante e forzato": "Важка примусова праця",
  "Di che colore è la linea B?": "Якого кольору лінія B?",
  "Gialla": "Жовтого",
  "Quale linea si sta costruendo?": "Яку лінію зараз будують?",
  "La linea D": "Лінію D",
  "Che cosa ha di speciale la stazione Náměstí Míru?": "Чим особлива станція Náměstí Míru?",
  "È la più profonda": "Вона найглибша",
  "Chi scoprì le sorgenti, secondo la leggenda?": "Хто, за легендою, відкрив джерела?",
  "Carlo IV": "Карл IV",
  "Quanto è calda la sorgente Vřídlo?": "Наскільки гаряче джерело Vřídlo?",
  "Circa 73 gradi": "Близько 73 градусів",
  "Che cosa si mangia bevendo l'acqua?": "Що їдять до води?",
  "Le cialde termali": "Курортні вафлі",
  "Perché il Krtek quasi non parla?": "Чому Кротик майже не говорить?",
  "Perché lo capiscano i bambini di tutto il mondo": "Щоб його розуміли всі діти",
  "Chi ha dato le voci ai personaggi?": "Хто озвучив персонажів?",
  "Le figlie di Miler": "Доньки Мілера",
  "Dove è andato il Krtek nel 2011?": "Куди вирушив Кротик у 2011 році?",
  "Nello spazio": "У космос",
  "Quando vanno al mercato?": "Коли вони йдуть на ринок?",
  "Sabato mattina": "У суботу вранці",
  "Che cosa riceve gratis il bambino?": "Що дитина отримує безкоштовно?",
  "Una pera": "Грушу",
  "Quanto pagano?": "Скільки вони платять?",
  "Duecento corone": "Двісті крон",
  "Quanti anni ha Bobík?": "Скільки років Бобікові?",
  "Cinque anni": "П’ять років",
  "Dove dorme Bobík la sera?": "Де Бобік спить увечері?",
  "In cucina sotto il tavolo": "На кухні під столом",
  "Che cosa non piace a Bobík?": "Чого не любить Бобік?",
  "I gatti": "Котів",
  "Perché Pavla ha cambiato lavoro?": "Чому Павла змінила роботу?",
  "Non aveva tempo per la famiglia": "Не мала часу на родину",
  "Dove lavora adesso Pavla?": "Де Павла працює тепер?",
  "In biblioteca": "У бібліотеці",
  "Che cosa è cambiato con lo stipendio?": "Як змінилася її зарплата?",
  "Guadagna un po’ meno": "Заробляє трохи менше",
  "In quali montagne sono andati?": "У які гори вони поїхали?",
  "Nei Monti dei Giganti (Krkonoše)": "У Крконоше",
  "A che ora sono partiti a piedi?": "О котрій годині вони вирушили?",
  "Alle sette": "О сьомій",
  "Com’era il tempo in cima?": "Яка була погода на вершині?",
  "Pioveva e tirava vento": "Ішов дощ і дув вітер",
  "Chi ha suggerito la parola «robot»?": "Хто запропонував слово «робот»?",
  "Il fratello Josef": "Брат Йозеф",
  "Che cosa significava «robota»?": "Що означало слово «robota»?",
  "Un lavoro pesante e forzato": "Важку примусову працю",
  "Come voleva chiamarli prima Čapek?": "Як Чапек спершу хотів їх назвати?",
  "Labori": "Лабори",
  "Chi ha costruito l’orologio astronomico?": "Хто збудував куранти?",
  "L’orologiaio Mikuláš di Kadaň": "Годинникар Мікулаш із Кадані",
  "Che cosa fa lo scheletro?": "Що робить скелет?",
  "Suona la campanella e muove la testa": "Дзвонить і киває головою",
  "Quando sono arrivate le statue degli apostoli?": "Коли з’явилися статуї апостолів?",
  "Nel diciannovesimo secolo": "У дев’ятнадцятому столітті"
 }
};

/* Brani scritti apposta. proof = la frase del testo che dimostra la risposta. */
const TEXTS = [
 {
  "level": 1,
  "title": "Můj byt",
  "text": "Jmenuji se Marie a bydlím v Brně. Mám malý byt ve třetím patře. V kuchyni je velký stůl a dvě židle. Ráno piju kávu a dívám se z okna na park. Moje kočka Líza spí celý den.",
  "qs": [
   {
    "q": "Dove abita Marie?",
    "right": "V Brně",
    "wrong": [
     "V Praze",
     "V Ostravě"
    ],
    "tr": "A Brno",
    "proof": "bydlím v Brně"
   },
   {
    "q": "A che piano è l'appartamento?",
    "right": "Ve třetím patře",
    "wrong": [
     "Ve druhém patře",
     "V přízemí"
    ],
    "tr": "Al terzo piano",
    "proof": "Mám malý byt ve třetím patře"
   },
   {
    "q": "Che cosa fa la gatta tutto il giorno?",
    "right": "Spí",
    "wrong": [
     "Pije kávu",
     "Dívá se z okna"
    ],
    "tr": "Dorme",
    "proof": "Moje kočka Líza spí celý den"
   }
  ]
 },
 {
  "level": 1,
  "title": "Sobotní zápas",
  "text": "V sobotu hrál Sokol doma proti Baníku. Zápas začal ve tři hodiny. Na stadionu bylo tisíc lidí. Jediný gól dal v patnácté minutě Novák. Sokol vyhrál jedna nula.",
  "qs": [
   {
    "q": "Chi ha segnato il gol?",
    "right": "Novák",
    "wrong": [
     "Sokol",
     "Baník"
    ],
    "tr": "Novák",
    "proof": "Jediný gól dal v patnácté minutě Novák"
   },
   {
    "q": "A che ora è cominciata la partita?",
    "right": "Ve tři hodiny",
    "wrong": [
     "V patnáct hodin",
     "V jednu hodinu"
    ],
    "tr": "Alle tre",
    "proof": "Zápas začal ve tři hodiny"
   },
   {
    "q": "Quante persone c'erano allo stadio?",
    "right": "Tisíc",
    "wrong": [
     "Sto",
     "Patnáct"
    ],
    "tr": "Mille",
    "proof": "Na stadionu bylo tisíc lidí"
   }
  ]
 },
 {
  "level": 1,
  "title": "Počasí",
  "text": "Dnes ráno bude zima a mlha. Odpoledne přijde slunce a teplota bude deset stupňů. Večer začne pršet. Vezměte si deštník! Zítra bude hezky.",
  "qs": [
   {
    "q": "Quando pioverà?",
    "right": "Večer",
    "wrong": [
     "Ráno",
     "Odpoledne"
    ],
    "tr": "La sera",
    "proof": "Večer začne pršet"
   },
   {
    "q": "Quanti gradi ci saranno nel pomeriggio?",
    "right": "Deset",
    "wrong": [
     "Dva",
     "Dvacet"
    ],
    "tr": "Dieci",
    "proof": "teplota bude deset stupňů"
   },
   {
    "q": "Che cosa devi portare?",
    "right": "Deštník",
    "wrong": [
     "Čepici",
     "Sluneční brýle"
    ],
    "tr": "L'ombrello",
    "proof": "Vezměte si deštník"
   }
  ]
 },
 {
  "level": 1,
  "title": "V obchodě",
  "text": "Petr jde do obchodu. Chce koupit chleba, mléko a šest vajec. Mléko dnes nemají, a tak kupuje jogurt. Platí sto padesát korun. Potom jde domů pěšky.",
  "qs": [
   {
    "q": "Che cosa non c'è oggi nel negozio?",
    "right": "Mléko",
    "wrong": [
     "Chleba",
     "Jogurt"
    ],
    "tr": "Il latte",
    "proof": "Mléko dnes nemají"
   },
   {
    "q": "Quante uova vuole?",
    "right": "Šest",
    "wrong": [
     "Pět",
     "Sto"
    ],
    "tr": "Sei",
    "proof": "šest vajec"
   },
   {
    "q": "Come torna a casa?",
    "right": "Pěšky",
    "wrong": [
     "Autem",
     "Tramvají"
    ],
    "tr": "A piedi",
    "proof": "Potom jde domů pěšky"
   }
  ]
 },
 {
  "level": 1,
  "title": "Dopis od babičky",
  "text": "Milá Anno, děkuji za dopis. Tady na vesnici je krásně. Dědeček pracuje na zahradě a já peču koláče. V neděli přijede teta Jana. Přijeď k nám v létě! Tvoje babička",
  "qs": [
   {
    "q": "Chi scrive la lettera?",
    "right": "Babička",
    "wrong": [
     "Anna",
     "Teta Jana"
    ],
    "tr": "La nonna",
    "proof": "Tvoje babička"
   },
   {
    "q": "Chi arriva domenica?",
    "right": "Teta Jana",
    "wrong": [
     "Anna",
     "Dědeček"
    ],
    "tr": "La zia Jana",
    "proof": "V neděli přijede teta Jana"
   },
   {
    "q": "Che cosa fa il nonno?",
    "right": "Pracuje na zahradě",
    "wrong": [
     "Peče koláče",
     "Píše dopis"
    ],
    "tr": "Lavora in giardino",
    "proof": "Dědeček pracuje na zahradě"
   }
  ]
 },
 {
  "level": 1,
  "title": "Tomáš a škola",
  "text": "Tomáš chodí do páté třídy. Nejraději má matematiku a tělocvik. Nemá rád zeměpis, protože je těžký. Škola začíná v osm hodin. Domů jde ve dvě.",
  "qs": [
   {
    "q": "Quale materia non gli piace?",
    "right": "Zeměpis",
    "wrong": [
     "Matematiku",
     "Tělocvik"
    ],
    "tr": "La geografia",
    "proof": "Nemá rád zeměpis"
   },
   {
    "q": "In che classe è?",
    "right": "Do páté",
    "wrong": [
     "Do druhé",
     "Do osmé"
    ],
    "tr": "In quinta",
    "proof": "chodí do páté třídy"
   },
   {
    "q": "A che ora torna a casa?",
    "right": "Ve dvě",
    "wrong": [
     "V osm",
     "V pět"
    ],
    "tr": "Alle due",
    "proof": "Domů jde ve dvě"
   }
  ]
 },
 {
  "level": 1,
  "title": "Rodina Novákova",
  "text": "Pan Novák je řidič autobusu. Paní Nováková pracuje v nemocnici. Mají dvě děti: syna Filipa a dceru Terezu. Filipovi je dvanáct let, Tereze osm. O víkendu jezdí na chatu.",
  "qs": [
   {
    "q": "Dove lavora la signora Nováková?",
    "right": "V nemocnici",
    "wrong": [
     "V autobuse",
     "Na chatě"
    ],
    "tr": "In ospedale",
    "proof": "Paní Nováková pracuje v nemocnici"
   },
   {
    "q": "Quanti anni ha Tereza?",
    "right": "Osm",
    "wrong": [
     "Dvanáct",
     "Dva"
    ],
    "tr": "Otto",
    "proof": "Tereze osm"
   },
   {
    "q": "Dove vanno nel fine settimana?",
    "right": "Na chatu",
    "wrong": [
     "Do nemocnice",
     "Do školy"
    ],
    "tr": "Al cottage",
    "proof": "O víkendu jezdí na chatu"
   }
  ]
 },
 {
  "level": 1,
  "title": "Oznámení",
  "text": "Knihovna bude příští týden zavřená. Otevřeme znovu v pondělí dvanáctého května. Knihy můžete vrátit do schránky u dveří. Děkujeme za pochopení.",
  "qs": [
   {
    "q": "Che cosa è chiuso?",
    "right": "Knihovna",
    "wrong": [
     "Škola",
     "Pošta"
    ],
    "tr": "La biblioteca",
    "proof": "Knihovna bude příští týden zavřená"
   },
   {
    "q": "Quando riapre?",
    "right": "V pondělí",
    "wrong": [
     "V úterý",
     "V neděli"
    ],
    "tr": "Lunedì",
    "proof": "Otevřeme znovu v pondělí"
   },
   {
    "q": "Dove si possono restituire i libri?",
    "right": "Do schránky u dveří",
    "wrong": [
     "Na poštu",
     "Do obchodu"
    ],
    "tr": "Nella cassetta vicino alla porta",
    "proof": "do schránky u dveří"
   }
  ]
 },
 {
  "level": 1,
  "title": "Výlet na Karlštejn",
  "text": "V neděli jedeme na výlet na Karlštejn. Vlak jede v devět hodin z hlavního nádraží. Cesta trvá čtyřicet minut. Na hradě bude průvodce. Oběd máme v restauraci.",
  "qs": [
   {
    "q": "A che ora parte il treno?",
    "right": "V devět",
    "wrong": [
     "V deset",
     "Ve čtyři"
    ],
    "tr": "Alle nove",
    "proof": "Vlak jede v devět hodin"
   },
   {
    "q": "Quanto dura il viaggio?",
    "right": "Čtyřicet minut",
    "wrong": [
     "Čtrnáct minut",
     "Devět minut"
    ],
    "tr": "Quaranta minuti",
    "proof": "Cesta trvá čtyřicet minut"
   },
   {
    "q": "Dove pranzano?",
    "right": "V restauraci",
    "wrong": [
     "Ve vlaku",
     "Na hradě"
    ],
    "tr": "Al ristorante",
    "proof": "Oběd máme v restauraci"
   }
  ]
 },
 {
  "level": 1,
  "title": "Palačinky",
  "text": "Na palačinky potřebujete mléko, mouku a dvě vejce. Všechno dobře zamíchejte. Pánev musí být horká. Každou palačinku pečte minutu z každé strany. Podávejte s marmeládou.",
  "qs": [
   {
    "q": "Quante uova servono?",
    "right": "Dvě",
    "wrong": [
     "Jedno",
     "Pět"
    ],
    "tr": "Due",
    "proof": "dvě vejce"
   },
   {
    "q": "Com'è la padella?",
    "right": "Horká",
    "wrong": [
     "Studená",
     "Velká"
    ],
    "tr": "Calda",
    "proof": "Pánev musí být horká"
   },
   {
    "q": "Con che cosa si servono?",
    "right": "S marmeládou",
    "wrong": [
     "S mlékem",
     "Se sýrem"
    ],
    "tr": "Con la marmellata",
    "proof": "Podávejte s marmeládou"
   }
  ]
 },
 {
  "level": 1,
  "title": "Na nádraží",
  "text": "Petr jede vlakem do Olomouce. Vlak odjíždí v devět hodin z hlavního nádraží. Petr si koupil lístek v automatu. Lístek stál sto čtyřicet korun. Ve vlaku si čte noviny a jí rohlík. Do Olomouce přijede v jedenáct.",
  "qs": [
   {
    "q": "Dove va Petr?",
    "right": "Do Olomouce",
    "wrong": [
     "Do Brna",
     "Do Plzně"
    ],
    "tr": "A Olomouc",
    "proof": "jede vlakem do Olomouce"
   },
   {
    "q": "Dove ha comprato il biglietto?",
    "right": "V automatu",
    "wrong": [
     "U pokladny",
     "Ve vlaku"
    ],
    "tr": "Al distributore automatico",
    "proof": "koupil lístek v automatu"
   },
   {
    "q": "Che cosa mangia in treno?",
    "right": "Rohlík",
    "wrong": [
     "Jablko",
     "Sýr"
    ],
    "tr": "Un panino (rohlík)",
    "proof": "jí rohlík"
   }
  ]
 },
 {
  "level": 1,
  "title": "U doktorky",
  "text": "Jana má od rána horečku a bolí ji v krku. Jde k doktorce. Doktorka se jí podívá do krku a řekne, že má angínu. Jana dostane antibiotika a musí tři dny zůstat doma. Má pít hodně čaje.",
  "qs": [
   {
    "q": "Che cosa fa male a Jana?",
    "right": "Krk",
    "wrong": [
     "Hlava",
     "Zub"
    ],
    "tr": "La gola",
    "proof": "bolí ji v krku"
   },
   {
    "q": "Quanti giorni deve restare a casa?",
    "right": "Tři dny",
    "wrong": [
     "Týden",
     "Dva dny"
    ],
    "tr": "Tre giorni",
    "proof": "musí tři dny zůstat doma"
   },
   {
    "q": "Che cosa deve bere?",
    "right": "Čaj",
    "wrong": [
     "Kávu",
     "Džus"
    ],
    "tr": "Tè",
    "proof": "Má pít hodně čaje"
   }
  ]
 },
 {
  "level": 1,
  "title": "Narozeniny",
  "text": "Zítra má Tomáš narozeniny. Bude mu deset let. Maminka peče čokoládový dort a tatínek kupuje balónky. Na oslavu přijde pět kamarádů ze školy. Tomáš si přeje nové kolo.",
  "qs": [
   {
    "q": "Quanti anni compie Tomáš?",
    "right": "Deset",
    "wrong": [
     "Devět",
     "Dvanáct"
    ],
    "tr": "Dieci",
    "proof": "Bude mu deset let"
   },
   {
    "q": "Che torta prepara la mamma?",
    "right": "Čokoládový dort",
    "wrong": [
     "Jahodový dort",
     "Ovocný koláč"
    ],
    "tr": "Una torta al cioccolato",
    "proof": "peče čokoládový dort"
   },
   {
    "q": "Che cosa desidera Tomáš?",
    "right": "Nové kolo",
    "wrong": [
     "Nový telefon",
     "Psa"
    ],
    "tr": "Una bici nuova",
    "proof": "si přeje nové kolo"
   }
  ]
 },
 {
  "level": 1,
  "title": "V restauraci",
  "text": "Eva a Martin jsou v restauraci. Eva si objedná svíčkovou s knedlíkem a Martin smažený sýr s hranolky. K pití mají dvě limonády. Na konci zaplatí kartou a nechají číšníkovi spropitné.",
  "qs": [
   {
    "q": "Che cosa ordina Martin?",
    "right": "Smažený sýr",
    "wrong": [
     "Svíčkovou",
     "Guláš"
    ],
    "tr": "Formaggio fritto",
    "proof": "Martin smažený sýr s hranolky"
   },
   {
    "q": "Che cosa bevono?",
    "right": "Limonádu",
    "wrong": [
     "Pivo",
     "Vodu"
    ],
    "tr": "Limonata",
    "proof": "K pití mají dvě limonády"
   },
   {
    "q": "Come pagano?",
    "right": "Kartou",
    "wrong": [
     "Hotově",
     "Nezaplatí"
    ],
    "tr": "Con la carta",
    "proof": "zaplatí kartou"
   }
  ]
 },
 {
  "level": 2,
  "title": "Derby rozhodl střídající Kolář",
  "text": "V neděli se v Nuslích hrálo derby mezi Sokolem a Viktorií. Hosté vedli už v desáté minutě po gólu Hrubého. Sokol se ale nevzdal a ve čtyřicáté minutě vyrovnal Beneš. Rozhodující branku vstřelil pět minut před koncem mladý Kolář, který přišel na hřiště až ve druhém poločase. Sokol tak vyhrál dva jedna.",
  "qs": [
   {
    "q": "Chi ha segnato il gol della vittoria?",
    "right": "Kolář",
    "wrong": [
     "Beneš",
     "Hrubý",
     "Sokol"
    ],
    "tr": "Kolář",
    "proof": "Rozhodující branku vstřelil pět minut před koncem mladý Kolář"
   },
   {
    "q": "Per chi gioca Hrubý?",
    "right": "Za Viktorii",
    "wrong": [
     "Za Sokol",
     "Za Nusle",
     "Za Beneše"
    ],
    "tr": "Per la Viktoria",
    "proof": "Hosté vedli už v desáté minutě po gólu Hrubého"
   },
   {
    "q": "Quando è entrato in campo Kolář?",
    "right": "Ve druhém poločase",
    "wrong": [
     "V desáté minutě",
     "Ve čtyřicáté minutě",
     "Hrál od začátku"
    ],
    "tr": "Nel secondo tempo",
    "proof": "přišel na hřiště až ve druhém poločase"
   }
  ]
 },
 {
  "level": 2,
  "title": "Ztratil se pes",
  "text": "Minulý čtvrtek večer se nám v Riegrových sadech ztratil pes Rex. Je to hnědý jezevčík s červeným obojkem. Naposledy ho viděla sousedka u dětského hřiště. Rex je přátelský, ale bojí se aut. Pokud ho najdete, zavolejte prosím paní Dvořákové. Nálezci nabízíme odměnu tisíc korun.",
  "qs": [
   {
    "q": "Dove è stato visto l'ultima volta?",
    "right": "U dětského hřiště",
    "wrong": [
     "Doma u paní Dvořákové",
     "U silnice",
     "Na parkovišti"
    ],
    "tr": "Vicino al parco giochi",
    "proof": "Naposledy ho viděla sousedka u dětského hřiště"
   },
   {
    "q": "Di che cosa ha paura Rex?",
    "right": "Aut",
    "wrong": [
     "Lidí",
     "Dětí",
     "Jiných psů"
    ],
    "tr": "Delle auto",
    "proof": "bojí se aut"
   },
   {
    "q": "Di che colore è il collare?",
    "right": "Červenou",
    "wrong": [
     "Hnědou",
     "Černou",
     "Zelenou"
    ],
    "tr": "Rosso",
    "proof": "s červeným obojkem"
   }
  ]
 },
 {
  "level": 2,
  "title": "Nová tramvajová linka",
  "text": "Od příštího pondělí začne jezdit nová tramvajová linka. Povede od nádraží až na sídliště Lhotka. Tramvaje pojedou každých deset minut, v neděli každou čtvrthodinu. V noci linka jezdit nebude. Podle dopravního podniku bude cesta do centra o patnáct minut kratší než autobusem. Cena jízdenky se nemění.",
  "qs": [
   {
    "q": "Ogni quanto passa il tram la domenica?",
    "right": "Každých patnáct minut",
    "wrong": [
     "Každých deset minut",
     "Každou hodinu",
     "V neděli nejezdí"
    ],
    "tr": "Ogni quindici minuti",
    "proof": "v neděli každou čtvrthodinu"
   },
   {
    "q": "Che cosa succede di notte?",
    "right": "Linka nepojede",
    "wrong": [
     "Pojede každou hodinu",
     "Pojedou autobusy zdarma",
     "Jízdenka bude dražší"
    ],
    "tr": "La linea non circola",
    "proof": "V noci linka jezdit nebude"
   },
   {
    "q": "Che cosa cambia nel prezzo del biglietto?",
    "right": "Nic, zůstává stejná",
    "wrong": [
     "Je o patnáct korun dražší",
     "Je levnější",
     "Platí se jen v neděli"
    ],
    "tr": "Niente, resta uguale",
    "proof": "Cena jízdenky se nemění"
   }
  ]
 },
 {
  "level": 2,
  "title": "Dovolená u moře",
  "text": "Loni v létě jsme jeli do Chorvatska. Cesta autem trvala dvanáct hodin, protože na dálnici byla dlouhá kolona. První tři dny pršelo, tak jsme hráli karty v apartmánu. Potom se počasí zlepšilo a celý týden svítilo slunce. Manžel se spálil, protože si zapomněl krém. Příště pojedeme raději letadlem.",
  "qs": [
   {
    "q": "Perché il viaggio è stato così lungo?",
    "right": "Na dálnici byla kolona",
    "wrong": [
     "Pršelo",
     "Auto se rozbilo",
     "Jeli přes hory"
    ],
    "tr": "C'era una lunga coda in autostrada",
    "proof": "na dálnici byla dlouhá kolona"
   },
   {
    "q": "Che cosa hanno fatto i primi tre giorni?",
    "right": "Hráli karty",
    "wrong": [
     "Opalovali se",
     "Hledali krém",
     "Jeli letadlem"
    ],
    "tr": "Hanno giocato a carte",
    "proof": "tak jsme hráli karty v apartmánu"
   },
   {
    "q": "Come vogliono viaggiare la prossima volta?",
    "right": "Letadlem",
    "wrong": [
     "Autem",
     "Vlakem",
     "Lodí"
    ],
    "tr": "In aereo",
    "proof": "Příště pojedeme raději letadlem"
   }
  ]
 },
 {
  "level": 2,
  "title": "Hledáme prodavače",
  "text": "Hledáme prodavače do obchodu se zeleninou v Nuslích. Pracuje se od pondělí do pátku, jednou za měsíc i v sobotu. Nabízíme plat třicet dva tisíc korun a pět týdnů dovolené. Zkušenosti nejsou nutné, ale musíte umět česky a vstávat brzy, protože otevíráme v sedm. Životopis posílejte e-mailem.",
  "qs": [
   {
    "q": "Ogni quanto si lavora di sabato?",
    "right": "Jednou za měsíc",
    "wrong": [
     "Každou sobotu",
     "Nikdy",
     "Pětkrát za rok"
    ],
    "tr": "Una volta al mese",
    "proof": "jednou za měsíc i v sobotu"
   },
   {
    "q": "Che cosa NON è necessario?",
    "right": "Mít zkušenosti",
    "wrong": [
     "Umět česky",
     "Vstávat brzy",
     "Poslat životopis"
    ],
    "tr": "Avere esperienza",
    "proof": "Zkušenosti nejsou nutné"
   },
   {
    "q": "A che ora apre il negozio?",
    "right": "V sedm",
    "wrong": [
     "V pět",
     "V osm",
     "V devět"
    ],
    "tr": "Alle sette",
    "proof": "otevíráme v sedm"
   }
  ]
 },
 {
  "level": 2,
  "title": "U lékařky",
  "text": "Včera jsem šla k lékařce, protože mě tři dny bolelo v krku. Čekala jsem skoro hodinu. Paní doktorka řekla, že nemám chřipku, ale jen nachlazení. Napsala mi sirup a doporučila, abych pila hodně čaje. Do práce se můžu vrátit v pondělí.",
  "qs": [
   {
    "q": "Che cosa ha detto la dottoressa?",
    "right": "Je to jen nachlazení",
    "wrong": [
     "Je to chřipka",
     "Není to nic",
     "Musí do nemocnice"
    ],
    "tr": "È solo un raffreddore",
    "proof": "nemám chřipku, ale jen nachlazení"
   },
   {
    "q": "Quanto ha aspettato?",
    "right": "Skoro hodinu",
    "wrong": [
     "Tři dny",
     "Dvě hodiny",
     "Deset minut"
    ],
    "tr": "Quasi un'ora",
    "proof": "Čekala jsem skoro hodinu"
   },
   {
    "q": "Che cosa deve bere?",
    "right": "Hodně čaje",
    "wrong": [
     "Hodně kávy",
     "Jen vodu",
     "Mléko s medem"
    ],
    "tr": "Molto tè",
    "proof": "abych pila hodně čaje"
   }
  ]
 },
 {
  "level": 2,
  "title": "Stěhování",
  "text": "Minulý měsíc se Kateřina přestěhovala z Ostravy do Prahy, protože dostala novou práci. Byt na Žižkově je menší než ten starý, ale je blíž k metru. Nájem je dvakrát dražší. Sousedé jsou milí, jen pan Horák z druhého patra hraje každý večer na trubku. Kateřině to nevadí, protože sama hraje na klavír.",
  "qs": [
   {
    "q": "Perché Kateřina si è trasferita?",
    "right": "Dostala novou práci",
    "wrong": [
     "Starý byt byl malý",
     "Chtěla bydlet u metra",
     "Vdala se"
    ],
    "tr": "Ha trovato un nuovo lavoro",
    "proof": "protože dostala novou práci"
   },
   {
    "q": "Chi suona la tromba?",
    "right": "Pan Horák",
    "wrong": [
     "Kateřina",
     "Její šéf",
     "Soused z Ostravy"
    ],
    "tr": "Il signor Horák",
    "proof": "pan Horák z druhého patra hraje každý večer na trubku"
   },
   {
    "q": "Com'è il nuovo appartamento rispetto al vecchio?",
    "right": "Menší a dražší",
    "wrong": [
     "Větší a dražší",
     "Menší a levnější",
     "Stejně velký"
    ],
    "tr": "Più piccolo e più caro",
    "proof": "je menší než ten starý"
   }
  ]
 },
 {
  "level": 2,
  "title": "Recenze kavárny",
  "text": "Kavárnu U Zeleného stromu jsem navštívil v úterý dopoledne. Káva byla výborná a koláč čerstvý, ale obsluha byla pomalá: na účet jsem čekal dvacet minut. Ceny jsou o něco vyšší než v okolí. Přesto se tam vrátím, protože mají krásnou zahradu. Pozor, v pondělí je zavřeno.",
  "qs": [
   {
    "q": "Che cosa non è piaciuto all'autore?",
    "right": "Pomalá obsluha",
    "wrong": [
     "Káva",
     "Koláč",
     "Zahrada"
    ],
    "tr": "Il servizio lento",
    "proof": "obsluha byla pomalá"
   },
   {
    "q": "Perché ci tornerà?",
    "right": "Kvůli zahradě",
    "wrong": [
     "Kvůli nízkým cenám",
     "Kvůli rychlé obsluze",
     "Kvůli koláči"
    ],
    "tr": "Per il giardino",
    "proof": "protože mají krásnou zahradu"
   },
   {
    "q": "Quando è chiuso il caffè?",
    "right": "V pondělí",
    "wrong": [
     "V úterý",
     "V neděli",
     "Každé dopoledne"
    ],
    "tr": "Lunedì",
    "proof": "v pondělí je zavřeno"
   }
  ]
 },
 {
  "level": 2,
  "title": "Karlův most",
  "text": "Stavba Karlova mostu začala v roce 1357 za vlády Karla IV. Most měří přibližně pět set metrů a stojí na něm třicet soch. Dříve se mu říkalo Kamenný nebo Pražský most. Jméno Karlův dostal až v devatenáctém století. Dnes po něm auta nejezdí, chodí tu jen pěší.",
  "qs": [
   {
    "q": "Quando ha preso il nome di Carlo?",
    "right": "V devatenáctém století",
    "wrong": [
     "V roce 1357",
     "Za vlády Karla IV.",
     "Ve dvacátém století"
    ],
    "tr": "Nell'Ottocento",
    "proof": "Jméno Karlův dostal až v devatenáctém století"
   },
   {
    "q": "Quante statue ci sono?",
    "right": "Třicet",
    "wrong": [
     "Třináct",
     "Pět set",
     "Čtyři"
    ],
    "tr": "Trenta",
    "proof": "stojí na něm třicet soch"
   },
   {
    "q": "Chi può passare oggi sul ponte?",
    "right": "Jen pěší",
    "wrong": [
     "Auta i pěší",
     "Jen tramvaje",
     "Jen turisté s lístkem"
    ],
    "tr": "Solo i pedoni",
    "proof": "chodí tu jen pěší"
   }
  ]
 },
 {
  "level": 2,
  "title": "Pozvánka pro sousedy",
  "text": "Milí sousedé, v sobotu dvacátého června pořádáme na dvoře domu společné grilování. Začínáme ve čtyři odpoledne. Maso a pivo zajistíme my, prosíme vás jen o salát nebo něco sladkého. Když bude pršet, přesuneme se do klubovny v přízemí. Přijďte i s dětmi! Výbor SVJ",
  "qs": [
   {
    "q": "Che cosa devono portare i vicini?",
    "right": "Salát nebo něco sladkého",
    "wrong": [
     "Maso a pivo",
     "Gril",
     "Židle pro děti"
    ],
    "tr": "Un'insalata o qualcosa di dolce",
    "proof": "prosíme vás jen o salát nebo něco sladkého"
   },
   {
    "q": "Che cosa succede se piove?",
    "right": "Půjdou do klubovny",
    "wrong": [
     "Grilování se ruší",
     "Přesune se na neděli",
     "Půjdou do hospody"
    ],
    "tr": "Vanno nella saletta comune",
    "proof": "přesuneme se do klubovny v přízemí"
   },
   {
    "q": "Chi organizza la festa?",
    "right": "Výbor SVJ",
    "wrong": [
     "Děti z domu",
     "Majitel hospody",
     "Město"
    ],
    "tr": "Il comitato del condominio",
    "proof": "Výbor SVJ"
   }
  ]
 },
 {
  "level": 2,
  "title": "Nový byt",
  "text": "Klára se minulý měsíc přestěhovala z Plzně do Prahy, protože tam dostala novou práci. Našla si malý byt v Nuslích, kousek od stanice metra. Nájem je dražší, než čekala, ale do práce to má jen dvacet minut. Zatím nemá pračku, a tak chodí prát k sousedce, která je velmi milá.",
  "qs": [
   {
    "q": "Perché Klára si è trasferita?",
    "right": "Kvůli nové práci",
    "wrong": [
     "Kvůli škole",
     "Kvůli příteli",
     "Kvůli rodičům"
    ],
    "tr": "Per un lavoro nuovo",
    "proof": "protože tam dostala novou práci"
   },
   {
    "q": "Quanto ci mette per andare al lavoro?",
    "right": "Dvacet minut",
    "wrong": [
     "Deset minut",
     "Hodinu",
     "Půl hodiny"
    ],
    "tr": "Venti minuti",
    "proof": "jen dvacet minut"
   },
   {
    "q": "Dove lava i vestiti?",
    "right": "U sousedky",
    "wrong": [
     "V prádelně",
     "U rodičů",
     "V práci"
    ],
    "tr": "Dalla vicina",
    "proof": "chodí prát k sousedce"
   }
  ]
 },
 {
  "level": 2,
  "title": "Ztracená peněženka",
  "text": "Když Pavel vystoupil z tramvaje, zjistil, že nemá peněženku. Měl v ní občanku, kartu a dvě stě korun. Hned zavolal do banky a kartu zablokoval. Druhý den mu zavolali z dopravního podniku: peněženku někdo našel v tramvaji a odevzdal ji. Chyběly jen peníze.",
  "qs": [
   {
    "q": "Dove ha perso il portafoglio?",
    "right": "V tramvaji",
    "wrong": [
     "V obchodě",
     "V parku",
     "V metru"
    ],
    "tr": "Sul tram",
    "proof": "našel v tramvaji"
   },
   {
    "q": "Che cosa ha fatto subito?",
    "right": "Zablokoval kartu",
    "wrong": [
     "Šel na policii",
     "Vrátil se do tramvaje",
     "Zavolal mámě"
    ],
    "tr": "Ha bloccato la carta",
    "proof": "kartu zablokoval"
   },
   {
    "q": "Che cosa mancava nel portafoglio?",
    "right": "Peníze",
    "wrong": [
     "Občanka",
     "Karta",
     "Nic"
    ],
    "tr": "I soldi",
    "proof": "Chyběly jen peníze"
   }
  ]
 },
 {
  "level": 2,
  "title": "Kurz češtiny",
  "text": "Olena pochází z Kyjeva a v Česku žije dva roky. Každé úterý a čtvrtek večer chodí na kurz češtiny. Nejtěžší jsou pro ni pády a dlouhé samohlásky. Učitel říká, že mluví dobře, ale má víc číst. Proto si teď každý den čte krátké povídky.",
  "qs": [
   {
    "q": "Quando va al corso?",
    "right": "V úterý a ve čtvrtek",
    "wrong": [
     "V pondělí a ve středu",
     "O víkendu",
     "Každý den"
    ],
    "tr": "Martedì e giovedì",
    "proof": "Každé úterý a čtvrtek večer"
   },
   {
    "q": "Che cosa è più difficile per lei?",
    "right": "Pády a dlouhé samohlásky",
    "wrong": [
     "Výslovnost ř",
     "Slovíčka",
     "Psaní"
    ],
    "tr": "I casi e le vocali lunghe",
    "proof": "Nejtěžší jsou pro ni pády a dlouhé samohlásky"
   },
   {
    "q": "Che cosa le consiglia l'insegnante?",
    "right": "Víc číst",
    "wrong": [
     "Víc mluvit",
     "Psát deník",
     "Dívat se na filmy"
    ],
    "tr": "Leggere di più",
    "proof": "má víc číst"
   }
  ]
 },
 {
  "level": 2,
  "title": "Na poště",
  "text": "Potřeboval jsem poslat balík babičce do Ostravy. Na poště byla dlouhá fronta, čekal jsem skoro čtyřicet minut. Paní za přepážkou balík zvážila a řekla, že poštovné stojí sto deset korun. Balík má dorazit do dvou dnů.",
  "qs": [
   {
    "q": "A chi manda il pacco?",
    "right": "Babičce",
    "wrong": [
     "Bratrovi",
     "Kamarádce",
     "Do práce"
    ],
    "tr": "Alla nonna",
    "proof": "poslat balík babičce"
   },
   {
    "q": "Quanto ha aspettato?",
    "right": "Skoro čtyřicet minut",
    "wrong": [
     "Deset minut",
     "Hodinu a půl",
     "Vůbec nečekal"
    ],
    "tr": "Quasi quaranta minuti",
    "proof": "čekal jsem skoro čtyřicet minut"
   },
   {
    "q": "Quando arriverà il pacco?",
    "right": "Do dvou dnů",
    "wrong": [
     "Zítra ráno",
     "Za týden",
     "Za měsíc"
    ],
    "tr": "Entro due giorni",
    "proof": "má dorazit do dvou dnů"
   }
  ]
 },
 {
  "level": 3,
  "title": "Penalta, která dostala jméno",
  "text": "Finále mistrovství Evropy v roce 1976 se hrálo v Bělehradě a Československo v něm narazilo na Západní Německo. Po gólech Švehlíka a Dobiáše vedli Čechoslováci už po necelé půlhodině dva nula, jenže Němci snížili a minutu před koncem základní hrací doby vyrovnali. Prodloužení nerozhodlo, a tak přišly na řadu penalty. Když Uli Hoeness přestřelil, stačilo Československu proměnit poslední pokus. K míči se postavil Antonín Panenka a místo tvrdé střely poslal míč jemně doprostřed branky, zatímco brankář Maier skočil do rohu. Tomuto způsobu kopání penalty dnes celý svět říká podle něj.",
  "qs": [
   {
    "q": "Com'era il risultato alla fine dei tempi regolamentari?",
    "right": "Dva dva",
    "wrong": [
     "Dva nula",
     "Dva jedna",
     "Tři dva"
    ],
    "tr": "Due a due",
    "proof": "minutu před koncem základní hrací doby vyrovnali"
   },
   {
    "q": "Chi ha sbagliato il rigore?",
    "right": "Hoeness",
    "wrong": [
     "Panenka",
     "Maier",
     "Dobiáš"
    ],
    "tr": "Hoeness",
    "proof": "Uli Hoeness přestřelil"
   },
   {
    "q": "Dove ha tirato Panenka?",
    "right": "Doprostřed branky",
    "wrong": [
     "Do rohu",
     "Nad branku",
     "Na brankáře tvrdou střelou"
    ],
    "tr": "In mezzo alla porta",
    "proof": "poslal míč jemně doprostřed branky"
   }
  ]
 },
 {
  "level": 3,
  "title": "Potraviny zdražují pomaleji",
  "text": "Ceny potravin v září meziročně vzrostly o šest procent, což je méně, než čekali analytici, kteří předpovídali růst o osm procent. Nejvíce zdražilo máslo a vejce, naopak ovoce a zelenina jsou levnější než loni. Ekonomové však varují, že radost může být předčasná: pokud v zimě podraží energie, ceny mohou znovu stoupnout. Domácnosti s nízkými příjmy utrácejí za jídlo až třetinu rozpočtu, a proto každé zdražení pocítí nejvíc.",
  "qs": [
   {
    "q": "Che cosa è costato meno dell'anno scorso?",
    "right": "Ovoce a zelenina",
    "wrong": [
     "Máslo a vejce",
     "Energie",
     "Všechny potraviny"
    ],
    "tr": "Frutta e verdura",
    "proof": "ovoce a zelenina jsou levnější než loni"
   },
   {
    "q": "Com'è stato il risultato rispetto alle previsioni?",
    "right": "Ceny rostly pomaleji, než se čekalo",
    "wrong": [
     "Ceny rostly rychleji, než se čekalo",
     "Ceny klesly o šest procent",
     "Předpověď byla přesná"
    ],
    "tr": "I prezzi sono saliti meno del previsto",
    "proof": "což je méně, než čekali analytici"
   },
   {
    "q": "Che cosa potrebbe far risalire i prezzi?",
    "right": "Dražší energie v zimě",
    "wrong": [
     "Levnější zelenina",
     "Nižší příjmy domácností",
     "Nedostatek vajec"
    ],
    "tr": "L'aumento dell'energia in inverno",
    "proof": "pokud v zimě podraží energie"
   }
  ]
 },
 {
  "level": 3,
  "title": "Spor o ořešák",
  "text": "Okresní soud zamítl žalobu pana Krejčího, který po sousedce požadoval pokácení starého ořešáku. Tvrdil, že strom stíní jeho skleník a padající ořechy poškozují střechu. Sousedka namítla, že ořešák tam stál dávno před stavbou skleníku. Soud jí dal za pravdu, nařídil jí však ořezat větve přesahující přes plot. Pan Krejčí se může proti rozhodnutí odvolat, zatím se ale nerozhodl, zda tak učiní.",
  "qs": [
   {
    "q": "Chi ha vinto la causa?",
    "right": "Sousedka",
    "wrong": [
     "Pan Krejčí",
     "Nikdo, spor trvá",
     "Oba stejně"
    ],
    "tr": "La vicina",
    "proof": "Soud jí dal za pravdu"
   },
   {
    "q": "Che cosa deve comunque fare la vicina?",
    "right": "Ořezat větve přes plot",
    "wrong": [
     "Pokácet ořešák",
     "Opravit střechu",
     "Zaplatit skleník"
    ],
    "tr": "Potare i rami oltre la recinzione",
    "proof": "nařídil jí však ořezat větve přesahující přes plot"
   },
   {
    "q": "Il signor Krejčí farà ricorso?",
    "right": "Ještě se nerozhodl",
    "wrong": [
     "Ano, už se odvolal",
     "Ne, odvolat se nemůže",
     "Ne, s rozsudkem souhlasí"
    ],
    "tr": "Non ha ancora deciso",
    "proof": "zatím se ale nerozhodl, zda tak učiní"
   }
  ]
 },
 {
  "level": 3,
  "title": "Reklamace",
  "text": "Vážená paní Malá, reaguji na Váš dopis ze dne 3. března. Zájezd jsem nezrušil já, nýbrž Vaše cestovní kancelář, a to pouhé dva dny před odjezdem. Nabídnutý poukaz na příští sezonu nepřijímám, neboť v létě budu v zahraničí. Žádám proto o vrácení celé částky, nikoli jen zálohy, nejpozději do konce měsíce. V opačném případě se obrátím na Českou obchodní inspekci. S pozdravem Jan Vrba",
  "qs": [
   {
    "q": "Chi ha annullato il viaggio?",
    "right": "Cestovní kancelář",
    "wrong": [
     "Jan Vrba",
     "Paní Malá sama",
     "Obchodní inspekce"
    ],
    "tr": "L'agenzia di viaggi",
    "proof": "Zájezd jsem nezrušil já, nýbrž Vaše cestovní kancelář"
   },
   {
    "q": "Che cosa chiede il signor Vrba?",
    "right": "Vrácení celé částky",
    "wrong": [
     "Jen vrácení zálohy",
     "Poukaz na příští sezonu",
     "Nový zájezd v létě"
    ],
    "tr": "La restituzione dell'intera somma",
    "proof": "Žádám proto o vrácení celé částky, nikoli jen zálohy"
   },
   {
    "q": "Perché rifiuta il buono?",
    "right": "V létě bude v zahraničí",
    "wrong": [
     "Je příliš levný",
     "Chce jet až za rok",
     "Zájezd se mu nelíbil"
    ],
    "tr": "In estate sarà all'estero",
    "proof": "neboť v létě budu v zahraničí"
   }
  ]
 },
 {
  "level": 3,
  "title": "Kolik spánku potřebujeme",
  "text": "Nová studie nepotvrdila rozšířenou představu, že každý člověk potřebuje osm hodin spánku. Výzkumníci sledovali dva tisíce dospělých a zjistili, že lidem se středním věkem stačilo sedm hodin, zatímco delší spánek jejich výkonnost nezlepšil. Pravidelnost se ukázala jako důležitější než délka: kdo chodil spát ve stejnou dobu, cítil se lépe i po kratší noci. Autoři ovšem upozorňují, že výsledky neplatí pro děti a dospívající.",
  "qs": [
   {
    "q": "Che cosa NON ha confermato lo studio?",
    "right": "Že každý potřebuje osm hodin",
    "wrong": [
     "Že pravidelnost je důležitá",
     "Že sedm hodin stačí",
     "Že děti spí víc"
    ],
    "tr": "Che tutti abbiano bisogno di otto ore",
    "proof": "nepotvrdila rozšířenou představu, že každý člověk potřebuje osm hodin spánku"
   },
   {
    "q": "Che cosa conta di più secondo lo studio?",
    "right": "Pravidelnost",
    "wrong": [
     "Délka spánku",
     "Věk",
     "Spát přes osm hodin"
    ],
    "tr": "La regolarità",
    "proof": "Pravidelnost se ukázala jako důležitější než délka"
   },
   {
    "q": "Per chi non valgono i risultati?",
    "right": "Pro děti a dospívající",
    "wrong": [
     "Pro lidi středního věku",
     "Pro dospělé ženy",
     "Pro seniory"
    ],
    "tr": "Per bambini e adolescenti",
    "proof": "výsledky neplatí pro děti a dospívající"
   }
  ]
 },
 {
  "level": 3,
  "title": "Ve vlaku",
  "text": "Starý pán seděl u okna a držel na klíně kufřík, jako by v něm vezl něco živého. Průvodčí už kolem něj prošla dvakrát a pokaždé jen pokývla, protože věděla, že jezdí každý čtvrtek do stejné stanice a zpátky. Nikdy tam nevystoupil z nádraží. Vždycky si jen sedl na lavičku, otevřel kufřík, podíval se na fotografii ženy v klobouku a dalším vlakem se vrátil. Dnes však poprvé vstal a vyšel ven, do města.",
  "qs": [
   {
    "q": "Che cosa c'è nella valigetta?",
    "right": "Fotografie ženy",
    "wrong": [
     "Něco živého",
     "Klobouk",
     "Jízdenka"
    ],
    "tr": "La foto di una donna",
    "proof": "podíval se na fotografii ženy v klobouku"
   },
   {
    "q": "Perché la controllora non gli chiede niente?",
    "right": "Zná ho, jezdí pravidelně",
    "wrong": [
     "Spí",
     "Nemá jízdenku",
     "Je to její otec"
    ],
    "tr": "Lo conosce, viaggia regolarmente",
    "proof": "věděla, že jezdí každý čtvrtek do stejné stanice a zpátky"
   },
   {
    "q": "Che cosa cambia oggi?",
    "right": "Poprvé jde do města",
    "wrong": [
     "Poprvé otevřel kufřík",
     "Jede jiným vlakem",
     "Vystoupil o stanici dřív"
    ],
    "tr": "Per la prima volta esce in città",
    "proof": "Dnes však poprvé vstal a vyšel ven, do města"
   }
  ]
 },
 {
  "level": 3,
  "title": "Park místo parkoviště",
  "text": "Zastupitelé městské části po dvou letech sporů rozhodli o osudu pozemku u náměstí. Původní plán počítal s parkovacím domem pro tři sta aut, proti němuž ale obyvatelé sepsali petici. Radnice proto návrh stáhla a nechala vypracovat novou studii. Místo parkoviště tu vznikne park s dětským hřištěm, pod ním však bude menší podzemní garáž pro sto aut, kterou si prosadili podnikatelé z okolí. Stavba začne nejdříve příští jaro.",
  "qs": [
   {
    "q": "Che cosa nascerà sul terreno?",
    "right": "Park a pod ním garáž",
    "wrong": [
     "Parkovací dům pro tři sta aut",
     "Jen park bez garáže",
     "Nové náměstí"
    ],
    "tr": "Un parco, con sotto un garage",
    "proof": "tu vznikne park s dětským hřištěm, pod ním však bude menší podzemní garáž"
   },
   {
    "q": "Chi ha voluto il garage?",
    "right": "Podnikatelé z okolí",
    "wrong": [
     "Obyvatelé s peticí",
     "Zastupitelé",
     "Rodiče dětí"
    ],
    "tr": "Gli imprenditori della zona",
    "proof": "kterou si prosadili podnikatelé z okolí"
   },
   {
    "q": "Quando cominceranno i lavori?",
    "right": "Nejdříve příští jaro",
    "wrong": [
     "Nejpozději příští jaro",
     "Za dva roky",
     "Hned teď"
    ],
    "tr": "Non prima della prossima primavera",
    "proof": "Stavba začne nejdříve příští jaro"
   }
  ]
 },
 {
  "level": 3,
  "title": "Výluka na trati",
  "text": "Od 4. do 18. července nepojedou kvůli opravě mostu vlaky mezi Berounem a Zdicemi. Cestující přepraví náhradní autobusy, které odjíždějí před nádražím, s výjimkou víkendů, kdy budou stát na autobusovém nádraží. Jízdní kola autobusy nevezou. Rychlíky pojedou objížďkou, a proto budou mít zpoždění až dvacet minut. Jízdenky zakoupené před výlukou zůstávají v platnosti, místenky však bude třeba vyměnit u pokladny.",
  "qs": [
   {
    "q": "Dove partono gli autobus di sabato?",
    "right": "Z autobusového nádraží",
    "wrong": [
     "Zpřed vlakového nádraží",
     "Od mostu",
     "Ze Zdic"
    ],
    "tr": "Dalla stazione degli autobus",
    "proof": "s výjimkou víkendů, kdy budou stát na autobusovém nádraží"
   },
   {
    "q": "Che cosa è vietato sugli autobus?",
    "right": "Jízdní kola",
    "wrong": [
     "Psy",
     "Kufry",
     "Kočárky"
    ],
    "tr": "Le biciclette",
    "proof": "Jízdní kola autobusy nevezou"
   },
   {
    "q": "Che cosa va cambiato alla cassa?",
    "right": "Místenky",
    "wrong": [
     "Jízdenky",
     "Kola",
     "Jízdní řády"
    ],
    "tr": "Le prenotazioni del posto",
    "proof": "místenky však bude třeba vyměnit u pokladny"
   }
  ]
 },
 {
  "level": 3,
  "title": "Kuchař, který nesnáší pěnu",
  "text": "Když jsem před dvaceti lety začínal, chtěl jsem vařit složitě, s pěnami a gely. Dnes bych to nikomu nedoporučil. Host si nepřijde pro moje ego, ale pro dobrý oběd. Největší ocenění pro mě nebyla hvězda, kterou jsme dostali loni, nýbrž chvíle, kdy mi stará paní řekla, že svíčková chutná jako od její maminky. Hvězdu si samozřejmě vážím, ale kdybych měl vybrat, nechám si tu paní.",
  "qs": [
   {
    "q": "Che cosa pensa oggi delle spume e dei gel?",
    "right": "Nedoporučil by je",
    "wrong": [
     "Pořád je používá",
     "Jsou základ dobrého oběda",
     "Dostal za ně hvězdu"
    ],
    "tr": "Non li consiglierebbe",
    "proof": "Dnes bych to nikomu nedoporučil"
   },
   {
    "q": "Qual è stato il suo riconoscimento più grande?",
    "right": "Slova staré paní",
    "wrong": [
     "Hvězda z loňska",
     "Recept od maminky",
     "Dvacet let praxe"
    ],
    "tr": "Le parole di una vecchia signora",
    "proof": "Největší ocenění pro mě nebyla hvězda"
   },
   {
    "q": "Che cosa ha detto la signora della svíčková?",
    "right": "Chutná jako od její maminky",
    "wrong": [
     "Je příliš složitá",
     "Zaslouží si hvězdu",
     "Chutná jako v restauraci"
    ],
    "tr": "Sa di quella di sua madre",
    "proof": "svíčková chutná jako od její maminky"
   }
  ]
 },
 {
  "level": 3,
  "title": "Listopad 1989",
  "text": "Sedmnáctého listopadu 1989 se v Praze konala povolená studentská demonstrace k výročí událostí z roku 1939. Když se průvod vydal do centra, zastavila ho na Národní třídě policie a demonstranty zbila. Studenti a divadla vyhlásili stávku a o deset dní později se konala generální stávka, do níž se zapojily miliony lidí. Vláda postupně ustupovala a koncem prosince byl prezidentem zvolen Václav Havel, který byl ještě začátkem roku ve vězení.",
  "qs": [
   {
    "q": "Dove la polizia ha fermato il corteo?",
    "right": "Na Národní třídě",
    "wrong": [
     "Na Václavském náměstí",
     "Na Hradě",
     "U divadla"
    ],
    "tr": "In Národní třída",
    "proof": "zastavila ho na Národní třídě policie"
   },
   {
    "q": "Quanti giorni dopo c'è stato lo sciopero generale?",
    "right": "Za deset dní",
    "wrong": [
     "Za sedmnáct dní",
     "Za měsíc",
     "Hned druhý den"
    ],
    "tr": "Dieci giorni dopo",
    "proof": "o deset dní později se konala generální stávka"
   },
   {
    "q": "Dov'era Václav Havel all'inizio del 1989?",
    "right": "Ve vězení",
    "wrong": [
     "Na Hradě",
     "V divadle",
     "V zahraničí"
    ],
    "tr": "In prigione",
    "proof": "který byl ještě začátkem roku ve vězení"
   }
  ]
 },
 {
  "level": 3,
  "title": "Odkud se vzal robot",
  "text": "Slovo robot dnes zná celý svět, ale málokdo ví, že pochází z češtiny. Poprvé se objevilo v divadelní hře Karla Čapka R.U.R. z roku 1920. Čapek původně chtěl umělým dělníkům říkat labori, ale jeho bratr Josef mu navrhl slovo roboti, odvozené od slova robota, tedy těžká nucená práce. Hra měla premiéru v Národním divadle v roce 1921 a brzy se hrála po celém světě.",
  "qs": [
   {
    "q": "Chi ha proposto la parola «robot»?",
    "right": "Josef Čapek",
    "wrong": [
     "Karel Čapek",
     "Herec z Národního divadla",
     "Neznámý novinář"
    ],
    "tr": "Josef Čapek",
    "proof": "jeho bratr Josef mu navrhl slovo roboti"
   },
   {
    "q": "Come voleva chiamarli all'inizio Karel Čapek?",
    "right": "Labori",
    "wrong": [
     "Dělníci",
     "Automaty",
     "Androidi"
    ],
    "tr": "Labori",
    "proof": "chtěl umělým dělníkům říkat labori"
   },
   {
    "q": "Che cosa vuol dire «robota»?",
    "right": "Těžká nucená práce",
    "wrong": [
     "Stroj",
     "Umělý člověk",
     "Továrna"
    ],
    "tr": "Lavoro pesante e forzato",
    "proof": "robota, tedy těžká nucená práce"
   }
  ]
 },
 {
  "level": 3,
  "title": "Pražské metro",
  "text": "První úsek pražského metra byl otevřen v květnu 1974 a vedl z Florence na Kačerov. Dnes má metro tři linky, které se označují písmeny a barvami: A je zelená, B žlutá a C červená. Ve výstavbě je čtvrtá linka D, modrá, která má vést z centra na jih města. Nejhlubší stanice, Náměstí Míru, leží přes padesát metrů pod zemí a její eskalátory patří k nejdelším v Evropě.",
  "qs": [
   {
    "q": "Di che colore è la linea B?",
    "right": "Žlutou",
    "wrong": [
     "Zelenou",
     "Červenou",
     "Modrou"
    ],
    "tr": "Gialla",
    "proof": "B žlutá"
   },
   {
    "q": "Quale linea si sta costruendo?",
    "right": "Linka D",
    "wrong": [
     "Linka E",
     "Linka C",
     "Linka A"
    ],
    "tr": "La linea D",
    "proof": "Ve výstavbě je čtvrtá linka D"
   },
   {
    "q": "Che cosa ha di speciale la stazione Náměstí Míru?",
    "right": "Je nejhlubší",
    "wrong": [
     "Je nejstarší",
     "Je nejnovější",
     "Je největší"
    ],
    "tr": "È la più profonda",
    "proof": "Nejhlubší stanice, Náměstí Míru"
   }
  ]
 },
 {
  "level": 3,
  "title": "Karlovy Vary",
  "text": "Karlovy Vary jsou nejznámější české lázně. Prameny horké minerální vody tu podle pověsti objevil sám císař Karel IV. při lovu. Nejteplejší pramen, Vřídlo, má kolem 73 stupňů a tryská do výšky až dvanácti metrů. Návštěvníci pijí vodu z porcelánových pohárků se zobáčkem a zakusují k tomu tenké lázeňské oplatky.",
  "qs": [
   {
    "q": "Chi scoprì le sorgenti, secondo la leggenda?",
    "right": "Karel IV.",
    "wrong": [
     "Rudolf II.",
     "Jan Hus",
     "Josef II."
    ],
    "tr": "Carlo IV",
    "proof": "objevil sám císař Karel IV. při lovu"
   },
   {
    "q": "Quanto è calda la sorgente Vřídlo?",
    "right": "Asi 73 stupňů",
    "wrong": [
     "Asi 37 stupňů",
     "Asi 100 stupňů",
     "Asi 12 stupňů"
    ],
    "tr": "Circa 73 gradi",
    "proof": "má kolem 73 stupňů"
   },
   {
    "q": "Che cosa si mangia bevendo l'acqua?",
    "right": "Lázeňské oplatky",
    "wrong": [
     "Koláče",
     "Rohlíky",
     "Perník"
    ],
    "tr": "Le cialde termali",
    "proof": "lázeňské oplatky"
   }
  ]
 },
 {
  "level": 3,
  "title": "Krteček",
  "text": "Krtečka, malého krtka s velkýma očima, nakreslil Zdeněk Miler. První film o něm, Jak krtek ke kalhotkám přišel, vznikl v roce 1957. Miler chtěl, aby jeho postavička byla srozumitelná dětem na celém světě, a proto krtek skoro nemluví: místo slov se jen směje, diví nebo zvolá „Ahoj!“. Hlasy postav namluvily Milerovy dcery. V roce 2011 letěl plyšový Krteček do vesmíru s americkým astronautem.",
  "qs": [
   {
    "q": "Perché il Krtek quasi non parla?",
    "right": "Aby mu rozuměly všechny děti",
    "wrong": [
     "Protože je malý",
     "Protože Miler nechtěl psát texty",
     "Protože je to krtek"
    ],
    "tr": "Perché lo capiscano i bambini di tutto il mondo",
    "proof": "aby jeho postavička byla srozumitelná dětem na celém světě"
   },
   {
    "q": "Chi ha dato le voci ai personaggi?",
    "right": "Milerovy dcery",
    "wrong": [
     "Herci z Národního divadla",
     "Sám Miler",
     "Děti ze školy"
    ],
    "tr": "Le figlie di Miler",
    "proof": "Hlasy postav namluvily Milerovy dcery"
   },
   {
    "q": "Dove è andato il Krtek nel 2011?",
    "right": "Do vesmíru",
    "wrong": [
     "Do Ameriky",
     "Do Japonska",
     "Na Sněžku"
    ],
    "tr": "Nello spazio",
    "proof": "letěl plyšový Krteček do vesmíru"
   }
  ]
 },
 {
  "level": 1,
  "title": "Na trhu",
  "text": "V sobotu ráno jdu s maminkou na trh. Kupujeme jablka, mrkev a čerstvý chléb. Paní u stánku má ráda moji maminku a dává mi jednu hrušku zadarmo. Platíme dvě stě korun. Domů jedeme tramvají číslo devět.",
  "qs": [
   {
    "q": "Quando vanno al mercato?",
    "right": "V sobotu ráno",
    "wrong": [
     "V neděli večer",
     "V pátek odpoledne"
    ],
    "tr": "Sabato mattina",
    "proof": "V sobotu ráno jdu s maminkou na trh"
   },
   {
    "q": "Che cosa riceve gratis il bambino?",
    "right": "Hrušku",
    "wrong": [
     "Jablko",
     "Chléb"
    ],
    "tr": "Una pera",
    "proof": "dává mi jednu hrušku zadarmo"
   },
   {
    "q": "Quanto pagano?",
    "right": "Dvě stě korun",
    "wrong": [
     "Sto korun",
     "Tři sta korun"
    ],
    "tr": "Duecento corone",
    "proof": "Platíme dvě stě korun"
   }
  ]
 },
 {
  "level": 1,
  "title": "Bobík",
  "text": "Mám psa. Jmenuje se Bobík a je mu pět let. Je hnědý a má bílé ucho. Každý den chodíme na procházku do lesa. Bobík nemá rád kočky, ale má rád děti. Večer spí v kuchyni pod stolem.",
  "qs": [
   {
    "q": "Quanti anni ha Bobík?",
    "right": "Pět let",
    "wrong": [
     "Tři roky",
     "Deset let"
    ],
    "tr": "Cinque anni",
    "proof": "je mu pět let"
   },
   {
    "q": "Dove dorme Bobík la sera?",
    "right": "V kuchyni pod stolem",
    "wrong": [
     "V obýváku na gauči",
     "Na zahradě"
    ],
    "tr": "In cucina sotto il tavolo",
    "proof": "Večer spí v kuchyni pod stolem"
   },
   {
    "q": "Che cosa non piace a Bobík?",
    "right": "Kočky",
    "wrong": [
     "Děti",
     "Les"
    ],
    "tr": "I gatti",
    "proof": "Bobík nemá rád kočky"
   }
  ]
 },
 {
  "level": 2,
  "title": "Nová práce",
  "text": "Pavla dlouho pracovala jako prodavačka v obchodě s oblečením. Práce ji bavila, ale musela pracovat i o víkendech a na rodinu jí nezbýval čas. Loni na podzim si proto našla místo v knihovně. Teď vydělává o něco méně, ale každý víkend má volno a může jezdit s dětmi na hory. Říká, že svého rozhodnutí nikdy nelitovala.",
  "qs": [
   {
    "q": "Perché Pavla ha cambiato lavoro?",
    "right": "Neměla čas na rodinu",
    "wrong": [
     "Práce ji nebavila",
     "Chtěla vydělávat víc",
     "Obchod zavřeli"
    ],
    "tr": "Non aveva tempo per la famiglia",
    "proof": "na rodinu jí nezbýval čas"
   },
   {
    "q": "Dove lavora adesso Pavla?",
    "right": "V knihovně",
    "wrong": [
     "V obchodě s oblečením",
     "Ve škole",
     "Na horách"
    ],
    "tr": "In biblioteca",
    "proof": "našla místo v knihovně"
   },
   {
    "q": "Che cosa è cambiato con lo stipendio?",
    "right": "Vydělává trochu méně",
    "wrong": [
     "Vydělává víc",
     "Vydělává stejně",
     "Nevydělává nic"
    ],
    "tr": "Guadagna un po’ meno",
    "proof": "vydělává o něco méně"
   }
  ]
 },
 {
  "level": 2,
  "title": "Na Sněžku",
  "text": "V létě jsme s kamarády jeli do Krkonoš. Chtěli jsme vylézt na Sněžku, nejvyšší horu Česka. Ráno bylo krásně, a tak jsme vyšli už v sedm hodin. Nahoře ale začalo pršet a foukal silný vítr. Do chaty jsme se vrátili úplně mokří, ale šťastní.",
  "qs": [
   {
    "q": "In quali montagne sono andati?",
    "right": "Do Krkonoš",
    "wrong": [
     "Na Šumavu",
     "Do Jeseníků",
     "Do Beskyd"
    ],
    "tr": "Nei Monti dei Giganti (Krkonoše)",
    "proof": "jeli do Krkonoš"
   },
   {
    "q": "A che ora sono partiti a piedi?",
    "right": "V sedm hodin",
    "wrong": [
     "V osm hodin",
     "V šest hodin",
     "V poledne"
    ],
    "tr": "Alle sette",
    "proof": "vyšli už v sedm hodin"
   },
   {
    "q": "Com’era il tempo in cima?",
    "right": "Pršelo a foukalo",
    "wrong": [
     "Bylo krásně",
     "Sněžilo",
     "Bylo horko"
    ],
    "tr": "Pioveva e tirava vento",
    "proof": "Nahoře ale začalo pršet a foukal silný vítr"
   }
  ]
 },
 {
  "level": 3,
  "title": "Slovo robot",
  "text": "Slovo robot dnes zná celý svět, ale málokdo ví, že pochází z češtiny. Poprvé se objevilo ve hře Karla Čapka R.U.R., kterou napsal v roce 1920. Čapek chtěl své umělé dělníky původně nazvat laboři, ale jeho bratr Josef, malíř, mu poradil slovo roboti. To je odvozené od staršího slova robota, které znamenalo těžkou nucenou práci. Hra měla premiéru v Národním divadle v roce 1921 a brzy se hrála i v New Yorku a Londýně.",
  "qs": [
   {
    "q": "Chi ha suggerito la parola «robot»?",
    "right": "Bratr Josef",
    "wrong": [
     "Sám Karel Čapek",
     "Herec z Národního divadla",
     "Jeden londýnský novinář"
    ],
    "tr": "Il fratello Josef",
    "proof": "jeho bratr Josef, malíř, mu poradil slovo roboti"
   },
   {
    "q": "Che cosa significava «robota»?",
    "right": "Těžkou nucenou práci",
    "wrong": [
     "Stroj",
     "Umělého člověka",
     "Malou továrnu"
    ],
    "tr": "Un lavoro pesante e forzato",
    "proof": "znamenalo těžkou nucenou práci"
   },
   {
    "q": "Come voleva chiamarli prima Čapek?",
    "right": "Laboři",
    "wrong": [
     "Dělníci",
     "Strojníci",
     "Automati"
    ],
    "tr": "Labori",
    "proof": "původně nazvat laboři"
   }
  ]
 },
 {
  "level": 3,
  "title": "Pražský orloj",
  "text": "Pražský orloj na Staroměstské radnici sestrojil v roce 1410 hodinář Mikuláš z Kadaně podle výpočtů astronoma Jana Šindela. Je to nejstarší orloj na světě, který dodnes funguje. Každou hodinu se nahoře otevřou dvě okénka a v nich se ukážou apoštolové. Kostlivec, který představuje smrt, přitom zvoní zvoncem a kývá hlavou. Sochy apoštolů ale nejsou tak staré jako samotný orloj: přibyly až v devatenáctém století.",
  "qs": [
   {
    "q": "Chi ha costruito l’orologio astronomico?",
    "right": "Hodinář Mikuláš z Kadaně",
    "wrong": [
     "Astronom Jan Šindel",
     "Král Karel IV.",
     "Mistr Hanuš"
    ],
    "tr": "L’orologiaio Mikuláš di Kadaň",
    "proof": "sestrojil v roce 1410 hodinář Mikuláš z Kadaně"
   },
   {
    "q": "Che cosa fa lo scheletro?",
    "right": "Zvoní a kývá hlavou",
    "wrong": [
     "Otevírá okénka",
     "Tančí s apoštoly",
     "Ukazuje čas"
    ],
    "tr": "Suona la campanella e muove la testa",
    "proof": "zvoní zvoncem a kývá hlavou"
   },
   {
    "q": "Quando sono arrivate le statue degli apostoli?",
    "right": "V devatenáctém století",
    "wrong": [
     "V roce 1410",
     "V osmnáctém století",
     "Ve dvacátém století"
    ],
    "tr": "Nel diciannovesimo secolo",
    "proof": "přibyly až v devatenáctém století"
   }
  ]
 }
];


/* English */
TR.en = {
  "Dove abita Marie?": "Where does Marie live?",
  "A Brno": "In Brno",
  "A che piano è l'appartamento?": "Which floor is the flat on?",
  "Al terzo piano": "On the third floor",
  "Che cosa fa la gatta tutto il giorno?": "What does the cat do all day?",
  "Dorme": "She sleeps",
  "Chi ha segnato il gol?": "Who scored the goal?",
  "Novák": "Novák",
  "A che ora è cominciata la partita?": "What time did the match start?",
  "Alle tre": "At three",
  "Quante persone c'erano allo stadio?": "How many people were at the stadium?",
  "Mille": "A thousand",
  "Quando pioverà?": "When will it rain?",
  "La sera": "In the evening",
  "Quanti gradi ci saranno nel pomeriggio?": "How many degrees will it be in the afternoon?",
  "Dieci": "Ten",
  "Che cosa devi portare?": "What do you need to take?",
  "L'ombrello": "An umbrella",
  "Che cosa non c'è oggi nel negozio?": "What isn't there in the shop today?",
  "Il latte": "Milk",
  "Quante uova vuole?": "How many eggs does she want?",
  "Sei": "Six",
  "Come torna a casa?": "How does he get home?",
  "A piedi": "On foot",
  "Chi scrive la lettera?": "Who is writing the letter?",
  "La nonna": "Grandma",
  "Chi arriva domenica?": "Who is coming on Sunday?",
  "La zia Jana": "Aunt Jana",
  "Che cosa fa il nonno?": "What does Grandpa do?",
  "Lavora in giardino": "He works in the garden",
  "Quale materia non gli piace?": "Which subject doesn't he like?",
  "La geografia": "Geography",
  "In che classe è?": "What year is he in?",
  "In quinta": "In fifth year",
  "A che ora torna a casa?": "What time does he get home?",
  "Alle due": "At two",
  "Dove lavora la signora Nováková?": "Where does Mrs Nováková work?",
  "In ospedale": "In a hospital",
  "Quanti anni ha Tereza?": "How old is Tereza?",
  "Otto": "Eight",
  "Dove vanno nel fine settimana?": "Where are they going at the weekend?",
  "Al cottage": "To the cottage",
  "Che cosa è chiuso?": "What is closed?",
  "La biblioteca": "The library",
  "Quando riapre?": "When does it open again?",
  "Lunedì": "On Monday",
  "Dove si possono restituire i libri?": "Where can you return books?",
  "Nella cassetta vicino alla porta": "In the box by the door",
  "A che ora parte il treno?": "What time does the train leave?",
  "Alle nove": "At nine",
  "Quanto dura il viaggio?": "How long is the journey?",
  "Quaranta minuti": "Forty minutes",
  "Dove pranzano?": "Where are they having lunch?",
  "Al ristorante": "At a restaurant",
  "Quante uova servono?": "How many eggs do you need?",
  "Due": "Two",
  "Com'è la padella?": "What is the pan like?",
  "Calda": "Hot",
  "Con che cosa si servono?": "What are they served with?",
  "Con la marmellata": "With jam",
  "Chi ha segnato il gol della vittoria?": "Who scored the winning goal?",
  "Kolář": "Kolář",
  "Per chi gioca Hrubý?": "Who does Hrubý play for?",
  "Per la Viktoria": "For Viktoria",
  "Quando è entrato in campo Kolář?": "When did Kolář come on?",
  "Nel secondo tempo": "In the second half",
  "Dove è stato visto l'ultima volta?": "Where was he last seen?",
  "Vicino al parco giochi": "Near the playground",
  "Di che cosa ha paura Rex?": "What is Rex afraid of?",
  "Delle auto": "Cars",
  "Di che colore è il collare?": "What colour is the collar?",
  "Rosso": "Red",
  "Ogni quanto passa il tram la domenica?": "How often does the tram run on Sundays?",
  "Ogni quindici minuti": "Every fifteen minutes",
  "Che cosa succede di notte?": "What happens at night?",
  "La linea non circola": "The line doesn't run",
  "Che cosa cambia nel prezzo del biglietto?": "What changes in the ticket price?",
  "Niente, resta uguale": "Nothing, it stays the same",
  "Perché il viaggio è stato così lungo?": "Why was the journey so long?",
  "C'era una lunga coda in autostrada": "There was a long queue on the motorway",
  "Che cosa hanno fatto i primi tre giorni?": "What did they do for the first three days?",
  "Hanno giocato a carte": "They played cards",
  "Come vogliono viaggiare la prossima volta?": "How do they want to travel next time?",
  "In aereo": "By plane",
  "Ogni quanto si lavora di sabato?": "How often do you work on Saturdays?",
  "Una volta al mese": "Once a month",
  "Che cosa NON è necessario?": "What is NOT necessary?",
  "Avere esperienza": "Having experience",
  "A che ora apre il negozio?": "What time does the shop open?",
  "Alle sette": "At seven",
  "Che cosa ha detto la dottoressa?": "What did the doctor say?",
  "È solo un raffreddore": "It's just a cold",
  "Quanto ha aspettato?": "How long did she wait?",
  "Quasi un'ora": "Almost an hour",
  "Che cosa deve bere?": "What does she have to drink?",
  "Molto tè": "Lots of tea",
  "Perché Kateřina si è trasferita?": "Why did Kateřina move?",
  "Ha trovato un nuovo lavoro": "She found a new job",
  "Chi suona la tromba?": "Who plays the trumpet?",
  "Il signor Horák": "Mr Horák",
  "Com'è il nuovo appartamento rispetto al vecchio?": "How does the new flat compare with the old one?",
  "Più piccolo e più caro": "Smaller and more expensive",
  "Che cosa non è piaciuto all'autore?": "What didn't the author like?",
  "Il servizio lento": "The slow service",
  "Perché ci tornerà?": "Why will he go back?",
  "Per il giardino": "For the garden",
  "Quando è chiuso il caffè?": "When is the café closed?",
  "Quando ha preso il nome di Carlo?": "When did it get Charles's name?",
  "Nell'Ottocento": "In the nineteenth century",
  "Quante statue ci sono?": "How many statues are there?",
  "Trenta": "Thirty",
  "Chi può passare oggi sul ponte?": "Who can cross the bridge today?",
  "Solo i pedoni": "Only pedestrians",
  "Che cosa devono portare i vicini?": "What should the neighbours bring?",
  "Un'insalata o qualcosa di dolce": "A salad or something sweet",
  "Che cosa succede se piove?": "What happens if it rains?",
  "Vanno nella saletta comune": "They go to the common room",
  "Chi organizza la festa?": "Who is organising the party?",
  "Il comitato del condominio": "The residents' committee",
  "Com'era il risultato alla fine dei tempi regolamentari?": "What was the score at the end of normal time?",
  "Due a due": "Two all",
  "Chi ha sbagliato il rigore?": "Who missed the penalty?",
  "Hoeness": "Hoeness",
  "Dove ha tirato Panenka?": "Where did Panenka shoot?",
  "In mezzo alla porta": "Into the middle of the goal",
  "Che cosa è costato meno dell'anno scorso?": "What cost less than last year?",
  "Frutta e verdura": "Fruit and vegetables",
  "Com'è stato il risultato rispetto alle previsioni?": "How did the result compare with the forecasts?",
  "I prezzi sono saliti meno del previsto": "Prices rose less than expected",
  "Che cosa potrebbe far risalire i prezzi?": "What could make prices go up again?",
  "L'aumento dell'energia in inverno": "Higher energy prices in winter",
  "Chi ha vinto la causa?": "Who won the case?",
  "La vicina": "The neighbour",
  "Che cosa deve comunque fare la vicina?": "What does the neighbour have to do anyway?",
  "Potare i rami oltre la recinzione": "Cut back the branches over the fence",
  "Il signor Krejčí farà ricorso?": "Will Mr Krejčí appeal?",
  "Non ha ancora deciso": "He hasn't decided yet",
  "Chi ha annullato il viaggio?": "Who cancelled the trip?",
  "L'agenzia di viaggi": "The travel agency",
  "Che cosa chiede il signor Vrba?": "What is Mr Vrba asking for?",
  "La restituzione dell'intera somma": "A refund of the whole amount",
  "Perché rifiuta il buono?": "Why does he refuse the voucher?",
  "In estate sarà all'estero": "He will be abroad in the summer",
  "Che cosa NON ha confermato lo studio?": "What did the study NOT confirm?",
  "Che tutti abbiano bisogno di otto ore": "That everyone needs eight hours",
  "Che cosa conta di più secondo lo studio?": "What matters most according to the study?",
  "La regolarità": "Regularity",
  "Per chi non valgono i risultati?": "Who do the results not apply to?",
  "Per bambini e adolescenti": "Children and teenagers",
  "Che cosa c'è nella valigetta?": "What is in the briefcase?",
  "La foto di una donna": "A photo of a woman",
  "Perché la controllora non gli chiede niente?": "Why doesn't the ticket inspector ask him anything?",
  "Lo conosce, viaggia regolarmente": "She knows him, he travels regularly",
  "Che cosa cambia oggi?": "What changes today?",
  "Per la prima volta esce in città": "For the first time he goes out into town",
  "Che cosa nascerà sul terreno?": "What will be built on the site?",
  "Un parco, con sotto un garage": "A park, with a car park underneath",
  "Chi ha voluto il garage?": "Who wanted the car park?",
  "Gli imprenditori della zona": "Local business owners",
  "Quando cominceranno i lavori?": "When will the work start?",
  "Non prima della prossima primavera": "Not before next spring",
  "Dove partono gli autobus di sabato?": "Where do the buses leave from on Saturday?",
  "Dalla stazione degli autobus": "From the bus station",
  "Che cosa è vietato sugli autobus?": "What is not allowed on the buses?",
  "Le biciclette": "Bicycles",
  "Che cosa va cambiato alla cassa?": "What needs to be changed at the ticket office?",
  "Le prenotazioni del posto": "Seat reservations",
  "Che cosa pensa oggi delle spume e dei gel?": "What does he think of foams and gels today?",
  "Non li consiglierebbe": "He wouldn't recommend them",
  "Qual è stato il suo riconoscimento più grande?": "What was his greatest reward?",
  "Le parole di una vecchia signora": "The words of an old lady",
  "Che cosa ha detto la signora della svíčková?": "What did the lady say about the svíčková?",
  "Sa di quella di sua madre": "It tastes like her mother's",
  "Dove la polizia ha fermato il corteo?": "Where did the police stop the march?",
  "In Národní třída": "On Národní třída",
  "Quanti giorni dopo c'è stato lo sciopero generale?": "How many days later was the general strike?",
  "Dieci giorni dopo": "Ten days later",
  "Dov'era Václav Havel all'inizio del 1989?": "Where was Václav Havel at the beginning of 1989?",
  "In prigione": "In prison",
  "← Menu": "← Menu",
  "Punti": "Points",
  "Leggi e ricorda": "Read and remember",
  "Hai poco tempo per leggere un brano in ceco. Poi il testo sparisce e devi rispondere a 3 domande.": "You have a short time to read a passage in Czech. Then the text disappears and you have to answer 3 questions.",
  "Livello": "Level",
  "Semplice": "Simple",
  "Medio": "Medium",
  "Difficile": "Hard",
  "Inizia a leggere": "Start reading",
  "Ho finito di leggere": "I've finished reading",
  "giuste": "correct",
  "punti": "points",
  "brani letti": "passages read",
  "Prossimo brano": "Next passage",
  "Cambia livello": "Change level",
  "Brani letti a questo livello: {n}. Risposte giuste: {a} su {b}.": "Passages read at this level: {n}. Correct answers: {a} out of {b}.",
  "Domanda {a} di {b}": "Question {a} of {b}",
  "Giusto": "Correct",
  "La risposta giusta è: {a}": "The correct answer is: {a}",
  "Nel testo:": "In the text:",
  "Avanti": "Next",
  "Vedi il risultato": "See the result",
  "Perfetto!": "Perfect!",
  "Rileggi con calma": "Read it again calmly",
  "Bene, ma qualcosa è sfuggito": "Good, but something slipped past you",
  "Dove va Petr?": "Where is Petr going?",
  "A Olomouc": "To Olomouc",
  "Dove ha comprato il biglietto?": "Where did he buy the ticket?",
  "Al distributore automatico": "At the ticket machine",
  "Che cosa mangia in treno?": "What does he eat on the train?",
  "Un panino (rohlík)": "A roll (rohlík)",
  "Che cosa fa male a Jana?": "What hurts Jana?",
  "La gola": "Her throat",
  "Quanti giorni deve restare a casa?": "How many days does she have to stay at home?",
  "Tre giorni": "Three days",
  "Tè": "Tea",
  "Quanti anni compie Tomáš?": "How old is Tomáš turning?",
  "Che torta prepara la mamma?": "What cake is Mum making?",
  "Una torta al cioccolato": "A chocolate cake",
  "Che cosa desidera Tomáš?": "What does Tomáš want?",
  "Una bici nuova": "A new bike",
  "Che cosa ordina Martin?": "What does Martin order?",
  "Formaggio fritto": "Fried cheese",
  "Che cosa bevono?": "What are they drinking?",
  "Limonata": "Lemonade",
  "Come pagano?": "How do they pay?",
  "Con la carta": "By card",
  "Perché Klára si è trasferita?": "Why did Klára move?",
  "Per un lavoro nuovo": "For a new job",
  "Quanto ci mette per andare al lavoro?": "How long does it take her to get to work?",
  "Venti minuti": "Twenty minutes",
  "Dove lava i vestiti?": "Where does she wash her clothes?",
  "Dalla vicina": "At the neighbour's",
  "Dove ha perso il portafoglio?": "Where did he lose his wallet?",
  "Sul tram": "On the tram",
  "Che cosa ha fatto subito?": "What did he do straight away?",
  "Ha bloccato la carta": "He blocked his card",
  "Che cosa mancava nel portafoglio?": "What was missing from the wallet?",
  "I soldi": "The money",
  "Quando va al corso?": "When does she go to the course?",
  "Martedì e giovedì": "Tuesday and Thursday",
  "Che cosa è più difficile per lei?": "What is hardest for her?",
  "I casi e le vocali lunghe": "The cases and the long vowels",
  "Che cosa le consiglia l'insegnante?": "What does the teacher advise her?",
  "Leggere di più": "To read more",
  "A chi manda il pacco?": "Who is she sending the parcel to?",
  "Alla nonna": "To her grandma",
  "Quasi quaranta minuti": "Almost forty minutes",
  "Quando arriverà il pacco?": "When will the parcel arrive?",
  "Entro due giorni": "Within two days",
  "Chi ha proposto la parola «robot»?": "Who suggested the word «robot»?",
  "Josef Čapek": "Josef Čapek",
  "Come voleva chiamarli all'inizio Karel Čapek?": "What did Karel Čapek want to call them at first?",
  "Labori": "Labori",
  "Che cosa vuol dire «robota»?": "What does «robota» mean?",
  "Lavoro pesante e forzato": "Hard, forced labour",
  "Di che colore è la linea B?": "What colour is line B?",
  "Gialla": "Yellow",
  "Quale linea si sta costruendo?": "Which line is being built?",
  "La linea D": "Line D",
  "Che cosa ha di speciale la stazione Náměstí Míru?": "What is special about Náměstí Míru station?",
  "È la più profonda": "It is the deepest",
  "Chi scoprì le sorgenti, secondo la leggenda?": "Who discovered the springs, according to the legend?",
  "Carlo IV": "Charles IV",
  "Quanto è calda la sorgente Vřídlo?": "How hot is the Vřídlo spring?",
  "Circa 73 gradi": "About 73 degrees",
  "Che cosa si mangia bevendo l'acqua?": "What do people eat while drinking the water?",
  "Le cialde termali": "Spa wafers",
  "Perché il Krtek quasi non parla?": "Why does Krtek (the Little Mole) hardly speak?",
  "Perché lo capiscano i bambini di tutto il mondo": "So that children all over the world understand him",
  "Chi ha dato le voci ai personaggi?": "Who gave the characters their voices?",
  "Le figlie di Miler": "Miler's daughters",
  "Dove è andato il Krtek nel 2011?": "Where did Krtek go in 2011?",
  "Nello spazio": "Into space",
  "Quando vanno al mercato?": "When do they go to the market?",
  "Sabato mattina": "On Saturday morning",
  "Che cosa riceve gratis il bambino?": "What does the child get for free?",
  "Una pera": "A pear",
  "Quanto pagano?": "How much do they pay?",
  "Duecento corone": "Two hundred crowns",
  "Quanti anni ha Bobík?": "How old is Bobík?",
  "Cinque anni": "Five years old",
  "Dove dorme Bobík la sera?": "Where does Bobík sleep in the evening?",
  "In cucina sotto il tavolo": "In the kitchen under the table",
  "Che cosa non piace a Bobík?": "What doesn't Bobík like?",
  "I gatti": "Cats",
  "Perché Pavla ha cambiato lavoro?": "Why did Pavla change jobs?",
  "Non aveva tempo per la famiglia": "She had no time for her family",
  "Dove lavora adesso Pavla?": "Where does Pavla work now?",
  "In biblioteca": "In a library",
  "Che cosa è cambiato con lo stipendio?": "What changed with her salary?",
  "Guadagna un po’ meno": "She earns a bit less",
  "In quali montagne sono andati?": "Which mountains did they go to?",
  "Nei Monti dei Giganti (Krkonoše)": "The Giant Mountains (Krkonoše)",
  "A che ora sono partiti a piedi?": "What time did they set off on foot?",
  "Com’era il tempo in cima?": "What was the weather like at the top?",
  "Pioveva e tirava vento": "It was raining and windy",
  "Chi ha suggerito la parola «robot»?": "Who suggested the word «robot»?",
  "Il fratello Josef": "His brother Josef",
  "Che cosa significava «robota»?": "What did «robota» mean?",
  "Un lavoro pesante e forzato": "Hard, forced labour",
  "Come voleva chiamarli prima Čapek?": "What did Čapek want to call them first?",
  "Chi ha costruito l’orologio astronomico?": "Who built the astronomical clock?",
  "L’orologiaio Mikuláš di Kadaň": "The clockmaker Mikuláš of Kadaň",
  "Che cosa fa lo scheletro?": "What does the skeleton do?",
  "Suona la campanella e muove la testa": "It rings the bell and moves its head",
  "Quando sono arrivate le statue degli apostoli?": "When were the statues of the apostles added?",
  "Nel diciannovesimo secolo": "In the nineteenth century"
};
