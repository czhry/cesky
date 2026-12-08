'use strict';

/* Testi e contenuti del gioco. */
const TR = {
 "cs": {
  "← Menu": "← Menu",
  "Punti": "Body",
  "Scrivi la parola in tutti i casi": "Vyskloňuj slovo ve všech pádech",
  "Il nominativo singolare è già scritto. Tocca una casella e scegli la forma giusta fra sei: singolare a sinistra, plurale a destra. Alla fine controlli tutta la tabella.": "1. pád jednotného čísla je už napsaný. Klepni na políčko a vyber správný tvar ze šesti: jednotné číslo vlevo, množné vpravo. Na konci zkontroluješ celou tabulku.",
  "Livello": "Úroveň",
  "Facile: modelli regolari": "Lehká: pravidelné vzory",
  "Medio: altri modelli": "Střední: další vzory",
  "Difficile: parole irregolari": "Těžká: nepravidelná slova",
  "Gioca": "Hrát",
  "Singolare": "Jednotné č.",
  "Plurale": "Množné č.",
  "Caso": "Pád",
  "Controlla": "Zkontrolovat",
  "Nuova parola": "Další slovo",
  "Cambia livello": "Změnit úroveň",
  "Mancano {n} caselle.": "Chybí ještě {n} políček.",
  "Tutta la tabella è giusta!": "Celá tabulka je správně!",
  "{a} giuste su {b}.": "Správně {a} z {b}.",
  "Le caselle rosse mostrano accanto la forma giusta.": "U červených políček je vedle správný tvar.",
  "Vale anche: {a}": "Platí i: {a}",
  "Finora: {w} parole, {p}% di caselle giuste, {f} tabelle perfette.": "Zatím: {w} slov, {p} % správných políček, {f} bezchybných tabulek.",
  "Scegli la forma per: {c}": "Vyber tvar pro: {c}",
  "singolare": "jednotné číslo",
  "plurale": "množné číslo"
 },
 "uk": {
  "← Menu": "← Меню",
  "Punti": "Бали",
  "Scrivi la parola in tutti i casi": "Відміняй слово в усіх відмінках",
  "Il nominativo singolare è già scritto. Tocca una casella e scegli la forma giusta fra sei: singolare a sinistra, plurale a destra. Alla fine controlli tutta la tabella.": "Називний відмінок однини вже написаний. Торкнися клітинки й вибери правильну форму з шести: однина ліворуч, множина праворуч. Наприкінці перевір усю таблицю.",
  "Livello": "Рівень",
  "Facile: modelli regolari": "Легкий: правильні зразки",
  "Medio: altri modelli": "Середній: інші зразки",
  "Difficile: parole irregolari": "Складний: неправильні слова",
  "Gioca": "Грати",
  "Singolare": "Однина",
  "Plurale": "Множина",
  "Caso": "Відмінок",
  "Controlla": "Перевірити",
  "Nuova parola": "Нове слово",
  "Cambia livello": "Змінити рівень",
  "Mancano {n} caselle.": "Бракує ще {n} клітинок.",
  "Tutta la tabella è giusta!": "Уся таблиця правильна!",
  "{a} giuste su {b}.": "Правильно {a} з {b}.",
  "Le caselle rosse mostrano accanto la forma giusta.": "Біля червоних клітинок показано правильну форму.",
  "Vale anche: {a}": "Також правильно: {a}",
  "Finora: {w} parole, {p}% di caselle giuste, {f} tabelle perfette.": "Досі: {w} слів, {p}% правильних клітинок, {f} бездоганних таблиць.",
  "Scegli la forma per: {c}": "Вибери форму для: {c}",
  "singolare": "однина",
  "plurale": "множина"
 }
};

/* Domande dei casi, in ceco come nelle grammatiche ceche. */
const CASE_Q = ['kdo? co?', 'koho? čeho?', 'komu? čemu?', 'koho? co?', 'oslovení', 'o kom? o čem?', 's kým? s čím?'];

/* parola|italiano|ucraino|livello|singolare 1-7|plurale 1-7
   Ordine dei casi: 1 nominativo, 2 genitivo, 3 dativo, 4 accusativo, 5 vocativo, 6 locativo, 7 strumentale.
   "a/b" = due forme entrambe giuste: la prima è quella mostrata come soluzione. */
const NOUNS = `kluk|ragazzo|хлопець|1|kluk;kluka;klukovi/kluku;kluka;kluku;klukovi/kluku;klukem|kluci;kluků;klukům;kluky;kluci;klucích;kluky
pán|signore|пан|1|pán;pána;pánovi/pánu;pána;pane;pánovi/pánu;pánem|páni/pánové;pánů;pánům;pány;páni/pánové;pánech;pány
student|studente|студент|1|student;studenta;studentovi/studentu;studenta;studente;studentovi/studentu;studentem|studenti/studentové;studentů;studentům;studenty;studenti/studentové;studentech;studenty
hrad|castello|замок|1|hrad;hradu;hradu;hrad;hrade;hradě/hradu;hradem|hrady;hradů;hradům;hrady;hrady;hradech;hrady
dům|casa|будинок|1|dům;domu;domu;dům;dome;domě/domu;domem|domy;domů;domům;domy;domy;domech;domy
muž|uomo|чоловік|1|muž;muže;muži/mužovi;muže;muži;muži/mužovi;mužem|muži/mužové;mužů;mužům;muže;muži/mužové;mužích;muži
stroj|macchina (congegno)|машина (механізм)|1|stroj;stroje;stroji;stroj;stroji;stroji;strojem|stroje;strojů;strojům;stroje;stroje;strojích;stroji
žena|donna|жінка|1|žena;ženy;ženě;ženu;ženo;ženě;ženou|ženy;žen;ženám;ženy;ženy;ženách;ženami
škola|scuola|школа|1|škola;školy;škole;školu;školo;škole;školou|školy;škol;školám;školy;školy;školách;školami
kniha|libro|книга|1|kniha;knihy;knize;knihu;kniho;knize;knihou|knihy;knih;knihám;knihy;knihy;knihách;knihami
růže|rosa|троянда|1|růže;růže;růži;růži;růže;růži;růží|růže;růží;růžím;růže;růže;růžích;růžemi
kost|osso|кістка|1|kost;kosti;kosti;kost;kosti;kosti;kostí|kosti;kostí;kostem;kosti;kosti;kostech;kostmi
město|città|місто|1|město;města;městu;město;město;městě;městem|města;měst;městům;města;města;městech;městy
moře|mare|море|1|moře;moře;moři;moře;moře;moři;mořem|moře;moří;mořím;moře;moře;mořích;moři
auto|auto|автомобіль|1|auto;auta;autu;auto;auto;autě/autu;autem|auta;aut;autům;auta;auta;autech;auty
pes|cane|пес|2|pes;psa;psovi/psu;psa;pse;psovi/psu;psem|psi/psové;psů;psům;psy;psi/psové;psech;psy
učitel|insegnante|вчитель|2|učitel;učitele;učiteli/učitelovi;učitele;učiteli;učiteli/učitelovi;učitelem|učitelé;učitelů;učitelům;učitele;učitelé;učitelích;učiteli
předseda|presidente (di un'assemblea)|голова (зборів)|2|předseda;předsedy;předsedovi;předsedu;předsedo;předsedovi;předsedou|předsedové;předsedů;předsedům;předsedy;předsedové;předsedech;předsedy
soudce|giudice|суддя|2|soudce;soudce;soudci/soudcovi;soudce;soudce;soudci/soudcovi;soudcem|soudci/soudcové;soudců;soudcům;soudce;soudci/soudcové;soudcích;soudci
hotel|albergo|готель|2|hotel;hotelu;hotelu;hotel;hotele;hotelu;hotelem|hotely;hotelů;hotelům;hotely;hotely;hotelech;hotely
sestra|sorella|сестра|2|sestra;sestry;sestře;sestru;sestro;sestře;sestrou|sestry;sester;sestrám;sestry;sestry;sestrách;sestrami
matka|madre|мати|2|matka;matky;matce;matku;matko;matce;matkou|matky;matek;matkám;matky;matky;matkách;matkami
ulice|via|вулиця|2|ulice;ulice;ulici;ulici;ulice;ulici;ulicí|ulice;ulic;ulicím;ulice;ulice;ulicích;ulicemi
píseň|canzone|пісня|2|píseň;písně;písni;píseň;písni;písni;písní|písně;písní;písním;písně;písně;písních;písněmi
tramvaj|tram|трамвай|2|tramvaj;tramvaje;tramvaji;tramvaj;tramvaji;tramvaji;tramvají|tramvaje;tramvají;tramvajím;tramvaje;tramvaje;tramvajích;tramvajemi
okno|finestra|вікно|2|okno;okna;oknu;okno;okno;okně;oknem|okna;oken;oknům;okna;okna;oknech;okny
jablko|mela|яблуко|2|jablko;jablka;jablku;jablko;jablko;jablku;jablkem|jablka;jablek;jablkům;jablka;jablka;jablkách/jablcích;jablky
kuře|pollo, pulcino|курча|2|kuře;kuřete;kuřeti;kuře;kuře;kuřeti;kuřetem|kuřata;kuřat;kuřatům;kuřata;kuřata;kuřatech;kuřaty
nádraží|stazione|вокзал|2|nádraží;nádraží;nádraží;nádraží;nádraží;nádraží;nádražím|nádraží;nádraží;nádražím;nádraží;nádraží;nádražích;nádražími
člověk|persona (plurale: gente)|людина (множина: люди)|3|člověk;člověka;člověku/člověkovi;člověka;člověče;člověku/člověkovi;člověkem|lidé;lidí;lidem;lidi;lidé;lidech;lidmi
dítě|bambino|дитина|3|dítě;dítěte;dítěti;dítě;dítě;dítěti;dítětem|děti;dětí;dětem;děti;děti;dětech;dětmi
přítel|amico|друг|3|přítel;přítele;příteli;přítele;příteli;příteli;přítelem|přátelé;přátel;přátelům;přátele;přátelé;přátelích;přáteli
bratr|fratello|брат|3|bratr;bratra;bratrovi/bratru;bratra;bratře;bratrovi/bratru;bratrem|bratři/bratří;bratrů;bratrům;bratry;bratři/bratří;bratrech;bratry
Čech|ceco (persona)|чех|3|Čech;Čecha;Čechovi/Čechu;Čecha;Čechu;Čechovi/Čechu;Čechem|Češi;Čechů;Čechům;Čechy;Češi;Češích;Čechy
kůň|cavallo|кінь|3|kůň;koně;koni/koňovi;koně;koni;koni/koňovi;koněm|koně;koní;koním;koně;koně;koních;koňmi
oko|occhio|око|3|oko;oka;oku;oko;oko;oku;okem|oči;očí;očím;oči;oči;očích;očima
ucho|orecchio|вухо|3|ucho;ucha;uchu;ucho;ucho;uchu;uchem|uši;uší;uším;uši;uši;uších;ušima
ruka|mano|рука|3|ruka;ruky;ruce;ruku;ruko;ruce;rukou|ruce;rukou;rukám;ruce;ruce;rukou/rukách;rukama
vejce|uovo|яйце|3|vejce;vejce;vejci;vejce;vejce;vejci;vejcem|vejce;vajec;vejcím;vejce;vejce;vejcích;vejci
myš|topo|миша|3|myš;myši;myši;myš;myši;myši;myší|myši;myší;myším;myši;myši;myších;myšmi
zeď|muro|стіна|3|zeď;zdi;zdi;zeď;zdi;zdi;zdí|zdi;zdí;zdem;zdi;zdi;zdech;zdmi
věc|cosa|річ|3|věc;věci;věci;věc;věci;věci;věcí|věci;věcí;věcem;věci;věci;věcech;věcmi
most|ponte|міст|1|most;mostu;mostu;most;moste;mostě/mostu;mostem|mosty;mostů;mostům;mosty;mosty;mostech;mosty
vlak|treno|поїзд|1|vlak;vlaku;vlaku;vlak;vlaku;vlaku;vlakem|vlaky;vlaků;vlakům;vlaky;vlaky;vlacích;vlaky
pokoj|stanza|кімната|1|pokoj;pokoje;pokoji;pokoj;pokoji;pokoji;pokojem|pokoje;pokojů;pokojům;pokoje;pokoje;pokojích;pokoji
kamarád|amico|друг|1|kamarád;kamaráda;kamarádovi/kamarádu;kamaráda;kamaráde;kamarádovi/kamarádu;kamarádem|kamarádi;kamarádů;kamarádům;kamarády;kamarádi;kamarádech;kamarády
káva|caffè|кава|1|káva;kávy;kávě;kávu;kávo;kávě;kávou|kávy;káv;kávám;kávy;kávy;kávách;kávami
židle|sedia|стілець|1|židle;židle;židli;židli;židle;židli;židlí|židle;židlí;židlím;židle;židle;židlích;židlemi
slovo|parola|слово|1|slovo;slova;slovu;slovo;slovo;slově/slovu;slovem|slova;slov;slovům;slova;slova;slovech;slovy
hřiště|campo da gioco|ігровий майданчик|1|hřiště;hřiště;hřišti;hřiště;hřiště;hřišti;hřištěm|hřiště;hřišť;hřištím;hřiště;hřiště;hřištích;hřišti
kolega|collega|колега|2|kolega;kolegy;kolegovi;kolegu;kolego;kolegovi;kolegou|kolegové;kolegů;kolegům;kolegy;kolegové;kolezích;kolegy
les|bosco|ліс|2|les;lesa/lesu;lesu;les;lese;lese;lesem|lesy;lesů;lesům;lesy;lesy;lesích;lesy
kancelář|ufficio|офіс|2|kancelář;kanceláře;kanceláři;kancelář;kanceláři;kanceláři;kanceláří|kanceláře;kanceláří;kancelářím;kanceláře;kanceláře;kancelářích;kancelářemi
noc|notte|ніч|2|noc;noci;noci;noc;noci;noci;nocí|noci;nocí;nocím;noci;noci;nocích;nocemi
muzeum|museo|музей|2|muzeum;muzea;muzeu;muzeum;muzeum;muzeu;muzeem|muzea;muzeí;muzeím;muzea;muzea;muzeích;muzei
soused|vicino di casa|сусід|2|soused;souseda;sousedovi/sousedu;souseda;sousede;sousedovi/sousedu;sousedem|sousedé;sousedů;sousedům;sousedy;sousedé;sousedech;sousedy
den|giorno|день|3|den;dne;dni/dnu;den;dni;dni/dnu;dnem|dny/dni;dnů/dní;dnům/dním;dny/dni;dny/dni;dnech/dních;dny
týden|settimana|тиждень|3|týden;týdne;týdnu;týden;týdne;týdnu;týdnem|týdny;týdnů;týdnům;týdny;týdny;týdnech;týdny
paní|signora|пані|3|paní;paní;paní;paní;paní;paní;paní|paní;paní;paním;paní;paní;paních;paními
dcera|figlia|дочка|3|dcera;dcery;dceři;dceru;dcero;dceři;dcerou|dcery;dcer;dcerám;dcery;dcery;dcerách;dcerami
host|ospite|гість|3|host;hosta;hostovi/hostu;hosta;hoste;hostovi/hostu;hostem|hosté;hostů;hostům;hosty;hosté;hostech;hosty
noha|gamba, piede|нога|3|noha;nohy;noze;nohu;noho;noze;nohou|nohy;nohou;nohám;nohy;nohy;nohách;nohama`
  .split('\n').map(line => {
    const [word, it, uk, lvl, sg, pl] = line.split('|');
    /* cells[n][c]: n 0 singolare, 1 plurale; c 0-6; ogni casella è l'elenco delle forme giuste. */
    const cells = [sg, pl].map(s => s.split(';').map(f => f.split('/')));
    return { word, it, uk, lvl: Number(lvl), cells };
  });

/* Trabocchetti: forme sbagliate che vengono spontanee per analogia e compaiono sempre fra le opzioni.
   Chiave "s3" = singolare 3° caso, "p7" = plurale 7° caso. */
const TRAPS = {
  dcera: { s3: ['dceře'], s6: ['dceře'] }   /* come ženě, ma si dice dceři */
};

/* English */
TR.en = {
  "← Menu": "← Menu",
  "Punti": "Points",
  "Scrivi la parola in tutti i casi": "Write the word in all cases",
  "Il nominativo singolare è già scritto. Tocca una casella e scegli la forma giusta fra sei: singolare a sinistra, plurale a destra. Alla fine controlli tutta la tabella.": "The nominative singular is already written. Tap a box and choose the right form out of six: singular on the left, plural on the right. At the end you check the whole table.",
  "Livello": "Level",
  "Facile: modelli regolari": "Easy: regular patterns",
  "Medio: altri modelli": "Medium: other patterns",
  "Difficile: parole irregolari": "Hard: irregular words",
  "Gioca": "Play",
  "Singolare": "Singular",
  "Plurale": "Plural",
  "Caso": "Case",
  "Controlla": "Check",
  "Nuova parola": "New word",
  "Cambia livello": "Change level",
  "Mancano {n} caselle.": "{n} boxes missing.",
  "Tutta la tabella è giusta!": "The whole table is correct!",
  "{a} giuste su {b}.": "{a} correct out of {b}.",
  "Le caselle rosse mostrano accanto la forma giusta.": "The red boxes show the right form next to them.",
  "Vale anche: {a}": "Also correct: {a}",
  "Finora: {w} parole, {p}% di caselle giuste, {f} tabelle perfette.": "So far: {w} words, {p}% of boxes correct, {f} perfect tables.",
  "Scegli la forma per: {c}": "Choose the form for: {c}",
  "singolare": "singular",
  "plurale": "plural",
  "ragazzo": "boy",
  "signore": "gentleman",
  "studente": "student",
  "castello": "castle",
  "casa": "house",
  "uomo": "man",
  "macchina (congegno)": "machine",
  "donna": "woman",
  "scuola": "school",
  "libro": "book",
  "rosa": "rose",
  "osso": "bone",
  "città": "town",
  "mare": "sea",
  "auto": "car",
  "cane": "dog",
  "insegnante": "teacher",
  "presidente (di un'assemblea)": "chairman",
  "giudice": "judge",
  "albergo": "hotel",
  "sorella": "sister",
  "madre": "mother",
  "via": "street",
  "canzone": "song",
  "tram": "tram",
  "finestra": "window",
  "mela": "apple",
  "pollo, pulcino": "chicken, chick",
  "stazione": "station",
  "persona (plurale: gente)": "person (plural: people)",
  "bambino": "child",
  "amico": "friend",
  "fratello": "brother",
  "ceco (persona)": "Czech (person)",
  "cavallo": "horse",
  "occhio": "eye",
  "orecchio": "ear",
  "mano": "hand",
  "uovo": "egg",
  "topo": "mouse",
  "muro": "wall",
  "cosa": "thing",
  "ponte": "bridge",
  "treno": "train",
  "stanza": "room",
  "caffè": "coffee",
  "sedia": "chair",
  "parola": "word",
  "campo da gioco": "playground",
  "collega": "colleague",
  "bosco": "forest",
  "ufficio": "office",
  "notte": "night",
  "museo": "museum",
  "vicino di casa": "neighbour",
  "giorno": "day",
  "settimana": "week",
  "signora": "lady",
  "figlia": "daughter",
  "ospite": "guest",
  "gamba, piede": "leg, foot"
};
