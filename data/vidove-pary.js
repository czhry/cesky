'use strict';

/* Testi e contenuti del gioco. */
const TR = {
 "cs": {
  "← Menu": "← Menu",
  "Tempo": "Čas",
  "Mosse": "Tahy",
  "Torna al menu": "Zpět na nastavení",
  "Trova le coppie di verbi": "Najdi dvojice sloves",
  "Quasi ogni verbo ceco ha due forme. Abbina ogni imperfettivo al suo perfettivo, il più in fretta che puoi.": "Skoro každé české sloveso má dva tvary. Spoj co nejrychleji každé nedokonavé sloveso s jeho dokonavým protějškem.",
  "<b>Imperfettivo:</b> azione in corso o ripetuta. <i>Psal jsem dopis.</i> Stavo scrivendo una lettera.": "<b>Nedokonavé:</b> děj probíhá nebo se opakuje. <i>Psal jsem dopis.</i>",
  "<b>Perfettivo:</b> azione compiuta, con un risultato. <i>Napsal jsem dopis.</i> Ho scritto la lettera.": "<b>Dokonavé:</b> děj je ukončený a má výsledek. <i>Napsal jsem dopis.</i>",
  "Carte": "Karty",
  "Coperte": "Otočené",
  "Scoperte: errore = +3 secondi": "Odkryté: chyba = +3 sekundy",
  "Coppie sul tabellone": "Počet dvojic",
  "Tipo di coppia": "Typ dvojice",
  "Tutte": "Všechny",
  "Con prefisso": "S předponou",
  "Cambia il tema": "Změna kmene",
  "Irregolari": "Nepravidelné",
  "Gioca": "Hrát",
  "tempo": "čas",
  "mosse": "tahy",
  "errori": "chyby",
  "Le coppie di questa partita": "Dvojice z této hry",
  "Imperfettivo": "Nedokonavé",
  "Perfettivo": "Dokonavé",
  "Italiano": "Česky",
  "Gioca ancora": "Hrát znovu",
  "Cambia impostazioni": "Změnit nastavení",
  "Il perfettivo aggiunge un prefisso all'imperfettivo.": "Dokonavé sloveso přidává k nedokonavému předponu.",
  "Cambia il tema del verbo: di solito l'imperfettivo è la forma più lunga.": "Mění se kmen slovesa: nedokonavý tvar je obvykle delší.",
  "Coppia irregolare: va imparata a memoria.": "Nepravidelná dvojice: je třeba se ji naučit nazpaměť.",
  "Gira due carte: un imperfettivo e il suo perfettivo.": "Otoč dvě karty: nedokonavé sloveso a jeho dokonavý protějšek.",
  "Tocca due carte della stessa coppia.": "Klikni na dvě karty ze stejné dvojice.",
  "Carta {n}, coperta": "Karta {n}, otočená",
  "Carta coperta": "Otočená karta",
  "imperfettivo": "nedokonavé",
  "perfettivo": "dokonavé",
  "Sono entrambi imperfettivi: una coppia ne ha uno per tipo.": "Obě jsou nedokonavá: dvojice má od každého vidu jedno.",
  "Sono entrambi perfettivi: una coppia ne ha uno per tipo.": "Obě jsou dokonavá: dvojice má od každého vidu jedno.",
  "+{n} secondi": "+{n} sekundy",
  "Non sono la stessa coppia.": "Tohle není stejná dvojice.",
  "Nuovo record!": "Nový rekord!",
  "Tutte le coppie trovate": "Všechny dvojice nalezeny",
  "Tempo migliore con queste impostazioni: {t}": "Nejlepší čas s tímto nastavením: {t}"
 },
 "uk": {
  "← Menu": "← Меню",
  "Tempo": "Час",
  "Mosse": "Ходи",
  "Torna al menu": "Назад до налаштувань",
  "Trova le coppie di verbi": "Знайди пари дієслів",
  "Quasi ogni verbo ceco ha due forme. Abbina ogni imperfettivo al suo perfettivo, il più in fretta che puoi.": "Майже кожне чеське дієслово має дві форми. Якнайшвидше поєднай кожне дієслово недоконаного виду з його парою доконаного.",
  "<b>Imperfettivo:</b> azione in corso o ripetuta. <i>Psal jsem dopis.</i> Stavo scrivendo una lettera.": "<b>Недоконаний вид:</b> дія триває або повторюється. <i>Psal jsem dopis.</i> Я писав листа.",
  "<b>Perfettivo:</b> azione compiuta, con un risultato. <i>Napsal jsem dopis.</i> Ho scritto la lettera.": "<b>Доконаний вид:</b> дія завершена, є результат. <i>Napsal jsem dopis.</i> Я написав листа.",
  "Carte": "Картки",
  "Coperte": "Закриті",
  "Scoperte: errore = +3 secondi": "Відкриті: помилка = +3 секунди",
  "Coppie sul tabellone": "Пар на полі",
  "Tipo di coppia": "Тип пари",
  "Tutte": "Усі",
  "Con prefisso": "З префіксом",
  "Cambia il tema": "Зміна основи",
  "Irregolari": "Неправильні",
  "Gioca": "Грати",
  "tempo": "час",
  "mosse": "ходи",
  "errori": "помилки",
  "Le coppie di questa partita": "Пари цієї гри",
  "Imperfettivo": "Недоконаний вид",
  "Perfettivo": "Доконаний вид",
  "Italiano": "Українською",
  "Gioca ancora": "Грати ще",
  "Cambia impostazioni": "Змінити налаштування",
  "Il perfettivo aggiunge un prefisso all'imperfettivo.": "Дієслово доконаного виду додає префікс до недоконаного.",
  "Cambia il tema del verbo: di solito l'imperfettivo è la forma più lunga.": "Змінюється основа дієслова: форма недоконаного виду зазвичай довша.",
  "Coppia irregolare: va imparata a memoria.": "Неправильна пара: її треба вивчити напам’ять.",
  "Gira due carte: un imperfettivo e il suo perfettivo.": "Переверни дві картки: дієслово недоконаного виду і його пару доконаного.",
  "Tocca due carte della stessa coppia.": "Натисни на дві картки з однієї пари.",
  "Carta {n}, coperta": "Картка {n}, закрита",
  "Carta coperta": "Закрита картка",
  "imperfettivo": "недоконаний",
  "perfettivo": "доконаний",
  "Sono entrambi imperfettivi: una coppia ne ha uno per tipo.": "Обидва недоконаного виду: у парі є по одному кожного виду.",
  "Sono entrambi perfettivi: una coppia ne ha uno per tipo.": "Обидва доконаного виду: у парі є по одному кожного виду.",
  "+{n} secondi": "+{n} секунди",
  "Non sono la stessa coppia.": "Це не одна пара.",
  "Nuovo record!": "Новий рекорд!",
  "Tutte le coppie trovate": "Усі пари знайдено",
  "Tempo migliore con queste impostazioni: {t}": "Найкращий час із цими налаштуваннями: {t}"
 }
};

/* imperfettivo|perfettivo|italiano|ucraino */
const GROUPS = {
  prefix: {
    note: 'Il perfettivo aggiunge un prefisso all\'imperfettivo.',
    list: `dělat|udělat|fare|робити
psát|napsat|scrivere|писати
číst|přečíst|leggere|читати
platit|zaplatit|pagare|платити
vařit|uvařit|cucinare|варити
pít|vypít|bere|пити
učit se|naučit se|imparare|вчитися
volat|zavolat|chiamare|дзвонити
ptát se|zeptat se|chiedere|питати
končit|skončit|finire|закінчувати
vidět|uvidět|vedere|бачити
slyšet|uslyšet|sentire|чути
čekat|počkat|aspettare|чекати
mýt|umýt|lavare|мити
kreslit|nakreslit|disegnare|малювати
malovat|namalovat|dipingere|фарбувати, малювати
fotit|vyfotit|fotografare|фотографувати
měnit|změnit|cambiare|змінювати
pamatovat si|zapamatovat si|ricordare|пам’ятати
balit|zabalit|impacchettare, fare le valigie|пакувати
budit|vzbudit|svegliare|будити
hrát|zahrát|giocare, suonare|грати
zpívat|zazpívat|cantare|співати
tancovat|zatancovat|ballare|танцювати
smát se|zasmát se|ridere|сміятися
děkovat|poděkovat|ringraziare|дякувати
prosit|poprosit|pregare, chiedere per favore|просити
zvát|pozvat|invitare|запрошувати
počítat|spočítat|contare|рахувати
holit se|oholit se|radersi|голитися
česat se|učesat se|pettinarsi|зачісуватися
tisknout|vytisknout|stampare|друкувати
opakovat|zopakovat|ripetere|повторювати
organizovat|zorganizovat|organizzare|організовувати
telefonovat|zatelefonovat|telefonare|телефонувати
sušit|usušit|asciugare|сушити
žehlit|vyžehlit|stirare|прасувати
šít|ušít|cucire|шити
péct|upéct|cuocere al forno|пекти
kontrolovat|zkontrolovat|controllare|перевіряти
rezervovat|zarezervovat|prenotare|бронювати
stěhovat se|přestěhovat se|traslocare|переїжджати`
  },
  suffix: {
    note: 'Cambia il tema del verbo: di solito l\'imperfettivo è la forma più lunga.',
    list: `kupovat|koupit|comprare|купувати
prodávat|prodat|vendere|продавати
dávat|dát|dare|давати
začínat|začít|iniziare|починати
vstávat|vstát|alzarsi|вставати
lehat si|lehnout si|sdraiarsi|лягати
sedat si|sednout si|sedersi|сідати
vracet se|vrátit se|tornare|повертатися
posílat|poslat|inviare|надсилати
ukazovat|ukázat|mostrare|показувати
zapomínat|zapomenout|dimenticare|забувати
opravovat|opravit|correggere, riparare|виправляти, ремонтувати
připravovat|připravit|preparare|готувати
rozhodovat se|rozhodnout se|decidere|вирішувати
zkoušet|zkusit|provare|пробувати
vysvětlovat|vysvětlit|spiegare|пояснювати
překládat|přeložit|tradurre|перекладати
ztrácet|ztratit|perdere|втрачати
půjčovat|půjčit|prestare|позичати
nechávat|nechat|lasciare|залишати
potkávat|potkat|incontrare|зустрічати
zvedat|zvednout|sollevare|піднімати
vystupovat|vystoupit|scendere (dal mezzo)|виходити (з транспорту)
nastupovat|nastoupit|salire (sul mezzo)|сідати (в транспорт)
přestupovat|přestoupit|cambiare mezzo|пересідати
objednávat|objednat|ordinare|замовляти
oblékat se|obléct se|vestirsi|одягатися
vybírat|vybrat|scegliere|вибирати
pouštět|pustit|lasciar andare|відпускати
chytat|chytit|afferrare, prendere al volo|ловити
skákat|skočit|saltare|стрибати
zapínat|zapnout|accendere|вмикати
vypínat|vypnout|spegnere|вимикати
usínat|usnout|addormentarsi|засинати
probouzet se|probudit se|svegliarsi|прокидатися
zakazovat|zakázat|vietare|забороняти
dovolovat|dovolit|permettere|дозволяти
slibovat|slíbit|promettere|обіцяти
navštěvovat|navštívit|visitare|відвідувати
vyhrávat|vyhrát|vincere|вигравати
prohrávat|prohrát|perdere (una partita)|програвати
dostávat|dostat|ricevere|отримувати
vydělávat|vydělat|guadagnare|заробляти
utrácet|utratit|spendere|витрачати
vyhazovat|vyhodit|buttare via|викидати`
  },
  irregular: {
    note: 'Coppia irregolare: va imparata a memoria.',
    list: `brát|vzít|prendere|брати
klást|položit|mettere|класти
říkat|říct|dire|казати
padat|spadnout|cadere|падати
jíst|sníst|mangiare|їсти
chápat|pochopit|capire|розуміти
stavět|postavit|costruire|будувати
pomáhat|pomoct|aiutare|допомагати
přinášet|přinést|portare|приносити
odpovídat|odpovědět|rispondere|відповідати
otevírat|otevřít|aprire|відчиняти
zavírat|zavřít|chiudere|зачиняти
přicházet|přijít|arrivare|приходити
odcházet|odejít|andarsene|іти геть, виходити
vcházet|vejít|entrare|входити
nacházet|najít|trovare|знаходити
přijímat|přijmout|accettare|приймати
umírat|umřít|morire|помирати
stávat se|stát se|diventare|ставати`
  }
};

/* English */
TR.en = {
  "← Menu": "← Menu",
  "Tempo": "Time",
  "Mosse": "Moves",
  "Torna al menu": "Back to the menu",
  "Trova le coppie di verbi": "Find the verb pairs",
  "Quasi ogni verbo ceco ha due forme. Abbina ogni imperfettivo al suo perfettivo, il più in fretta che puoi.": "Almost every Czech verb has two forms. Match each imperfective with its perfective, as fast as you can.",
  "<b>Imperfettivo:</b> azione in corso o ripetuta. <i>Psal jsem dopis.</i> Stavo scrivendo una lettera.": "<b>Imperfective:</b> an action in progress or repeated. <i>Psal jsem dopis.</i> I was writing a letter.",
  "<b>Perfettivo:</b> azione compiuta, con un risultato. <i>Napsal jsem dopis.</i> Ho scritto la lettera.": "<b>Perfective:</b> a completed action, with a result. <i>Napsal jsem dopis.</i> I wrote the letter.",
  "Carte": "Cards",
  "Coperte": "Face down",
  "Scoperte: errore = +3 secondi": "Face up: mistake = +3 seconds",
  "Coppie sul tabellone": "Pairs on the board",
  "Tipo di coppia": "Type of pair",
  "Tutte": "All",
  "Con prefisso": "With a prefix",
  "Cambia il tema": "Stem change",
  "Irregolari": "Irregular",
  "Gioca": "Play",
  "tempo": "time",
  "mosse": "moves",
  "errori": "mistakes",
  "Le coppie di questa partita": "The pairs in this game",
  "Imperfettivo": "Imperfective",
  "Perfettivo": "Perfective",
  "Italiano": "English",
  "Gioca ancora": "Play again",
  "Cambia impostazioni": "Change settings",
  "Il perfettivo aggiunge un prefisso all'imperfettivo.": "The perfective adds a prefix to the imperfective.",
  "Cambia il tema del verbo: di solito l'imperfettivo è la forma più lunga.": "The verb stem changes: usually the imperfective is the longer form.",
  "Coppia irregolare: va imparata a memoria.": "Irregular pair: it has to be learned by heart.",
  "Gira due carte: un imperfettivo e il suo perfettivo.": "Turn over two cards: an imperfective and its perfective.",
  "Tocca due carte della stessa coppia.": "Tap two cards of the same pair.",
  "Carta {n}, coperta": "Card {n}, face down",
  "Carta coperta": "Card face down",
  "imperfettivo": "imperfective",
  "perfettivo": "perfective",
  "Sono entrambi imperfettivi: una coppia ne ha uno per tipo.": "They are both imperfective: a pair has one of each type.",
  "Sono entrambi perfettivi: una coppia ne ha uno per tipo.": "They are both perfective: a pair has one of each type.",
  "+{n} secondi": "+{n} seconds",
  "Non sono la stessa coppia.": "They are not the same pair.",
  "Nuovo record!": "New record!",
  "Tutte le coppie trovate": "All pairs found",
  "Tempo migliore con queste impostazioni: {t}": "Best time with these settings: {t}",
  "fare": "to do",
  "leggere": "to read",
  "bere": "to drink",
  "imparare": "to learn",
  "chiamare": "to call",
  "chiedere": "to ask",
  "vedere": "to see",
  "sentire": "to hear",
  "aspettare": "to wait",
  "lavare": "to wash",
  "ricordare": "to remember",
  "impacchettare, fare le valigie": "to pack",
  "svegliare": "to wake (someone)",
  "giocare, suonare": "to play",
  "ballare": "to dance",
  "ridere": "to laugh",
  "pregare, chiedere per favore": "to ask, to beg",
  "contare": "to count",
  "radersi": "to shave",
  "pettinarsi": "to comb your hair",
  "stampare": "to print",
  "ripetere": "to repeat",
  "organizzare": "to organise",
  "telefonare": "to phone",
  "asciugare": "to dry",
  "stirare": "to iron",
  "cucire": "to sew",
  "cuocere al forno": "to bake",
  "prenotare": "to book",
  "traslocare": "to move house",
  "comprare": "to buy",
  "vendere": "to sell",
  "sdraiarsi": "to lie down",
  "sedersi": "to sit down",
  "tornare": "to return",
  "inviare": "to send",
  "correggere, riparare": "to correct, to repair",
  "decidere": "to decide",
  "provare": "to try",
  "tradurre": "to translate",
  "sollevare": "to lift",
  "scendere (dal mezzo)": "to get off",
  "salire (sul mezzo)": "to get on",
  "cambiare mezzo": "to change (trains, buses)",
  "vestirsi": "to get dressed",
  "scegliere": "to choose",
  "lasciar andare": "to let go",
  "afferrare, prendere al volo": "to catch",
  "addormentarsi": "to fall asleep",
  "svegliarsi": "to wake up",
  "vietare": "to forbid",
  "spendere": "to spend",
  "buttare via": "to throw away",
  "mettere": "to put",
  "cadere": "to fall",
  "mangiare": "to eat",
  "capire": "to understand",
  "costruire": "to build",
  "aiutare": "to help",
  "rispondere": "to answer",
  "arrivare": "to arrive",
  "entrare": "to enter",
  "diventare": "to become",
  "scrivere": "to write",
  "pagare": "to pay (perfective)",
  "cucinare": "to cook (perfective)",
  "finire": "to finish",
  "disegnare": "to draw",
  "dipingere": "to paint",
  "fotografare": "to take a photo",
  "cambiare": "to change",
  "cantare": "to sing (perfective)",
  "ringraziare": "to thank",
  "invitare": "to invite",
  "controllare": "to check",
  "dare": "to give",
  "iniziare": "to begin (perfective)",
  "alzarsi": "to get up (perfective)",
  "mostrare": "to show",
  "dimenticare": "to forget",
  "preparare": "to prepare",
  "spiegare": "to explain",
  "perdere": "to lose",
  "prestare": "to lend",
  "lasciare": "to let, to leave",
  "incontrare": "to meet",
  "ordinare": "to order",
  "saltare": "to jump (perfective)",
  "accendere": "to switch on",
  "spegnere": "to switch off",
  "permettere": "to allow",
  "promettere": "to promise (perfective)",
  "visitare": "to visit",
  "vincere": "to win",
  "perdere (una partita)": "to lose (a game)",
  "ricevere": "to get, to receive",
  "guadagnare": "to earn",
  "prendere": "to take",
  "dire": "to say",
  "portare": "to bring",
  "aprire": "to open",
  "chiudere": "to close",
  "andarsene": "to leave (on foot)",
  "trovare": "to find",
  "accettare": "to accept",
  "morire": "to die"
};
