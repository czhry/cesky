'use strict';

/* Testi e contenuti del gioco. */
const TR = {
 "cs": {
  "„{w}“ qui non ha senso": "„{w}“ sem nedává smysl",
  "Gioca con le categorie": "Hrát s kategoriemi",
  "Gioca con le frasi": "Hrát s větami",
  "Con le frasi le parole arrivano a gruppi. Taglia quella che continua bene la frase: deve andare d’accordo con le parole che hai già scelto. Se ce ne sono due giuste, scegli tu. Una frase senza errori ti ridà un cuore.": "S větami přilétají slova po skupinách. Rozsekni to, které správně pokračuje ve větě: musí se shodovat se slovy, která už jsi vybral. Když jsou správná dvě, vyber si. Věta bez chyby ti vrátí srdce.",
  "Record con le categorie: {n}": "Rekord s kategoriemi: {n}",
  "Record con le frasi: {n}": "Rekord s větami: {n}",
  "← Menu": "← Menu",
  "Vite": "Životy",
  "Punti": "Body",
  "Livello": "Úroveň",
  "Pausa": "Pauza",
  "Taglia solo:": "Rozsekni jen:",
  "Taglia le parole giuste": "Rozsekni správná slova",
  "In alto vedi una categoria. Con un tratto del dito o del mouse taglia solo le parole che ne fanno parte. Hai cinque cuori: ne perdi uno se tagli una parola sbagliata o se una parola giusta cade giù senza che tu la tagli. Riprendi un cuore quando sali di livello, con 8 parole giuste di fila, con tre parole in un solo tratto e tagliando una bolla d’oro giusta. Quando i cuori finiscono hai una seconda possibilità: una domanda sul tuo ultimo errore.": "Nahoře vidíš kategorii. Tahem prstu nebo myši rozsekni jen slova, která do ní patří. Máš pět srdcí: jedno ztratíš, když rozsekneš špatné slovo, nebo když ti správné slovo spadne dolů. Srdce získáš zpět, když postoupíš o úroveň, když rozsekneš 8 správných slov za sebou, tři slova jedním tahem nebo správnou zlatou bublinu. Když ti dojdou srdce, máš ještě druhou šanci: otázku na tvou poslední chybu.",
  "Frasi: componi la frase parola per parola": "Věty: skládej větu slovo po slově",
  "Le parole arrivano a gruppi. Taglia quella che continua bene la frase: deve andare d’accordo con le parole che hai già scelto. Se ce ne sono due giuste, scegli tu.": "Slova přilétají po skupinách. Rozsekni to, které správně pokračuje ve větě: musí se shodovat se slovy, která už jsi vybral. Když jsou správná dvě, vyber si.",
  "„{w}“ non va con „{p}“": "„{w}“ nejde dohromady s „{p}“",
  "Qui andava: {w}": "Sem patřilo: {w}",
  "Frase completa! +{n}": "Věta je hotová! +{n}",
  "Ultimo cuore!": "Poslední srdce!",
  "{n} di fila ♥": "{n} za sebou ♥",
  "senza errori ♥": "bez chyby ♥",
  "Seconda possibilità": "Druhá šance",
  "Rispondi giusto e riparti con un cuore.": "Odpověz správně a hraješ dál s jedním srdcem.",
  "In quale categoria va?": "Do které kategorie patří?",
  "Come continua la frase?": "Jak věta pokračuje?",
  "Si riparte!": "Hraješ dál!",
  "Hai finito i cuori.": "Došla ti srdce.",
  "Prossimo livello": "Další úroveň",
  "Categorie": "Kategorie",
  "Mostra la traduzione nelle bolle": "Zobrazit překlad v bublinách",
  "Gioca": "Hrát",
  "Le bolle restano sospese.": "Bubliny počkají ve vzduchu.",
  "Riprendi": "Pokračovat",
  "Termina partita": "Ukončit hru",
  "punti": "body",
  "livello": "úroveň",
  "parole giuste": "správná slova",
  "Gioca ancora": "Hrát znovu",
  "Cambia impostazioni": "Změnit nastavení",
  "P mette in pausa.": "Klávesa P zapne pauzu.",
  "Tieni premuto il mouse e passa sopra una parola per tagliarla. P mette in pausa.": "Podrž tlačítko myši a přejeď přes slovo, tím ho rozsekneš. Klávesa P zapne pauzu.",
  "Passa il dito sopra una parola per tagliarla.": "Přejeď prstem přes slovo a rozsekneš ho.",
  "Taglia la parola che manca:": "Rozsekni slovo, které chybí:",
  "Categoria: {c}": "Kategorie: {c}",
  "Non è di questa categoria": "Není z této kategorie",
  "Ti è sfuggita": "Uniklo ti",
  "doppio +20": "dvojice +20",
  "tris ♥": "trojice ♥",
  "Livello {n}": "Úroveň {n}",
  "Livello {n}: {c}": "Úroveň {n}: {c}",
  "Nuovo record!": "Nový rekord!",
  "Partita finita": "Konec hry",
  "Record con queste categorie: {n}": "Rekord s těmito kategoriemi: {n}",
  "Tutte, cambiano a ogni livello": "Všechny, mění se s každou úrovní"
 },
 "uk": {
  "„{w}“ qui non ha senso": "«{w}» тут не має сенсу",
  "Gioca con le categorie": "Грати з категоріями",
  "Gioca con le frasi": "Грати з реченнями",
  "Con le frasi le parole arrivano a gruppi. Taglia quella che continua bene la frase: deve andare d’accordo con le parole che hai già scelto. Se ce ne sono due giuste, scegli tu. Una frase senza errori ti ridà un cuore.": "З реченнями слова прилітають групами. Розрізай те, яке правильно продовжує речення: воно має узгоджуватися зі словами, які ти вже вибрав. Якщо правильних два, вибирай сам. Речення без помилок повертає тобі серце.",
  "Record con le categorie: {n}": "Рекорд із категоріями: {n}",
  "Record con le frasi: {n}": "Рекорд із реченнями: {n}",
  "← Menu": "← Меню",
  "Vite": "Життя",
  "Punti": "Бали",
  "Livello": "Рівень",
  "Pausa": "Пауза",
  "Taglia solo:": "Розрізай лише:",
  "Taglia le parole giuste": "Розрізай правильні слова",
  "In alto vedi una categoria. Con un tratto del dito o del mouse taglia solo le parole che ne fanno parte. Hai cinque cuori: ne perdi uno se tagli una parola sbagliata o se una parola giusta cade giù senza che tu la tagli. Riprendi un cuore quando sali di livello, con 8 parole giuste di fila, con tre parole in un solo tratto e tagliando una bolla d’oro giusta. Quando i cuori finiscono hai una seconda possibilità: una domanda sul tuo ultimo errore.": "Угорі ти бачиш категорію. Рухом пальця або миші розрізай лише слова, які до неї належать. У тебе п’ять сердець: одне втрачаєш, коли розрізаєш неправильне слово або коли правильне слово падає вниз, а ти його не розрізав. Серце повертається, коли ти переходиш на новий рівень, коли розрізаєш 8 правильних слів поспіль, три слова одним рухом або правильну золоту бульбашку. Коли серця закінчуються, у тебе є другий шанс: питання про твою останню помилку.",
  "Frasi: componi la frase parola per parola": "Речення: складай речення слово за словом",
  "Le parole arrivano a gruppi. Taglia quella che continua bene la frase: deve andare d’accordo con le parole che hai già scelto. Se ce ne sono due giuste, scegli tu.": "Слова прилітають групами. Розрізай те, яке правильно продовжує речення: воно має узгоджуватися зі словами, які ти вже вибрав. Якщо правильних два, вибирай сам.",
  "„{w}“ non va con „{p}“": "«{w}» не поєднується з «{p}»",
  "Qui andava: {w}": "Тут мало бути: {w}",
  "Frase completa! +{n}": "Речення готове! +{n}",
  "Ultimo cuore!": "Останнє серце!",
  "{n} di fila ♥": "{n} поспіль ♥",
  "senza errori ♥": "без помилок ♥",
  "Seconda possibilità": "Другий шанс",
  "Rispondi giusto e riparti con un cuore.": "Відповідай правильно, і граєш далі з одним серцем.",
  "In quale categoria va?": "До якої категорії належить?",
  "Come continua la frase?": "Як продовжується речення?",
  "Si riparte!": "Граєш далі!",
  "Hai finito i cuori.": "Серця закінчилися.",
  "Prossimo livello": "Наступний рівень",
  "Categorie": "Категорії",
  "Mostra la traduzione nelle bolle": "Показувати переклад у бульбашках",
  "Gioca": "Грати",
  "Le bolle restano sospese.": "Бульбашки зависли в повітрі.",
  "Riprendi": "Продовжити",
  "Termina partita": "Завершити гру",
  "punti": "бали",
  "livello": "рівень",
  "parole giuste": "правильні слова",
  "Gioca ancora": "Грати ще",
  "Cambia impostazioni": "Змінити налаштування",
  "P mette in pausa.": "Клавіша P ставить на паузу.",
  "Tieni premuto il mouse e passa sopra una parola per tagliarla. P mette in pausa.": "Утримуй кнопку миші й проведи по слову, щоб його розрубати. Клавіша P ставить на паузу.",
  "Passa il dito sopra una parola per tagliarla.": "Проведи пальцем по слову, щоб його розрубати.",
  "Taglia la parola che manca:": "Розрубай слово, якого бракує:",
  "Categoria: {c}": "Категорія: {c}",
  "Non è di questa categoria": "Не з цієї категорії",
  "Ti è sfuggita": "Це слово втекло",
  "doppio +20": "подвійний +20",
  "tris ♥": "потрійний ♥",
  "Livello {n}": "Рівень {n}",
  "Livello {n}: {c}": "Рівень {n}: {c}",
  "Nuovo record!": "Новий рекорд!",
  "Partita finita": "Гру завершено",
  "Record con queste categorie: {n}": "Рекорд із цими категоріями: {n}",
  "Tutte, cambiano a ogni livello": "Усі, змінюються на кожному рівні"
 }
};

/* Una parola sta in una sola categoria, così nessun taglio è ambiguo. */
const CATEGORIES = [
  { cs: 'jídlo a pití', it: 'cibo e bevande', uk: 'їжа та напої', en: 'food and drink', words: `chléb|pane|хліб
máslo|burro|масло
sýr|formaggio|сир
šunka|prosciutto|шинка
polévka|minestra|суп
knedlík|canederlo|кнедлик
rýže|riso|рис
těstoviny|pasta|макарони
jablko|mela|яблуко
hruška|pera|груша
banán|banana|банан
jahoda|fragola|полуниця
mrkev|carota|морква
cibule|cipolla|цибуля
rajče|pomodoro|помідор
okurka|cetriolo|огірок
vejce|uovo|яйце
mléko|latte|молоко
káva|caffè|кава
čaj|tè|чай
pivo|birra|пиво
víno|vino|вино
koláč|dolce, crostata|пиріг
zmrzlina|gelato|морозиво` },
  { cs: 'zvířata', it: 'animali', uk: 'тварини', en: 'animals', words: `pes|cane|пес
kočka|gatto|кішка
kůň|cavallo|кінь
kráva|mucca|корова
prase|maiale|свиня
ovce|pecora|вівця
koza|capra|коза
slepice|gallina|курка
kachna|anatra|качка
ryba|pesce|риба
králík|coniglio|кролик
myš|topo|миша
liška|volpe|лисиця
medvěd|orso|ведмідь
vlk|lupo|вовк
zajíc|lepre|заєць
jelen|cervo|олень
ježek|riccio|їжак
opice|scimmia|мавпа
slon|elefante|слон
lev|leone|лев
tygr|tigre|тигр
žába|rana|жаба
had|serpente|змія
pták|uccello|птах
včela|ape|бджола
motýl|farfalla|метелик` },
  { cs: 'oblečení', it: 'vestiti', uk: 'одяг', en: 'clothes', words: `košile|camicia|сорочка
tričko|maglietta|футболка
svetr|maglione|светр
bunda|giacca|куртка
kabát|cappotto|пальто
kalhoty|pantaloni|штани
sukně|gonna|спідниця
šaty|vestito|сукня
ponožky|calzini|шкарпетки
boty|scarpe|взуття
čepice|berretto|шапка
klobouk|cappello|капелюх
šála|sciarpa|шарф
rukavice|guanto|рукавичка
pásek|cintura|пасок
kravata|cravatta|краватка
pyžamo|pigiama|піжама
plavky|costume da bagno|купальник` },
  { cs: 'lidské tělo', it: 'corpo umano', uk: 'тіло людини', en: 'human body', words: `hlava|testa|голова
vlasy|capelli|волосся
oko|occhio|око
ucho|orecchio|вухо
nos|naso|ніс
ústa|bocca|рот
zub|dente|зуб
krk|collo|шия
rameno|spalla|плече
ruka|mano, braccio|рука
prst|dito|палець
břicho|pancia|живіт
záda|schiena|спина
noha|gamba, piede|нога
koleno|ginocchio|коліно
srdce|cuore|серце
kůže|pelle|шкіра
palec|pollice|великий палець` },
  { cs: 'rodina', it: 'famiglia', uk: 'сім’я', en: 'family', words: `matka|madre|мати
otec|padre|батько
syn|figlio|син
dcera|figlia|донька
bratr|fratello|брат
sestra|sorella|сестра
babička|nonna|бабуся
dědeček|nonno|дідусь
strýc|zio|дядько
teta|zia|тітка
manžel|marito|чоловік (у шлюбі)
manželka|moglie|дружина
bratranec|cugino|двоюрідний брат
sestřenice|cugina|двоюрідна сестра
vnuk|nipote (maschio)|онук
vnučka|nipote (femmina)|онука
dítě|bambino|дитина
rodiče|genitori|батьки` },
  { cs: 'doma', it: 'in casa', uk: 'удома', en: 'at home', words: `stůl|tavolo|стіл
židle|sedia|стілець
postel|letto|ліжко
skříň|armadio|шафа
lampa|lampada|лампа
křeslo|poltrona|крісло
pohovka|divano|диван
koberec|tappeto|килим
okno|finestra|вікно
dveře|porta|двері
zrcadlo|specchio|дзеркало
lednička|frigorifero|холодильник
sporák|fornello|плита
pračka|lavatrice|пральна машина
vana|vasca|ванна
sprcha|doccia|душ
umyvadlo|lavandino|умивальник
polštář|cuscino|подушка
deka|coperta|ковдра
klíč|chiave|ключ` },
  { cs: 'povolání', it: 'mestieri', uk: 'професії', en: 'jobs', words: `učitel|insegnante|учитель
lékař|medico|лікар
prodavač|commesso|продавець
kuchař|cuoco|кухар
číšník|cameriere|офіціант
řidič|autista|водій
policista|poliziotto|поліцейський
hasič|pompiere|пожежник
zedník|muratore|муляр
pekař|fornaio|пекар
řezník|macellaio|м’ясник
právník|avvocato|юрист
novinář|giornalista|журналіст
herec|attore|актор
zpěvák|cantante|співак
malíř|pittore|художник
inženýr|ingegnere|інженер
programátor|programmatore|програміст` },
  { cs: 'příroda', it: 'natura', uk: 'природа', en: 'nature', words: `strom|albero|дерево
květina|fiore|квітка
tráva|erba|трава
les|bosco|ліс
řeka|fiume|річка
jezero|lago|озеро
moře|mare|море
hora|montagna|гора
kopec|collina|пагорб
louka|prato|луг
slunce|sole|сонце
měsíc|luna|місяць
hvězda|stella|зірка
mrak|nuvola|хмара
déšť|pioggia|дощ
sníh|neve|сніг
vítr|vento|вітер
kámen|pietra|камінь
písek|sabbia|пісок
ostrov|isola|острів` },
  { cs: 've městě', it: 'in città', uk: 'у місті', en: 'in town', words: `ulice|via|вулиця
náměstí|piazza|площа
most|ponte|міст
nádraží|stazione|вокзал
letiště|aeroporto|аеропорт
banka|banca|банк
pošta|ufficio postale|пошта
nemocnice|ospedale|лікарня
škola|scuola|школа
kostel|chiesa|церква
divadlo|teatro|театр
kino|cinema|кінотеатр
muzeum|museo|музей
obchod|negozio|магазин
restaurace|ristorante|ресторан
kavárna|caffetteria|кав’ярня
hotel|hotel|готель
park|parco|парк
knihovna|biblioteca|бібліотека
zastávka|fermata|зупинка` },
  { cs: 'barvy', pos: 'adj', it: 'colori', uk: 'кольори', en: 'colours', words: `červený|rosso|червоний
modrý|blu|синій
zelený|verde|зелений
žlutý|giallo|жовтий
černý|nero|чорний
bílý|bianco|білий
šedý|grigio|сірий
hnědý|marrone|коричневий
růžový|rosa|рожевий
oranžový|arancione|помаранчевий
fialový|viola|фіолетовий
béžový|beige|бежевий
zlatý|dorato|золотий
stříbrný|argentato|срібний` },
  { cs: 'čísla', it: 'numeri', uk: 'числа', en: 'numbers', words: `nula|zero|нуль
jedna|uno|один
dva|due|два
tři|tre|три
čtyři|quattro|чотири
pět|cinque|п’ять
šest|sei|шість
sedm|sette|сім
osm|otto|вісім
devět|nove|дев’ять
deset|dieci|десять
jedenáct|undici|одинадцять
dvanáct|dodici|дванадцять
dvacet|venti|двадцять
třicet|trenta|тридцять
sto|cento|сто
tisíc|mille|тисяча
milion|milione|мільйон` },
  { cs: 'kalendář', it: 'giorni, mesi, stagioni', uk: 'дні, місяці, пори року', en: 'days, months, seasons', words: `pondělí|lunedì|понеділок
úterý|martedì|вівторок
středa|mercoledì|середа
čtvrtek|giovedì|четвер
pátek|venerdì|п’ятниця
sobota|sabato|субота
neděle|domenica|неділя
leden|gennaio|січень
únor|febbraio|лютий
březen|marzo|березень
duben|aprile|квітень
květen|maggio|травень
červen|giugno|червень
červenec|luglio|липень
srpen|agosto|серпень
září|settembre|вересень
říjen|ottobre|жовтень
listopad|novembre|листопад
prosinec|dicembre|грудень
jaro|primavera|весна
léto|estate|літо
podzim|autunno|осінь
zima|inverno|зима` },
  { cs: 'doprava', it: 'trasporti', uk: 'транспорт', en: 'transport', words: `auto|automobile|автомобіль
autobus|autobus|автобус
vlak|treno|поїзд
letadlo|aereo|літак
loď|nave|корабель
kolo|bicicletta|велосипед
motorka|moto|мотоцикл
metro|metropolitana|метро
taxi|taxi|таксі
trolejbus|filobus|тролейбус
kamion|camion|вантажівка
vrtulník|elicottero|гелікоптер
raketa|razzo|ракета
koloběžka|monopattino|самокат
lanovka|funivia|канатна дорога
tramvaj|tram|трамвай` },
  { cs: 'sport', it: 'sport', uk: 'спорт', en: 'sport', words: `fotbal|calcio|футбол
hokej|hockey|хокей
tenis|tennis|теніс
lyžování|sci (sport)|лижний спорт
plavání|nuoto|плавання
běh|corsa|біг
golf|golf|гольф
volejbal|pallavolo|волейбол
basketbal|pallacanestro|баскетбол
box|pugilato|бокс
šachy|scacchi|шахи
cyklistika|ciclismo|велоспорт
házená|pallamano|гандбол
atletika|atletica|легка атлетика
gymnastika|ginnastica|гімнастика
veslování|canottaggio|веслування
bruslení|pattinaggio|катання на ковзанах
judo|judo|дзюдо` },
  { cs: 've škole', it: 'a scuola', uk: 'у школі', en: 'at school', words: `sešit|quaderno|зошит
učebnice|libro di testo|підручник
tužka|matita|олівець
pero|penna|ручка
pravítko|righello|лінійка
guma|gomma|гумка
penál|astuccio|пенал
aktovka|cartella|портфель
tabule|lavagna|дошка
křída|gesso|крейда
lavice|banco|парта
třída|classe|клас
přestávka|intervallo|перерва
rozvrh|orario|розклад
známka|voto|оцінка
úkol|compito|завдання
zkouška|esame|іспит
žák|alunno|учень` },
  { cs: 'hudební nástroje', it: 'strumenti musicali', uk: 'музичні інструменти', en: 'musical instruments', words: `kytara|chitarra|гітара
housle|violino|скрипка
klavír|pianoforte|фортепіано
buben|tamburo|барабан
flétna|flauto|флейта
trubka|tromba|труба
harmonika|fisarmonica|гармоніка
varhany|organo|орган
klarinet|clarinetto|кларнет
saxofon|sassofono|саксофон
violoncello|violoncello|віолончель
harfa|arpa|арфа
činely|piatti|тарілки
basa|contrabbasso|контрабас` },
  { cs: 'v kuchyni', it: 'in cucina', uk: 'на кухні', en: 'in the kitchen', words: `hrnek|tazza|чашка
talíř|piatto|тарілка
lžíce|cucchiaio|ложка
vidlička|forchetta|виделка
nůž|coltello|ніж
hrnec|pentola|каструля
pánev|padella|сковорода
sklenice|bicchiere|склянка
miska|ciotola|миска
konvice|bollitore|чайник
ubrousek|tovagliolo|серветка
naběračka|mestolo|черпак
struhadlo|grattugia|тертка
prkénko|tagliere|обробна дошка` },
  { cs: 'povaha', pos: 'adj', it: 'carattere', uk: 'характер', en: 'character', words: `veselý|allegro|веселий
smutný|triste|сумний
hodný|buono, gentile|добрий
zlý|cattivo|злий
líný|pigro|лінивий
pilný|diligente|старанний
chytrý|intelligente|розумний
hloupý|stupido|дурний
milý|carino, gentile|милий
přísný|severo|суворий
klidný|calmo|спокійний
nervózní|nervoso|нервовий
upřímný|sincero|щирий
štědrý|generoso|щедрий
lakomý|avaro|скупий
statečný|coraggioso|хоробрий
zbabělý|vigliacco|боягузливий
skromný|modesto|скромний` },
  { cs: 'vlastnosti věcí', pos: 'adj', it: 'qualità delle cose', uk: 'властивості речей', en: 'qualities of things', words: `velký|grande|великий
malý|piccolo|малий
dlouhý|lungo|довгий
krátký|corto|короткий
vysoký|alto|високий
nízký|basso|низький
široký|largo|широкий
úzký|stretto|вузький
těžký|pesante|важкий
lehký|leggero|легкий
nový|nuovo|новий
starý|vecchio|старий
rychlý|veloce|швидкий
pomalý|lento|повільний
drahý|caro|дорогий
levný|economico|дешевий
čistý|pulito|чистий
špinavý|sporco|брудний
horký|caldo, bollente|гарячий
studený|freddo|холодний
měkký|morbido|м’який
tvrdý|duro|твердий` },
  { cs: 'chuť', pos: 'adj', it: 'sapore', uk: 'смак', en: 'taste', words: `sladký|dolce|солодкий
slaný|salato|солоний
kyselý|acido, aspro|кислий
hořký|amaro|гіркий
pálivý|piccante|гострий
čerstvý|fresco|свіжий
zralý|maturo|стиглий
shnilý|marcio|гнилий
křupavý|croccante|хрусткий
šťavnatý|succoso|соковитий
mastný|grasso, unto|жирний
chutný|gustoso|смачний` },
  { cs: 'státy', it: 'paesi', uk: 'країни', en: 'countries', words: `Česko|Cechia|Чехія
Slovensko|Slovacchia|Словаччина
Německo|Germania|Німеччина
Rakousko|Austria|Австрія
Polsko|Polonia|Польща
Itálie|Italia|Італія
Francie|Francia|Франція
Španělsko|Spagna|Іспанія
Ukrajina|Ucraina|Україна
Maďarsko|Ungheria|Угорщина
Řecko|Grecia|Греція
Chorvatsko|Croazia|Хорватія
Švédsko|Svezia|Швеція
Norsko|Norvegia|Норвегія
Japonsko|Giappone|Японія
Čína|Cina|Китай
Anglie|Inghilterra|Англія
Portugalsko|Portogallo|Португалія` }
].map((c, i) => ({
  ...c,
  id: i,
  list: c.words.split('\n').map(line => {
    const [word, it, uk] = line.split('|');
    return { word, it, uk, cat: i };
  })
}));

/* Frasi da comporre. Fra parentesi quadre le alternative (separate da |), tutte con lo stesso numero di parole:
   una parola è giusta se continua almeno un'alternativa coerente con le parole già scelte nello stesso gruppo. */
const SENTENCES = [
  '[já miluju|ty miluješ|on miluje|*stolu|*modrému] [svého syna|svou mámu|své dítě] . ~ modrý spí jde',
  '{tady|pije|modrou} [je jedno jablko|jsou dvě jablka|jsou tři jablka|je pět jablek] . ~ stolu modrému okny',
  '{mám|pes|velký} [jednu sestru|dvě sestry|pět sester] . ~ stolu modrému okny',
  '{teď|stůl|piju} [je jedna hodina|jsou dvě hodiny|jsou čtyři hodiny|je pět hodin] . ~ stolu modrému okny',
  '[já mám|ty máš|ona má|*stolu|*modrému] [velkého psa|malou kočku|staré auto] . ~ spí jde pije',
  '[já jedu|ty jedeš|my jedeme|*stolu|*modrému] {zítra|stůl|modrý} [do Brna|do Prahy|na hory] . ~ stolu modrému okny',
  '[ten dům je nový|ta škola je nová|to okno je nové|*stolu|*modrému] . ~ jsou jsem jsi',
  '{piju|stůl|modrý} {kávu|okno|jde} [bez cukru|bez mléka|s cukrem|s mlékem] . ~ stolu modrému okny',
  '{bydlím|okno|modrý} [v Praze|v Brně|na Slovensku|ve Vídni] . ~ stolu modrému okny',
  '[můj bratr je vysoký|moje sestra je vysoká|moje kolo je nové|*stolu|*modrému] . ~ jsou jsem jsi',
  '{včera|okno|modrý} [jsem byl|jsem byla|jsi byl|jsi byla|jsme byli] [v kině|na koncertě|u babičky] . ~ jde spí pije',
  '[Petr šel|Jana šla|děti šly|*stolu|*modrému] [do školy|na poštu|do parku] . ~ spí pije modrý',
  '[já piju|ty piješ|ona pije|*stolu|*modrému] [černý čaj|horkou kávu|studené pivo] . ~ jde spí bydlí',
  '{dám|stůl|modrý} {to|jde|pes} [svému bratrovi|své sestře|svým rodičům] . ~ spí jde pije',
  '{mluvím|okno|modrý} [s bratrem|s rodiči|se sestrou|o bratrovi|o sestře] . ~ jde spí pije',
  '{kde|pije|modrý} [je můj klíč|je moje taška|jsou moje boty] ? ~ stolu okny modrému',
  '{Petr|pije|jde} {hledá|okno|zelený} [svůj klíč|svou tašku|své brýle|svého psa] . ~ jde spí pije',
  '{jdu|okno|modrý} [do obchodu|do školy|na poštu|na nádraží|k doktorovi|k babičce] . ~ spí pije běží',
  '{jsem|stůl|modrý} [v obchodě|ve škole|na poště|na nádraží|u doktora|u babičky] . ~ spí pije běží',
  '[ten nový počítač je drahý|ta nová taška je drahá|to nové kolo je drahé|*stolu|*modrému] . ~ jsou jsem jsi',
  '[já mám rád|já mám ráda|ty máš rád|ty máš ráda|my máme rádi|*stolu|*modrému] [čokoládu|kávu|hory] . ~ spí jde modrý',
  '[vidím|vidíš|vidíme|*spí|*modrý] [toho psa|tu kočku|to auto|ty lidi] . ~ spí jde pije',
  '{hledám|okno|modrý} [nový byt|novou práci|nové auto|dobrého lékaře] . ~ spí jde pije',
  '[já budu|ty budeš|my budeme|*stolu|*modrému] {zítra|jdu|stolu} {doma|pije|jdu} . ~ stolu modrému okny',
  '[Petr přišel|Jana přišla|děti přišly|*stolu|*modrému] {pozdě|lev|bílé} . ~ stolu modrému okny',
  '[já umím|ty umíš|ona umí|*stolu|*modrému] {česky|okno|pije} . ~ stolu modrému okny',
  '[já jsem unavený|já jsem unavená|ty jsi unavený|ty jsi unavená|on je unavený|ona je unavená|oni jsou unavení|*stolu|*modrému] . ~ stolu modrému okny',
  '{to|pije|okno} {je|jdu|stůl} [můj nový telefon|moje nová taška|moje nové auto] . ~ jde spí pije',
  '{na|pije|modrý} {stole|stůl|okno} [je jedna kniha|jsou dvě knihy|je šest knih] . ~ stolu modrému okny',
  '{dej|okno|modrý} {mi|jde|pes} [ten červený svetr|tu červenou sukni|to červené tričko] , {prosím|stůl|jde} . ~ spí pije běží',
  '{čekám|okno|modrý} {na|pije|stůl} [svého bratra|svou sestru|své rodiče] . ~ spí jde pije',
  '[jedno pivo|dvě piva|pět piv|*stolu|*modrému] , {prosím|okno|jde} . ~ stolu modrému okny',
  '[jeden rohlík|dva rohlíky|pět rohlíků|*stolu|*modrému] , {prosím|pes|spí} . ~ stolu modrému okny',
  '[jedna káva|dvě kávy|pět káv|*stolu|*modrému] , {prosím|stůl|jde} . ~ stolu modrému okny',
  '[já se jmenuju|ty se jmenuješ|on se jmenuje|*stolu|*modrému] {Tomáš|pije|modrou} . ~ modrému okny stolu',
  '{kolik|pes|modrý} {to|stůl|okny} {stojí|stůl|zelená} ?',
  '{to|pije|modrý} {stojí|stůl|modrá} [jednu korunu|dvě koruny|pět korun|sto korun] . ~ jde spí pije',
  '{dnes|stůl|pije} {je|jsou|jdu} [hezky|zima|teplo|škaredě] . ~ jde spí pije',
  '{venku|stůl|pije} {prší|okno|modrý} .',
  '{v|pije|okno} {zimě|léto|stůl} {často|modrá|kolo} {sněží|okno|modrý} .',
  '[já vstávám|ty vstáváš|ona vstává|*stolu|*modrému] {v|pije|stůl} [šest|sedm|osm] {hodin|hodina|stůl} . ~ jde spí pije',
  '[já snídám|ty snídáš|on snídá|*stolu|*modrému] [chleba s máslem|rohlík s džemem|jogurt s ovocem] . ~ jde spí pije',
  '{k|pije|okno} {obědu|oběd|stůl} {mám|jde|modrý} [polévku|rýži|kuře|knedlíky] . ~ spí jde pije',
  '{večer|stůl|modrý} [já vařím|ty vaříš|máma vaří] {večeři|okno|spí} . ~ stolu modrému okny',
  '[můj táta|moje máma|můj děda|moje babička|*stolu|*modrému] [pracuje|vaří|spí|*okno|*modrou] {doma|modrý|pije} . ~ stolu modrému okny',
  '{venku|okno|pije} {je|jsou|jdu} [velká zima|velké teplo|hezké počasí] . ~ spí jde modrou',
  '{zítra|stůl|modrou} {bude|byl|okno} [pršet|sněžit|hezky] . ~ jde spí pije',
  '[já jsem viděl|já jsem viděla|ty jsi viděl|ty jsi viděla|*stolu|*modrému] {ten|okno|pije} {film|spí|modrý} . ~ stolu modrému okny',
  '[on byl|ona byla|oni byli|*stolu|*modrému] {doma|pije|stůl} . ~ stolu modrému okny',
  '[Petr musí|já musím|ty musíš|*stolu|*modrému] {jít|jde|okno} {do|pije|modrý} {práce|práci|stůl} . ~ stolu modrému okny',
  '[já chci|ty chceš|ona chce|*stolu|*modrému] {jet|jede|okno} {k|pije|stůl} {moři|moře|modrý} . ~ stolu modrému okny',
  '[já můžu|ty můžeš|my můžeme|*stolu|*modrému] {jít|jdu|okno} {ven|stůl|modrý} ? ~ stolu modrému okny',
  '{otevři|stůl|modrý} {okno|pije|jde} , {prosím|pes|spí} .',
  '{zavři|okno|zelený} {dveře|pije|jdu} , {prosím|stůl|spí} .',
  '[já nemám|ty nemáš|on nemá|*stolu|*modrému] {čas|pije|modrý} . ~ stolu modrému okny',
  '[já nemám|ty nemáš|ona nemá|*stolu|*modrému] [žádné peníze|žádný čas|žádnou práci] . ~ jde spí pije',
  '{nemám|okno|modrý} [bratra|sestru|psa|kočku] . ~ jde spí pije',
  '{to|pije|modrý} {je|jdu|stůl} [kniha|auto|dům] [mého bratra|mé sestry|mých rodičů] . ~ jde spí pije',
  '{kde|pije|okno} [bydlíš|pracuješ|studuješ] ? ~ modrý stůl zelená',
  '{jak|stůl|pije} [se máš|se máte] ? ~ stůl modrý okno',
  '{děkuju|stůl|modrý} {za|pije|okno} [pomoc|dárek|oběd|pozvání] . ~ spí jde pije',
  '[já se učím|ty se učíš|my se učíme|*stolu|*modrému] {česky|okno|pije} . ~ jde spí stůl',
  '[já mluvím|ty mluvíš|ona mluví|*stolu|*modrému] [česky|italsky|anglicky|německy] . ~ stůl modrý okno',
  '{rozumím|stůl|modrý} {ti|pije|okno} {dobře|zelený|jdu} .',
  '{nerozumím|okno|pije} {ti|stůl|modrou} .',
  '{můžeš|stůl|modrý} {to|pije|jdu} {zopakovat|zelená|jdu} , {prosím|stůl|spí} ?',
  '{mluv|stůl|modrý} {pomaleji|okno|pije} , {prosím|stůl|spí} .',
  '{kolik|pije|okno} {je|jdu|modrý} {hodin|stůl|spí} ?',
  '{v|pije|okno} [pondělí|úterý|pátek|sobotu] {jdu|stůl|modrý} {do|pije|okno} {kina|kino|stůl} . ~ jde spí stůl',
  '{o|pije|stůl} [víkendu|prázdninách] {jedeme|okno|modrý} {na|pije|stůl} {chatu|chata|okno} . ~ spí jde zelená',
  '[můj bratr|moje sestra|můj kamarád|*stolu|*modrému] {bydlí|stůl|modrý} {v|pije|okno} {Brně|Brno|stůl} . ~ stolu modrému okny',
  '{to|pije|okno} {je|jsou|jdu} [můj kamarád|moje kamarádka|můj soused|moje sousedka] . ~ jde spí pije',
  '[ten pes je moc hezký|ta kočka je moc hezká|to kotě je moc hezké|*stolu|*modrému] . ~ jsou jsem okny',
  '{mám|okno|modrý} {hlad|pije|modrou} .',
  '{mám|okno|pije} {žízeň|jde|modrý} .',
  '[já jsem|ty jsi|on je|*stolu|*modrému] {nemocný|okno|pije} . ~ stolu modrému okny',
  '{bolí|okno|modrý} {mě|já|stůl} [hlava|zub|břicho|noha] . ~ jde spí pije',
  '{musím|okno|modrý} {jít|jdu|stůl} {k|pije|okno} {doktorovi|doktor|stůl} .',
  '[já potřebuju|ty potřebuješ|ona potřebuje|*stolu|*modrému] [nový telefon|novou bundu|nové boty] . ~ jde spí pije',
  '{kup|okno|modrý} {mi|já|stůl} [chleba|mléko|vajíčka|sýr] , {prosím|stůl|spí} . ~ jde pije spí',
  '{kolik|pije|okno} {stojí|stůl|modrý} [ten svetr|ta bunda|to tričko|ty boty] ? ~ jde spí pije',
  '{platím|okno|modrý} [kartou|hotově] . ~ stůl jde pije',
  '{můžu|okno|modrý} {platit|platím|stůl} {kartou|karta|pije} ?',
  '{účet|pije|modrý} , {prosím|stůl|spí} .',
  '[jeden lístek|dva lístky|pět lístků|*stolu|*modrému] {do|pije|okno} {Brna|Brno|stůl} , {prosím|stůl|spí} . ~ stolu modrému okny',
  '{vlak|pije|modrý} {jede|okno|stůl} {v|pije|okno} [osm|devět|deset] {hodin|hodina|stůl} . ~ jde spí pije',
  '{kde|pije|okno} {je|jsou|jdu} [nádraží|pošta|lékárna|nemocnice] ? ~ modrý pije spí',
  '{jdi|okno|modrý} [rovně|doleva|doprava] . ~ stůl pije zelená',
  '{nádraží|pije|jde} {je|jsou|jdu} {daleko|okno|stůl} .',
  '[já jsem byl|já jsem byla|ty jsi byl|ty jsi byla|*stolu|*modrému] {v|pije|okno} {Itálii|Itálie|stůl} . ~ stolu modrému okny',
  '[on chodí|ona chodí|já chodím|*stolu|*modrému] {každý|pije|okno} {den|dne|stůl} {do|pije|okno} {práce|práci|stůl} . ~ stolu modrému okny',
  '{ráno|stůl|modrý} [piju|piješ|pije] [kávu|čaj|mléko] . ~ stolu modrému okny',
  '[Petr|Jana|Tomáš|*stolu|*modrou] {pracuje|okno|modrý} {v|pije|stůl} [bance|nemocnici|obchodě|škole] . ~ jde spí pije',
  '[já jsem|ty jsi|ona je|my jsme|*stůl|*modrou] {doma|pije|stolu} .',
  '[moje máma|moje sestra|moje babička|*pije|*jde] [je|byla|*jsou|*jsem] {učitelka|učitel|stůl} . ~ modrý okno stůl',
  '[můj táta|můj bratr|můj děda|*pije|*jde] [je|byl|*jsou|*jsem] {lékař|lékařka|okno} . ~ modrou okno stůl',
  '{náš|pije|okno} {dům|pije|jde} {má|jde|modrý} [dvě patra|tři pokoje|velkou zahradu] . ~ jde spí pije',
  '{v|pije|okno} {kuchyni|kuchyně|stůl} {je|jsou|jdu} [velký stůl|nová lednice|staré rádio] . ~ jde spí pije',
  '{v|pije|okno} {pokoji|pokoj|modrý} {jsou|je|jdu} [dvě postele|tři židle|čtyři okna] . ~ jde spí pije',
  '{dáš|okno|modrý} {si|jde|stůl} [kávu|čaj|vodu|pivo] ? ~ jde spí pije',
  '[já si dám|ty si dáš|on si dá|*stolu|*modrému] [smažený sýr|hovězí guláš|kuřecí řízek] . ~ modrému okny stolu',
  '{chutná|okno|modrý} {ti|tě|stůl} [ta polévka|ten guláš|to pivo] ? ~ jde spí pije',
  '{ta|pije|okno} {polévka|polévku|stůl} {je|jsou|jdu} [moc dobrá|trochu slaná|moc studená] . ~ jde spí pije',
  '[jím|jíš|jíme|*stůl|*modrou] {ovoce|pije|jde} {každý|pije|okno} {den|dne|stůl} .',
  '{ten|pije|okno} {chleba|chlebem|stůl} {je|jsou|jdu} [čerstvý|starý|tvrdý] . ~ jde spí pije',
  '[jablka|banány|rajčata|*pije|*jde] {jsou|je|jdu} {v|pije|okno} {lednici|lednice|stůl} .',
  '{koupil|okno|modrý} {jsem|jsou|stůl} [kilo jablek|litr mléka|kus sýra|dva rohlíky] . ~ jde spí pije',
  '{koupila|okno|modrý} {jsem|jsou|stůl} [kilo brambor|láhev vína|deset vajec] . ~ jde spí pije',
  '{máte|okno|modrý} [čerstvé ovoce|dobré víno|tmavé pivo] ? ~ jde spí pije',
  '{dám|okno|modrý} {si|jde|stůl} [jeden knedlík|dva knedlíky|pět knedlíků] . ~ jde spí pije',
  '[jedu|jedeš|jedeme|*stůl|*modrou] {autem|auto|okno} {do|pije|stůl} [Prahy|Brna|Ostravy] . ~ jde spí pije',
  '[jdu|jdeš|jdeme|*stůl|*modrou] {pěšky|okno|zelená} {do|pije|stůl} [školy|práce|parku] . ~ jde spí pije',
  '{tramvaj|pije|modrý} {číslo|stolu|okny} [devět|dvacet|sedmnáct] {jede|stůl|modrou} {na|pije|okno} {nádraží|jde|modrý} . ~ jde spí pije',
  '{musíme|okno|modrý} {přestoupit|přestupuju|stůl} {na|pije|okno} [metro|autobus|tramvaj] . ~ jde spí pije',
  '{letadlo|pije|modrý} {letí|okno|stůl} {do|pije|okno} [Říma|Londýna|Paříže] . ~ jde spí pije',
  '[já letím|ty letíš|on letí|*stolu|*modrému] {zítra|okno|stůl} {do|pije|modrý} {Itálie|Itálii|stůl} . ~ stolu modrému okny',
  '{u|pije|okno} {nás|my|stůl} {je|jsou|jdu} [hezký park|malá řeka|velké náměstí] . ~ jde spí pije',
  '{na|pije|okno} {náměstí|náměstím|okny} {je|jsou|jdu} [kostel|kavárna|divadlo] . ~ jde spí pije',
  '{za|pije|okno} {domem|dům|stůl} {je|jsou|jdu} [zahrada|garáž|les] . ~ jde spí pije',
  '{před|pije|okno} {školou|škola|stůl} {stojí|okno|modrý} [auto|autobus|strom] . ~ jde spí pije',
  '{kočka|pije|jde} {spí|okno|modrý} {pod|pije|jde} {stolem|stůl|okno} .',
  '{pes|pije|okno} {leží|stůl|modrý} {na|pije|okno} {gauči|gauč|stůl} .',
  '{kniha|pije|jde} {je|jsou|jdu} {na|pije|okno} {stole|stůl|modrý} .',
  '{klíče|pije|jde} {jsou|je|jdu} {v|pije|okno} {tašce|taška|stůl} .',
  '{dej|okno|modrý} {to|jde|pes} {na|pije|modrý} [stůl|židli|postel] . ~ jde spí pije',
  '{polož|okno|modrý} {to|jde|pes} {do|pije|modrý} [skříně|tašky|lednice] . ~ jde spí pije',
  '[v pátek|v sobotu|v neděli|*stůl|*pije] [jsem byl|jsem byla|jsme byli] {na|pije|okno} {výletě|výlet|stůl} . ~ stůl okno modrou',
  '[já jsem psal|já jsem psala|ty jsi psal|ty jsi psala|*stolu|*modrému] {dopis|pije|modrý} {mámě|máma|stůl} . ~ stolu modrému okny',
  '[on četl|ona četla|oni četli|*stolu|*modrému] {zajímavou|zajímavý|stůl} {knihu|kniha|pije} . ~ stolu modrému okny',
  '[Petr dělal|Jana dělala|děti dělaly|*stolu|*modrému] {domácí|pije|okno} {úkol|úkolem|stůl} . ~ stolu modrému okny',
  '[já jsem zapomněl|já jsem zapomněla|*stůl|*modrou] [klíče|telefon|deštník] {doma|pije|stůl} . ~ jde spí pije',
  '[ty jsi neviděl|ty jsi neviděla|*stůl|*modrou] [můj telefon|moje brýle|moji tašku] ? ~ jde spí pije',
  '[on se narodil|ona se narodila|*stolu|*modrému] {v|pije|okno} [Praze|Brně|Olomouci] . ~ jsem jsi stůl',
  '[Petr|Tomáš|David|*pije|*modrou] {se|stůl|modrou} {narodil|narodila|okno} {v|pije|stůl} [dubnu|květnu|zimě] . ~ jde spí pije',
  '[já se těším|ty se těšíš|my se těšíme|*stolu|*modrému] {na|pije|okno} [víkend|prázdniny|léto] . ~ jde spí pije',
  '[já se bojím|ty se bojíš|on se bojí|*stolu|*modrému] [psů|tmy|bouřky] . ~ stůl modrý okny',
  '[já se směju|ty se směješ|ona se směje|*stolu|*modrému] {tomu|pije|okno} {vtipu|vtip|stůl} . ~ okny modrému stůl',
  '{myju|okno|modrý} {si|jde|stůl} [ruce|vlasy|zuby] . ~ jde spí pije',
  '{oblékám|okno|modrý} {se|jde|stůl} {do|pije|okno} {práce|práci|stůl} .',
  '{jak|pije|okno} {se|stůl|okny} {to|jde|modrý} {řekne|okno|stůl} {česky|stůl|pije} ?',
  '{co|pije|okno} {děláš|stůl|modrý} {dnes|okno|stůl} {večer|pije|modrý} ?',
  '{co|pije|okno} {to|stůl|okny} {je|jsem|jdu} ?',
  '{kdo|pije|okno} {to|stůl|okny} {je|jsem|jdu} ?',
  '{proč|pije|okno} [pláčeš|spěcháš|nejíš] ? ~ stůl modrý okno',
  '{kdy|pije|okno} [začíná|končí|*stůl|*modrý] {ten|pije|okno} {film|filmu|stůl} ?',
  '{kam|pije|okno} [jdeš|jedeš|*stůl|*modrý] {o|pije|okno} {víkendu|víkend|stůl} ?',
  '{odkud|pije|okno} {jsi|jsem|stůl} ?',
  '{jsem|pije|stůl} {z|pije|okno} [Itálie|Ukrajiny|Anglie|Česka] . ~ jde spí stůl',
  '{kolik|pije|okno} {ti|tě|stůl} {je|jsou|jdu} {let|léta|stůl} ?',
  '{je|jsou|jdu} {mi|já|stůl} [dvacet|třicet|čtyřicet] {let|léta|stůl} . ~ jde spí pije',
  '[mám|máš|*pije|*modrou] {narozeniny|pije|modrou} {v|pije|okno} [lednu|březnu|srpnu|prosinci] . ~ jde spí pije',
  '{dnes|pije|okno} {je|jsou|jdu} [pondělí|středa|neděle] . ~ jde spí stůl',
  '{dnes|pije|okno} {je|jsou|jdu} [prvního|druhého|třetího] {května|květen|stůl} . ~ jde spí pije',
  '{obchod|pije|modrý} {je|jsou|jdu} {otevřený|otevřená|okno} {do|pije|stůl} [šesti|sedmi|osmi] . ~ jde spí pije',
  '{banka|pije|modrý} {je|jsou|jdu} {dnes|pije|okno} {zavřená|zavřený|stůl} .',
  '{tady|pije|okno} {se|stůl|okny} {nesmí|okno|modrý} [kouřit|parkovat|fotit] . ~ stůl modrý okno',
  '[ten film byl skvělý|ta kniha byla skvělá|to divadlo bylo skvělé|*stolu|*modrému] . ~ jsou jsem pije',
  '[ten film byl nudný|ta hra byla nudná|to představení bylo nudné|*stolu|*modrému] . ~ jsou jsem pije',
  '[ti kluci jsou veselí|ty holky jsou veselé|ta děvčata jsou veselá|*stolu|*modrému] . ~ je jsem pije',
  '[můj bratr|moje sestra|*pije|*modrou] [hraje fotbal|hraje tenis|hraje hokej] . ~ jsou jsem stůl',
  '[já hraju|ty hraješ|on hraje|*stolu|*modrému] {na|pije|okno} [klavír|kytaru|housle] . ~ jde spí pije',
  '[já hraju|ty hraješ|my hrajeme|*stolu|*modrému] [fotbal|tenis|hokej|šachy] . ~ okno stůl modrý',
  '[já rád čtu|já ráda čtu|ty rád čteš|ty ráda čteš|*stolu|*modrému] [knihy|noviny|časopisy] . ~ jde spí stůl',
  '{v|pije|okno} {létě|léto|stůl} {jezdíme|okno|modrý} {k|pije|okno} {moři|moře|stůl} .',
  '{v|pije|okno} {zimě|zima|stůl} {lyžujeme|okno|modrý} {na|pije|okno} {horách|hory|stůl} .',
  '{o|pije|okno} {Vánocích|Vánoce|stůl} {jsme|modrý|stůl} {u|pije|okno} {babičky|babička|stůl} .',
  '{na|pije|okno} {Velikonoce|stolem|pije} {jedeme|okno|modrý} {domů|doma|stůl} .',
  '[já jsem šel|já jsem šla|ty jsi šel|ty jsi šla|*stolu|*modrému] {domů|doma|stůl} {pěšky|okno|modrý} . ~ stolu modrému okny',
  '[Petr je|Jana je|*pije|*modrou] {doma|domů|stůl} . ~ jsou jsem stůl',
  '{pojď|okno|modrý} {sem|tady|stůl} !',
  '{počkej|okno|modrý} {na|pije|stůl} {mě|já|okno} !',
  '{zavolej|okno|modrý} {mi|já|stůl} {zítra|stůl|pije} !',
  '{napiš|okno|modrý} {mi|já|stůl} [zprávu|e-mail|dopis] ! ~ jde spí pije',
  '{pomoz|okno|modrý} {mi|já|stůl} , {prosím|stůl|spí} !',
  '[nemám rád|nemám ráda|*okno|*pije] [zimu|déšť|mlhu|*jde|*spí] . ~ jde spí pije',
  '[já nevím|ty nevíš|on neví|*stolu|*modrému] {kde|pije|okno} {je|jsou|jdu} [nádraží|pošta|banka] . ~ jde spí pije',
  '[já myslím|ty myslíš|on myslí|*stolu|*modrému] , {že|pije|okno} {je|jsou|jdu} [pozdě|brzy|zima] . ~ jde spí pije',
  '{to|pije|okno} {je|jsou|jdu} {pravda|okno|modrý} .',
  '{to|pije|okno} {není|nejsou|jdu} {možné|možná|stůl} !',
  '{to|pije|okno} {nevadí|nevadím|stůl} .',
  '{máš|pije|modrý} {pravdu|pravda|stůl} .',
  '{nemáš|pije|modrý} {pravdu|pravda|stůl} .',
  '{všechno|pije|okno} {je|jsou|jdu} {v|pije|okno} {pořádku|pořádek|stůl} .',
  '[dobré ráno|dobrý den|dobrý večer|dobrou noc|*stolu|*modrému] ! ~ jde spí pije',
  '{na|pije|okno} {shledanou|stolem|modrý} !',
  '{vše|pije|okno} {nejlepší|stůl|jde} {k|pije|okno} {narozeninám|narozeniny|stůl} !',
  '{hodně|pije|okno} {štěstí|stůl|jde} !',
  '{dobrou|pije|okno} {chuť|stůl|jde} !',
  /* Con la traduzione, mostrata a frase finita. */
  ["babička {bydlí|bydlím|bydlet} {v|bydlet|bydlíš} {malém|malá|malými} {domě|dům|domem} {bez|zahrada|zahradou} {zahrady|zahrada|zahradou} .", "La nonna abita in una piccola casa senza giardino.", "Бабуся живе в маленькому будинку без саду.", "Grandma lives in a small house without a garden."],
  ["já {musím|musíš|musí} {ráno|musíš|jdu} {jít|jdu|jdeš} {do|jít|jdu} {práce|práci|prací} .", "Devo andare al lavoro la mattina.", "Вранці я мушу йти на роботу.", "I have to go to work in the morning."],
  ["my {jdeme|jdu|jde} {dnes|jdou|jít} {do|jdeme|jít} {parku|park|parkem} .", "Oggi andiamo al parco.", "Сьогодні ми йдемо в парк.", "Today we are going to the park."],
  ["můj {bratr|bratra|bratrem} {si|bratr|bratrovi} {koupil|koupila|koupili} {nové|koupit|koupí} {boty|bota|botami} .", "Mio fratello si è comprato delle scarpe nuove.", "Мій брат купив собі нові черевики.", "My brother bought himself new shoes."],
  ["já {jsem|jsi|je} {byl|být|bude} {včera|byl|jsi} {ve|byl|jsem} {škole|školou|škola} .", "Ieri ero a scuola.", "Учора я був у школі.", "Yesterday I was at school."],
  ["my {jsme|jste|jsou} {koupili|koupil|koupit} {dvě|koupili|jsme} {piva|pivo|piv} {a|piva|pivo} {tři|jsme|jste} {rohlíky|rohlík|rohlíků} .", "Abbiamo comprato due birre e tre panini.", "Ми купили два пива і три рогалики.", "We bought two beers and three rolls."],
  ["já {piju|piješ|pije} {horký|piješ|pít} {čaj|čaje|čajem} {s|čaj|piju} {citronem|citron|citronu} .", "Bevo un tè caldo con il limone.", "Я п'ю гарячий чай з лимоном.", "I drink hot tea with lemon."],
  ["číšník {přinesl|přinesla|přinesli} {polévku|přinesl|přinést} {a|polévka|polévkou} {chleba|chlebem|chlebu} .", "Il cameriere ha portato la zuppa e il pane.", "Офіціант приніс суп і хліб.", "The waiter brought the soup and bread."],
  ["já {jedu|jedeš|jede} {vlakem|vlak|vlaku} {k|jedu|vlakem} {babičce|babička|babičku} .", "Vado dalla nonna in treno.", "Я їду поїздом до бабусі.", "I'm going to grandma's by train."],
  ["my {hrajeme|hraju|hrají} {fotbal|hrajeme|hrát} {s|fotbal|hrajeme} {dětmi|děti|dětem} .", "Giochiamo a calcio con i bambini.", "Ми граємо у футбол з дітьми.", "We play football with the children."],
  ["dám {si|dáš|dá} {jednu|dám|dáš} {pizzu|pizza|pizzou} {a|pizzu|pizza} {dva|si|pizzou} {koláče|koláč|koláčů} .", "Prendo una pizza e due dolci.", "Я візьму одну піцу і два тістечка.", "I'll have one pizza and two cakes."],
  ["můj {bratr|bratra|bratrem} {žije|žiju|žít} {v|žije|žiju} {krásném|krásná|krásnými} {domě|dům|domem} .", "Mio fratello vive in una bella casa.", "Мій брат живе в гарному будинку.", "My brother lives in a beautiful house."],
  ["Petr {byl|byla|byli} {včera|byl|být} {v|byl|byla} {obchodě|obchod|obchodem} {bez|obchod|obchodem} {peněz|peníze|penězi} .", "Ieri Petr era in negozio senza soldi.", "Учора Петро був у магазині без грошей.", "Yesterday Petr was in the shop without money."],
  ["děti {jezdí|jezdím|jezdit} {do|jezdí|jezdit} {školy|škola|školou} {autobusem|autobus|autobusu} .", "I bambini vanno a scuola in autobus.", "Діти їздять до школи автобусом.", "The children go to school by bus."],
  ["Eva {se|cítím|cítit} {dnes|cítím|se} {cítí|cítím|cítit} {dobře|dobrý|dobrá} .", "Oggi Eva si sente bene.", "Сьогодні Ева почувається добре.", "Eva feels good today."],
  ["my {jsme|jste|jsou} {byli|byla|bylo} {loni|byli|jsme} {u|byli|jsme} {moře|moři|mořem} {s|moře|moři} {bratrem|bratr|bratra} .", "L'anno scorso siamo stati al mare con mio fratello.", "Минулого року ми були на морі з братом.", "Last year we were at the seaside with my brother."],
  ["náš {nový|nová|nové} {šéf|šéfa|šéfem} {pracuje|pracují|pracovat} {v|pracuje|pracovat} {moderní|moderního|pracuje} {kanceláři|kancelář|kanceláří} .", "Il nostro nuovo capo lavora in un ufficio moderno.", "Наш новий начальник працює в сучасному офісі.", "Our new boss works in a modern office."],
  ["Martin {se|zajímám|zajímat} {zajímá|zajímám|zajímat} {o|na|do} {hudbu|hudba|hudbou} .", "Martin si interessa di musica.", "Мартін цікавиться музикою.", "Martin is interested in music."],
  ["Nela {bude|budou|budu} {v|bude|být} {pondělí|pondělím|pondělka} {pracovat|pracuje|pracovala} {do|pracovat|bude} {pěti|pět|pátá} .", "Lunedì Nela lavorerà fino alle cinque.", "У понеділок Нела працюватиме до п'ятої.", "On Monday Nela will work until five."],
  ["turisté {jdou|jde|jdu} {k|jdou|jde} {hradu|hrad|hradem} .", "I turisti vanno verso il castello.", "Туристи йдуть до замку.", "The tourists are walking to the castle."],
  ["já {jsem|jsi|je} {šel|jít|jdu} {do|šel|jít} {obchodu|obchod|obchodem} .", "Sono andato al negozio.", "Я пішов до магазину.", "I went to the shop."],
  ["on {vidí|vidím|vidět} {krásný|vidí|vidět} {strom|stromu|stromem} {za|strom|stromu} {domem|dům|domu} .", "Lui vede un bell'albero dietro la casa.", "Він бачить гарне дерево за будинком.", "He sees a beautiful tree behind the house."],
  ["my {máme|mám|mají} {malý|máme|mít} {byt|bytu|bytem} {v|byt|bytu} {centru|centrum|centrem} {města|město|městem} .", "Abbiamo un piccolo appartamento in centro città.", "У нас маленька квартира в центрі міста.", "We have a small flat in the city centre."],
  ["děti {hrají|hraju|hrát} {venku|hraju|hrát} {po|hrají|hrát} {škole|škola|školou} .", "I bambini giocano fuori dopo la scuola.", "Діти граються надворі після школи.", "The children play outside after school."],
  ["vidím {toho|vidíš|vidět} {muže|muž|mužem} {na|muž|vidím} {ulici|ulice|ulicí} .", "Vedo quell'uomo per strada.", "Я бачу того чоловіка на вулиці.", "I see that man in the street."],
  ["my {máme|mám|mají} {dva|mám|mají} {bratry|bratr|bratrů} {v|bratry|máme} {Praze|Praha|Prahu} .", "Abbiamo due fratelli a Praga.", "У нас двоє братів у Празі.", "We have two brothers in Prague."],
  ["ona {koupila|koupil|koupili} {nové|koupila|koupit} {auto|auta|autem} {za|auto|koupila} {hodně|hodný|hodná} {peněz|peníze|penězi} .", "Lei ha comprato una macchina nuova per molti soldi.", "Вона купила нову машину за великі гроші.", "She bought a new car for a lot of money."],
  ["oni {jsou|je|jsem} {sami|jsou|být} {doma|domů|dům} {a|doma|domů} {čtou|čte|číst} {knihu|kniha|knihou} .", "Sono soli a casa e leggono un libro.", "Вони самі вдома й читають книжку.", "They are home alone and reading a book."],
  ["můj {bratr|bratra|bratrem} {bydlí|bydlím|bydlet} {v|bydlí|bydlet} {Praze|Praha|Prahu} .", "Mio fratello abita a Praga.", "Мій брат живе в Празі.", "My brother lives in Prague."],
  ["já {mám|máš|má} {rád|mám|máš} {hudbu|hudba|hudbou} .", "Mi piace la musica.", "Я люблю музику.", "I like music."],
  ["naše {máma|mámu|mámou} {vaří|vařím|vařit} {dobrou|vaří|vařit} {polévku|polévka|polévkou} .", "Nostra mamma cucina una buona zuppa.", "Наша мама варить смачний суп.", "Our mum cooks a good soup."],
  ["Petr {se|učím|učit} {učí|učím|učit} {česky|učí|učit} {a|česky|učí} {pracuje|pracuju|pracovat} {v|pracuje|pracovat} {bance|banka|banku} .", "Petr studia il ceco e lavora in banca.", "Петро вчить чеську і працює в банку.", "Petr is learning Czech and works in a bank."],
  ["moje {sestra|sestru|sestrou} {mluví|mluvím|mluvit} {anglicky|mluví|mluvit} {a|anglicky|mluví} {chce|chci|chtít} {nový|chce|chtít} {telefon|telefonu|telefonem} .", "Mia sorella parla inglese e vuole un telefono nuovo.", "Моя сестра говорить англійською і хоче новий телефон.", "My sister speaks English and wants a new phone."],
  ["já {jsem|jsi|je} {student|studenti|studentů} {české|student|jsem} {univerzity|univerzita|univerzitou} .", "Sono uno studente di un'università ceca.", "Я студент чеського університету.", "I am a student at a Czech university."],
  ["ty {máš|mám|má} {nový|máš|mít} {telefon|telefonu|telefonem} {v|telefon|máš} {kapse|kapsa|kapsou} .", "Hai un telefono nuovo in tasca.", "У тебе в кишені новий телефон.", "You have a new phone in your pocket."],
  ["Petr {šel|šla|šli} {do|šel|jít} {obchodu|obchod|obchodem} {koupit|koupím|koupil} {chleba|chlebem|chlebu} .", "Petr è andato al negozio a comprare il pane.", "Петро пішов до магазину купити хліб.", "Petr went to the shop to buy bread."],
  ["moje {sestra|sestru|sestrou} {vaří|vařím|vařit} {každý|vaří|vařit} {den|dne|dnem} {polévku|polévka|polévkou} .", "Mia sorella cucina la zuppa ogni giorno.", "Моя сестра щодня варить суп.", "My sister cooks soup every day."],
  ["my {jsme|jste|jsou} {byli|byla|bylo} {na|byli|jsme} {dovolené|dovolená|dovolenou} {u|dovolené|byli} {moře|moři|mořem} .", "Siamo stati in vacanza al mare.", "Ми були у відпустці на морі.", "We were on holiday at the seaside."],
  ["on {bydlí|bydlím|bydlet} {ve|bydlí|bydlet} {velkém|velký|velká} {domě|dům|domem} {blízko|domě|dům} {centra|centrum|centrem} .", "Abita in una grande casa vicino al centro.", "Він живе у великому будинку біля центру.", "He lives in a big house near the centre."],
  ["já {půjdu|půjdeš|půjde} {zítra|půjdu|jít} {do|půjdu|jít} {práce|práci|prací} {autobusem|autobus|autobusu} .", "Domani andrò al lavoro in autobus.", "Завтра я поїду на роботу автобусом.", "Tomorrow I'll go to work by bus."],
  ["ta {žena|ženu|ženou} {si|ženu|ženou} {kupuje|kupuju|kupovat} {nové|kupuje|kupovat} {šaty|šatů|šatům} {v|šaty|kupuje} {obchodě|obchod|obchodem} .", "Quella donna si compra un vestito nuovo in negozio.", "Та жінка купує собі нову сукню в магазині.", "That woman is buying herself a new dress in the shop."],
  ["děti {si|děti|dětmi} {hrají|hraju|hrát} {na|hrají|hrát} {zahradě|zahrada|zahradou} {s|zahradě|hrají} {malým|malý|malá} {psem|pes|psa} .", "I bambini giocano in giardino con un cagnolino.", "Діти граються в саду з маленьким собакою.", "The children are playing in the garden with a small dog."],
  ["vy {jste|jsme|jsou} {učitelé|učitelů|učitelům} {na|učitelé|jste} {základní|jste|učitelé} {škole|škola|školou} {v|škole|jste} {Brně|Brno|Brnem} .", "Siete insegnanti in una scuola elementare a Brno.", "Ви вчителі в початковій школі в Брно.", "You are teachers at a primary school in Brno."],
  ["já {chodím|chodíš|chodit} {do|chodím|chodit} {školy|škola|školou} {každý|školy|chodím} {den|dne|dnem} .", "Vado a scuola ogni giorno.", "Я ходжу до школи щодня.", "I go to school every day."],
  ["ta {polévka|polévku|polévkou} {je|jsou|jsem} {horká|horký|horké} .", "La zuppa è calda.", "Цей суп гарячий.", "The soup is hot."],
  ["děti {běží|běžíte|běžet} {do|běží|běžet} {parku|park|parkem} .", "I bambini corrono al parco.", "Діти біжать до парку.", "The children are running to the park."],
  ["já {jsem|jsi|jsou} {dnes|jsem|jsi} {doma|domů|dům} .", "Oggi sono a casa.", "Сьогодні я вдома.", "I'm at home today."],
  ["oni {jsou|jsem|je} {dnes|jsou|jsem} {doma|domů|dům} .", "Oggi loro sono a casa.", "Сьогодні вони вдома.", "They are at home today."],
  ["můj {bratr|bratra|bratrem} {pracuje|pracuju|pracovat} {v|pracuje|pracovat} {obchodě|obchod|obchodem} .", "Mio fratello lavora in un negozio.", "Мій брат працює в магазині.", "My brother works in a shop."],
  ["naše {děti|dětí|dětmi} {si|děti|dětmi} {hrají|hraju|hrát} {v|hrají|hrát} {parku|park|parkem} .", "I nostri bambini giocano nel parco.", "Наші діти граються в парку.", "Our children are playing in the park."],
  ["Petr {bydlí|bydlím|bydlet} {u|bydlí|bydlet} {moře|mořem|moři} .", "Petr abita al mare.", "Петро живе біля моря.", "Petr lives by the sea."],
  ["já {budu|budeš|bude} {zítra|budu|být} {doma|domy|domem} .", "Domani sarò a casa.", "Завтра я буду вдома.", "I'll be at home tomorrow."],
  ["sleva {je|jsou|jsem} {velká|velkého|velkému} .", "Lo sconto è grande.", "Знижка велика.", "The discount is big."],
  ["v {obchodě|obchod|obchodem} {jsou|obchod|obchodem} {jablka|jablko|jablek} .", "In negozio ci sono le mele.", "У магазині є яблука.", "There are apples in the shop."],
  ["my {teď|čte|čtou} {čteme|čtete|čtou} {knihu|kniha|knihou} .", "Adesso leggiamo un libro.", "Ми зараз читаємо книжку.", "We are reading a book now."],
  ["on {mluví|mluvím|mluvit} {o|mluví|mluvit} {filmu|film|filmem} .", "Lui parla del film.", "Він говорить про фільм.", "He is talking about the film."],
  ["Petr {a|jdeme|jdou} {já|jdu|jde} {jdeme|jde|jdou} {do|jdeme|jít} {školy|školu|škole} .", "Petr e io andiamo a scuola.", "Петро і я йдемо до школи.", "Petr and I are going to school."],
  ["ptám {se|si|sebe} {na|do|ptám} {nový|ptám|ptát} {film|filmu|filmem} .", "Chiedo del nuovo film.", "Я питаю про новий фільм.", "I'm asking about the new film."],
  ["já {jsem|jsi|je} {byl|být|bude} {včera|byl|jsi} {v|byl|jsem} {restauraci|restaurace|restaurací} {s|restaurace|byl} {kamarádkou|kamarád|kamarádky} .", "Ieri ero al ristorante con un'amica.", "Учора я був у ресторані з подругою.", "Yesterday I was at a restaurant with a friend."],
  ["táta {čte|čtou|číst} {noviny|novin|novinám} {každý|noviny|čte} {večer|večera|večeru} .", "Il papà legge il giornale ogni sera.", "Тато читає газету щовечора.", "Dad reads the newspaper every evening."]
];

/* English */
TR.en = {
  "„{w}“ qui non ha senso": "“{w}” makes no sense here",
  "Gioca con le categorie": "Play with categories",
  "Gioca con le frasi": "Play with sentences",
  "Con le frasi le parole arrivano a gruppi. Taglia quella che continua bene la frase: deve andare d’accordo con le parole che hai già scelto. Se ce ne sono due giuste, scegli tu. Una frase senza errori ti ridà un cuore.": "With sentences, words fly in a few at a time. Cut the one that correctly continues the sentence: it must agree with the words you have already chosen. If two are right, you choose. A sentence with no mistakes gives you a heart back.",
  "Record con le categorie: {n}": "Best with categories: {n}",
  "Record con le frasi: {n}": "Best with sentences: {n}",
  "← Menu": "← Menu",
  "Vite": "Lives",
  "Punti": "Points",
  "Livello": "Level",
  "Pausa": "Pause",
  "Taglia solo:": "Slice only:",
  "Taglia le parole giuste": "Slice the right words",
  "In alto vedi una categoria. Con un tratto del dito o del mouse taglia solo le parole che ne fanno parte. Hai cinque cuori: ne perdi uno se tagli una parola sbagliata o se una parola giusta cade giù senza che tu la tagli. Riprendi un cuore quando sali di livello, con 8 parole giuste di fila, con tre parole in un solo tratto e tagliando una bolla d’oro giusta. Quando i cuori finiscono hai una seconda possibilità: una domanda sul tuo ultimo errore.": "The category is shown at the top. With a stroke of your finger or mouse, cut only the words that belong to it. You have five hearts: you lose one if you cut a wrong word or if a right word falls down without being cut. You get a heart back when you reach a new level, with 8 right words in a row, with three words in one stroke and by cutting a right golden bubble. When the hearts run out you get a second chance: a question about your last mistake.",
  "Frasi: componi la frase parola per parola": "Sentences: build the sentence word by word",
  "Le parole arrivano a gruppi. Taglia quella che continua bene la frase: deve andare d’accordo con le parole che hai già scelto. Se ce ne sono due giuste, scegli tu.": "Words fly in a few at a time. Cut the one that correctly continues the sentence: it must agree with the words you have already chosen. If two are right, you choose.",
  "„{w}“ non va con „{p}“": "“{w}” doesn’t go with “{p}”",
  "Qui andava: {w}": "This was right here: {w}",
  "Frase completa! +{n}": "Sentence complete! +{n}",
  "Ultimo cuore!": "Last heart!",
  "{n} di fila ♥": "{n} in a row ♥",
  "senza errori ♥": "no mistakes ♥",
  "Seconda possibilità": "Second chance",
  "Rispondi giusto e riparti con un cuore.": "Answer correctly and play on with one heart.",
  "In quale categoria va?": "Which category does it belong to?",
  "Come continua la frase?": "How does the sentence go on?",
  "Si riparte!": "Back in the game!",
  "Hai finito i cuori.": "You ran out of hearts.",
  "Prossimo livello": "Next level",
  "grande": "big",
  "piccolo": "small",
  "lungo": "long",
  "corto": "short",
  "alto": "tall, high",
  "basso": "low, short",
  "largo": "wide",
  "stretto": "narrow",
  "pesante": "heavy",
  "leggero": "light",
  "nuovo": "new",
  "vecchio": "old",
  "veloce": "fast",
  "lento": "slow",
  "caro": "expensive",
  "economico": "cheap",
  "pulito": "clean",
  "sporco": "dirty",
  "caldo, bollente": "hot",
  "freddo": "cold",
  "morbido": "soft",
  "duro": "hard",
  "dolce": "sweet",
  "salato": "salty",
  "acido, aspro": "sour",
  "amaro": "bitter",
  "piccante": "spicy",
  "fresco": "fresh",
  "maturo": "ripe",
  "marcio": "rotten",
  "croccante": "crunchy",
  "succoso": "juicy",
  "grasso, unto": "fatty, greasy",
  "gustoso": "tasty",
  "Categorie": "Categories",
  "Mostra la traduzione nelle bolle": "Show the translation in the bubbles",
  "Gioca": "Play",
  "Le bolle restano sospese.": "The bubbles stay in the air.",
  "Riprendi": "Resume",
  "Termina partita": "End game",
  "punti": "points",
  "livello": "level",
  "parole giuste": "right words",
  "Gioca ancora": "Play again",
  "Cambia impostazioni": "Change settings",
  "P mette in pausa.": "P pauses the game.",
  "Tieni premuto il mouse e passa sopra una parola per tagliarla. P mette in pausa.": "Hold the mouse button and drag across a word to slice it. P pauses the game.",
  "Passa il dito sopra una parola per tagliarla.": "Swipe your finger across a word to slice it.",
  "Taglia la parola che manca:": "Slice the missing word:",
  "Categoria: {c}": "Category: {c}",
  "Non è di questa categoria": "Not in this category",
  "Ti è sfuggita": "You missed it",
  "doppio +20": "double +20",
  "tris ♥": "triple ♥",
  "Livello {n}": "Level {n}",
  "Livello {n}: {c}": "Level {n}: {c}",
  "Nuovo record!": "New record!",
  "Partita finita": "Game over",
  "Record con queste categorie: {n}": "Best with these categories: {n}",
  "Tutte, cambiano a ogni livello": "All, they change at every level",
  "canederlo": "dumpling",
  "dolce, crostata": "cake, tart",
  "scarpe": "shoes",
  "capelli": "hair",
  "mano, braccio": "hand, arm",
  "gamba, piede": "leg, foot",
  "pollice": "thumb",
  "nipote (maschio)": "grandson, nephew",
  "nipote (femmina)": "granddaughter, niece",
  "porta": "door",
  "frigorifero": "fridge",
  "coperta": "blanket",
  "pompiere": "firefighter",
  "avvocato": "lawyer",
  "programmatore": "programmer",
  "caffetteria": "café",
  "beige": "beige",
  "dorato": "golden",
  "argentato": "silver",
  "zero": "zero",
  "undici": "eleven",
  "automobile": "car",
  "camion": "lorry",
  "sci (sport)": "skiing",
  "corsa": "running",
  "ciclismo": "cycling",
  "pallamano": "handball",
  "atletica": "athletics",
  "ginnastica": "gymnastics",
  "canottaggio": "rowing",
  "pattinaggio": "skating",
  "judo": "judo",
  "gomma": "rubber",
  "cartella": "school bag",
  "gesso": "chalk",
  "banco": "school desk",
  "intervallo": "break",
  "voto": "mark (at school)",
  "fisarmonica": "accordion",
  "organo": "organ",
  "clarinetto": "clarinet",
  "violoncello": "cello",
  "piatti": "cymbals",
  "contrabbasso": "double bass",
  "ciotola": "bowl",
  "mestolo": "ladle",
  "grattugia": "grater",
  "tagliere": "chopping board",
  "carino, gentile": "nice, kind",
  "vigliacco": "coward",
  "modesto": "modest",
  "Cechia": "Czechia",
  "Slovacchia": "Slovakia",
  "Germania": "Germany",
  "Austria": "Austria",
  "Polonia": "Poland",
  "Italia": "Italy",
  "Francia": "France",
  "Spagna": "Spain",
  "Ucraina": "Ukraine",
  "Ungheria": "Hungary",
  "Grecia": "Greece",
  "Croazia": "Croatia",
  "Svezia": "Sweden",
  "Norvegia": "Norway",
  "Giappone": "Japan",
  "Cina": "China",
  "Inghilterra": "England",
  "Portogallo": "Portugal",
  "pane": "bread",
  "burro": "butter",
  "formaggio": "cheese",
  "prosciutto": "ham",
  "minestra": "soup",
  "riso": "rice",
  "pasta": "pasta",
  "mela": "apple",
  "pera": "pear",
  "banana": "banana",
  "fragola": "strawberry",
  "carota": "carrot",
  "cipolla": "onion",
  "pomodoro": "tomato",
  "cetriolo": "cucumber",
  "uovo": "egg",
  "latte": "milk",
  "caffè": "coffee",
  "tè": "tea",
  "birra": "beer",
  "vino": "wine",
  "gelato": "ice cream",
  "cane": "dog",
  "gatto": "cat",
  "cavallo": "horse",
  "mucca": "cow",
  "maiale": "pig",
  "pecora": "sheep",
  "capra": "goat",
  "gallina": "hen",
  "anatra": "duck",
  "pesce": "fish",
  "coniglio": "rabbit",
  "topo": "mouse",
  "volpe": "fox",
  "orso": "bear",
  "lupo": "wolf",
  "lepre": "hare",
  "cervo": "deer",
  "riccio": "hedgehog",
  "scimmia": "monkey",
  "elefante": "elephant",
  "leone": "lion",
  "tigre": "tiger",
  "rana": "frog",
  "serpente": "snake",
  "uccello": "bird",
  "ape": "bee",
  "farfalla": "butterfly",
  "camicia": "shirt",
  "maglietta": "T-shirt",
  "maglione": "jumper",
  "giacca": "jacket",
  "cappotto": "coat",
  "pantaloni": "trousers",
  "gonna": "skirt",
  "vestito": "dress",
  "calzini": "socks",
  "berretto": "cap",
  "cappello": "hat",
  "sciarpa": "scarf",
  "guanto": "glove",
  "cintura": "belt",
  "cravatta": "tie",
  "pigiama": "pyjamas",
  "costume da bagno": "swimsuit",
  "testa": "head",
  "occhio": "eye",
  "orecchio": "ear",
  "naso": "nose",
  "bocca": "mouth",
  "dente": "tooth",
  "collo": "neck",
  "spalla": "shoulder",
  "dito": "finger",
  "pancia": "belly",
  "schiena": "back",
  "ginocchio": "knee",
  "cuore": "heart",
  "pelle": "skin, leather",
  "madre": "mother",
  "padre": "father",
  "figlio": "son",
  "figlia": "daughter",
  "fratello": "brother",
  "sorella": "sister",
  "nonna": "grandmother",
  "nonno": "grandfather",
  "zio": "uncle",
  "zia": "aunt",
  "marito": "husband",
  "moglie": "wife",
  "cugino": "cousin (male)",
  "cugina": "cousin (female)",
  "bambino": "child",
  "genitori": "parents",
  "tavolo": "table",
  "sedia": "chair",
  "letto": "bed",
  "armadio": "wardrobe",
  "lampada": "lamp",
  "poltrona": "armchair",
  "divano": "sofa",
  "tappeto": "carpet",
  "finestra": "window",
  "specchio": "mirror",
  "fornello": "cooker",
  "lavatrice": "washing machine",
  "vasca": "bathtub",
  "doccia": "shower",
  "lavandino": "washbasin",
  "cuscino": "pillow",
  "chiave": "key",
  "insegnante": "teacher",
  "medico": "doctor",
  "commesso": "shop assistant",
  "cuoco": "cook",
  "cameriere": "waiter",
  "autista": "driver",
  "poliziotto": "police officer",
  "muratore": "bricklayer",
  "fornaio": "baker",
  "macellaio": "butcher",
  "giornalista": "journalist",
  "attore": "actor",
  "cantante": "singer",
  "pittore": "painter",
  "ingegnere": "engineer",
  "albero": "tree",
  "fiore": "flower",
  "erba": "grass",
  "bosco": "forest",
  "fiume": "river",
  "lago": "lake",
  "mare": "sea",
  "montagna": "mountain",
  "collina": "hill",
  "prato": "meadow",
  "sole": "sun",
  "luna": "moon",
  "stella": "star",
  "nuvola": "cloud",
  "pioggia": "rain",
  "neve": "snow",
  "vento": "wind",
  "pietra": "stone",
  "sabbia": "sand",
  "isola": "island",
  "via": "street",
  "piazza": "square",
  "ponte": "bridge",
  "stazione": "railway station",
  "aeroporto": "airport",
  "banca": "bank",
  "ufficio postale": "post office",
  "ospedale": "hospital",
  "scuola": "school",
  "chiesa": "church",
  "teatro": "theatre",
  "cinema": "cinema",
  "museo": "museum",
  "negozio": "shop",
  "ristorante": "restaurant",
  "hotel": "hotel",
  "parco": "park",
  "biblioteca": "library",
  "fermata": "stop (bus, tram)",
  "rosso": "red",
  "blu": "blue",
  "verde": "green",
  "giallo": "yellow",
  "nero": "black",
  "bianco": "white",
  "grigio": "grey",
  "marrone": "brown",
  "rosa": "pink",
  "arancione": "orange (colour)",
  "viola": "purple",
  "uno": "one",
  "due": "two",
  "tre": "three",
  "quattro": "four",
  "cinque": "five",
  "sei": "six",
  "sette": "seven",
  "otto": "eight",
  "nove": "nine",
  "dieci": "ten",
  "dodici": "twelve",
  "venti": "twenty",
  "trenta": "thirty",
  "cento": "hundred",
  "mille": "thousand",
  "milione": "million",
  "lunedì": "Monday",
  "martedì": "Tuesday",
  "mercoledì": "Wednesday",
  "giovedì": "Thursday",
  "venerdì": "Friday",
  "sabato": "Saturday",
  "domenica": "Sunday",
  "gennaio": "January",
  "febbraio": "February",
  "marzo": "March",
  "aprile": "April",
  "maggio": "May",
  "giugno": "June",
  "luglio": "July",
  "agosto": "August",
  "settembre": "September",
  "ottobre": "October",
  "novembre": "November",
  "dicembre": "December",
  "primavera": "spring",
  "estate": "summer",
  "autunno": "autumn",
  "inverno": "winter",
  "autobus": "bus",
  "treno": "train",
  "aereo": "plane",
  "nave": "ship",
  "bicicletta": "bicycle",
  "moto": "motorbike",
  "metropolitana": "underground (metro)",
  "taxi": "taxi",
  "filobus": "trolleybus",
  "elicottero": "helicopter",
  "razzo": "rocket",
  "monopattino": "scooter",
  "funivia": "cable car",
  "tram": "tram",
  "calcio": "football",
  "hockey": "hockey",
  "tennis": "tennis",
  "nuoto": "swimming",
  "golf": "golf",
  "pallavolo": "volleyball",
  "pallacanestro": "basketball",
  "pugilato": "boxing",
  "scacchi": "chess",
  "quaderno": "exercise book",
  "libro di testo": "textbook",
  "matita": "pencil",
  "penna": "pen",
  "righello": "ruler",
  "astuccio": "pencil case",
  "lavagna": "blackboard",
  "classe": "class",
  "orario": "timetable",
  "compito": "task, homework",
  "esame": "exam",
  "alunno": "pupil",
  "chitarra": "guitar",
  "violino": "violin",
  "pianoforte": "piano",
  "tamburo": "drum",
  "flauto": "flute",
  "tromba": "trumpet",
  "sassofono": "saxophone",
  "arpa": "harp",
  "tazza": "mug",
  "piatto": "plate",
  "cucchiaio": "spoon",
  "forchetta": "fork",
  "coltello": "knife",
  "pentola": "pot",
  "padella": "frying pan",
  "bicchiere": "glass",
  "bollitore": "kettle",
  "tovagliolo": "napkin",
  "allegro": "cheerful",
  "triste": "sad",
  "buono, gentile": "kind, good",
  "cattivo": "bad, evil",
  "pigro": "lazy",
  "diligente": "hard-working",
  "intelligente": "clever",
  "stupido": "stupid",
  "severo": "strict",
  "calmo": "calm",
  "nervoso": "nervous",
  "sincero": "sincere",
  "generoso": "generous",
  "avaro": "stingy",
  "coraggioso": "brave"
};
