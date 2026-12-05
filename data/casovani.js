'use strict';

/* Testi e contenuti del gioco. */
const TEXT = {
  it: {
    menu: 'Menu', heading: 'Coniuga il verbo in tempo', points: 'Punti', streak: 'Serie',
    lead: 'Scegli la forma giusta del presente. Hai 45 secondi: ogni risposta giusta ne aggiunge un po’, ogni errore ne toglie 3.',
    groupsLegend: 'Verbi da allenare',
    play: 'Gioca', next: 'Avanti', again: 'Gioca ancora', settings: 'Cambia impostazioni',
    correct: 'giuste', bestStreak: 'serie migliore', pickGroup: 'Scegli almeno un gruppo.',
    right: 'Giusto', wrong: 'La forma giusta è', skipHint: 'Tocca la forma giusta.',
    over: 'Tempo scaduto', record: 'Nuovo record!', best: 'Record con queste impostazioni:',
    missed: 'Da ripassare', groups: { am: 'Tipo dělám', im: 'Tipo mluvím', u: 'Tipo píšu', irr: 'Irregolari' },
    rules: {
      am: 'Tipo -at: já -ám, ty -áš, on -á, my -áme, vy -áte, oni -ají.',
      im: 'Tipo -it/-et: já -ím, ty -íš, on -í, my -íme, vy -íte, oni -í.',
      u: 'Tipo -u: já -u, ty -eš, on -e, my -eme, vy -ete, oni -ou.',
      irr: 'Verbo irregolare: va imparato a memoria.'
    }
  },
  cs: {
    menu: 'Menu', heading: 'Časuj sloveso včas', points: 'Body', streak: 'Série',
    lead: 'Vyber správný tvar přítomného času. Máš 45 sekund: každá správná odpověď trochu přidá, každá chyba 3 ubere.',
    groupsLegend: 'Slovesa k procvičení',
    play: 'Hrát', next: 'Dál', again: 'Hrát znovu', settings: 'Změnit nastavení',
    correct: 'správně', bestStreak: 'nejlepší série', pickGroup: 'Vyber aspoň jednu skupinu.',
    right: 'Správně', wrong: 'Správný tvar je', skipHint: 'Klepni na správný tvar.',
    over: 'Čas vypršel', record: 'Nový rekord!', best: 'Rekord s tímto nastavením:',
    missed: 'Zopakuj si', groups: { am: 'Typ dělám', im: 'Typ mluvím', u: 'Typ píšu', irr: 'Nepravidelná' },
    rules: {
      am: 'Typ -at: já -ám, ty -áš, on -á, my -áme, vy -áte, oni -ají.',
      im: 'Typ -it/-et: já -ím, ty -íš, on -í, my -íme, vy -íte, oni -í.',
      u: 'Typ -u: já -u, ty -eš, on -e, my -eme, vy -ete, oni -ou.',
      irr: 'Nepravidelné sloveso: je třeba se ho naučit nazpaměť.'
    }
  },
  uk: {
    menu: 'Меню', heading: 'Дієвідмінюй дієслово вчасно', points: 'Бали', streak: 'Серія',
    lead: 'Вибери правильну форму теперішнього часу. У тебе 45 секунд: кожна правильна відповідь трохи додає, кожна помилка забирає 3.',
    groupsLegend: 'Дієслова для тренування',
    play: 'Грати', next: 'Далі', again: 'Грати ще', settings: 'Змінити налаштування',
    correct: 'правильно', bestStreak: 'найкраща серія', pickGroup: 'Вибери хоча б одну групу.',
    right: 'Правильно', wrong: 'Правильна форма:', skipHint: 'Торкнися правильної форми.',
    over: 'Час вийшов', record: 'Новий рекорд!', best: 'Рекорд із цими налаштуваннями:',
    missed: 'Варто повторити', groups: { am: 'Тип dělám', im: 'Тип mluvím', u: 'Тип píšu', irr: 'Неправильні' },
    rules: {
      am: 'Тип -at: já -ám, ty -áš, on -á, my -áme, vy -áte, oni -ají.',
      im: 'Тип -it/-et: já -ím, ty -íš, on -í, my -íme, vy -íte, oni -í.',
      u: 'Тип -u: já -u, ty -eš, on -e, my -eme, vy -ete, oni -ou.',
      irr: 'Неправильне дієслово: його треба запам’ятати.'
    }
  }
};

Object.assign(TEXT.it, {
  levelLegend: 'Livello',
  levels: { 1: 'Semplice: 4 risposte', 2: 'Medio: 6 risposte', 3: 'Difficile: 8 risposte' },
  why: {
    person: '«{x}» è la forma di «{p}».',
    past: '«{x}» è il passato: qui serve il presente.',
    future: '«{x}» è il futuro: qui serve il presente.',
    inf: '«{x}» è l’infinito: il verbo va coniugato.',
    length: 'In «{x}» una vocale ha la lunghezza sbagliata.',
    e: 'In «{x}» e ed ě sono scambiate.',
    iy: 'In «{x}» i e y sono scambiate.',
    hacek: 'In «{x}» il segno ˇ è sbagliato.',
    ring: 'In «{x}» ú e ů sono scambiate: in mezzo alla parola si scrive ů.',
    j: 'In «{x}» manca la j: si scrive anche se non si sente.',
    ending: '«{x}» ha la desinenza di un altro gruppo di verbi.',
    invented: '«{x}» non esiste: questo verbo è irregolare.',
    talk: '«{x}» si sente nel parlato, ma la forma corretta è un’altra.',
    other: '«{x}» è una forma di {v}, un altro verbo.'
  }
});

Object.assign(TEXT.cs, {
  levelLegend: 'Úroveň',
  levels: { 1: 'Lehká: 4 odpovědi', 2: 'Střední: 6 odpovědí', 3: 'Těžká: 8 odpovědí' },
  why: {
    person: '„{x}“ je tvar pro „{p}“.',
    past: '„{x}“ je minulý čas, tady je potřeba přítomný.',
    future: '„{x}“ je budoucí čas, tady je potřeba přítomný.',
    inf: '„{x}“ je infinitiv: sloveso je třeba časovat.',
    length: 'Ve tvaru „{x}“ je špatná délka samohlásky.',
    e: 'Ve tvaru „{x}“ jsou zaměněná e a ě.',
    iy: 'Ve tvaru „{x}“ jsou zaměněná i a y.',
    hacek: 'Ve tvaru „{x}“ je špatně háček.',
    ring: 'Ve tvaru „{x}“ jsou zaměněná ú a ů: uvnitř slova se píše ů.',
    j: 'Ve tvaru „{x}“ chybí j: píše se, i když ho není slyšet.',
    ending: '„{x}“ má koncovku jiné skupiny sloves.',
    invented: '„{x}“ neexistuje: toto sloveso je nepravidelné.',
    talk: '„{x}“ se říká v hovorové řeči, ale spisovný tvar je jiný.',
    other: '„{x}“ je tvar jiného slovesa: {v}.'
  }
});

Object.assign(TEXT.uk, {
  levelLegend: 'Рівень',
  levels: { 1: 'Легкий: 4 відповіді', 2: 'Середній: 6 відповідей', 3: 'Складний: 8 відповідей' },
  why: {
    person: '«{x}» це форма для «{p}».',
    past: '«{x}» це минулий час, а тут потрібен теперішній.',
    future: '«{x}» це майбутній час, а тут потрібен теперішній.',
    inf: '«{x}» це інфінітив: дієслово треба відмінювати.',
    length: 'У «{x}» неправильна довжина голосного.',
    e: 'У «{x}» переплутано e та ě.',
    iy: 'У «{x}» переплутано i та y.',
    hacek: 'У «{x}» неправильний знак ˇ.',
    ring: 'У «{x}» переплутано ú та ů: усередині слова пишуть ů.',
    j: 'У «{x}» бракує j: її пишуть, хоч і не чути.',
    ending: '«{x}» має закінчення іншої групи дієслів.',
    invented: '«{x}» не існує: це дієслово неправильне.',
    talk: '«{x}» чути в розмовній мові, але правильна форма інша.',
    other: '«{x}» це форма іншого дієслова: {v}.'
  }
});

Object.assign(TEXT, {
  en: {
    menu: 'Menu', heading: 'Conjugate the verb in time', points: 'Points', streak: 'Streak',
    lead: 'Choose the right present-tense form. You have 45 seconds: each right answer adds a little, each mistake takes away 3.',
    groupsLegend: 'Verbs to practise',
    play: 'Play', next: 'Next', again: 'Play again', settings: 'Change settings',
    correct: 'correct', bestStreak: 'best streak', pickGroup: 'Choose at least one group.',
    right: 'Correct', wrong: 'The right form is', skipHint: 'Tap the right form.',
    over: 'Time’s up', record: 'New record!', best: 'Best with these settings:',
    missed: 'To review', groups: { am: 'Type dělám', im: 'Type mluvím', u: 'Type píšu', irr: 'Irregular' },
    rules: {
      am: 'Type -at: já -ám, ty -áš, on -á, my -áme, vy -áte, oni -ají.',
      im: 'Type -it/-et: já -ím, ty -íš, on -í, my -íme, vy -íte, oni -í.',
      u: 'Type -u: já -u, ty -eš, on -e, my -eme, vy -ete, oni -ou.',
      irr: 'Irregular verb: it has to be learned by heart.'
    },
    levelLegend: 'Level',
    levels: { 1: 'Easy: 4 answers', 2: 'Medium: 6 answers', 3: 'Hard: 8 answers' },
    why: {
      person: '«{x}» is the form for «{p}».',
      past: '«{x}» is the past tense: here you need the present.',
      future: '«{x}» is the future: here you need the present.',
      inf: '«{x}» is the infinitive: the verb has to be conjugated.',
      length: 'In «{x}» a vowel has the wrong length.',
      e: 'In «{x}» e and ě are swapped.',
      iy: 'In «{x}» i and y are swapped.',
      hacek: 'In «{x}» the ˇ is wrong.',
      ring: 'In «{x}» ú and ů are swapped: inside a word you write ů.',
      j: 'In «{x}» the j is missing: it is written even though you can’t hear it.',
      ending: '«{x}» has the ending of another group of verbs.',
      invented: '«{x}» doesn’t exist: this verb is irregular.',
      talk: '«{x}» is heard in speech, but the correct form is different.',
      other: '«{x}» is a form of {v}, a different verb.'
    }
  }
});

/* infinito|italiano|ucraino|sei forme|inglese. Le varianti accettate sono separate da "/". */
const VERBS = {
  am: `dělat|fare|робити|dělám děláš dělá děláme děláte dělají|to do, to make
znát|conoscere|знати|znám znáš zná známe znáte znají|to know (someone)
hledat|cercare|шукати|hledám hledáš hledá hledáme hledáte hledají|to look for
čekat|aspettare|чекати|čekám čekáš čeká čekáme čekáte čekají|to wait
dávat|dare|давати|dávám dáváš dává dáváme dáváte dávají|to give
mít|avere|мати|mám máš má máme máte mají|to have
obědvat|pranzare|обідати|obědvám obědváš obědvá obědváme obědváte obědvají|to have lunch
snídat|fare colazione|снідати|snídám snídáš snídá snídáme snídáte snídají|to have breakfast
poslouchat|ascoltare|слухати|poslouchám posloucháš poslouchá posloucháme posloucháte poslouchají|to listen
odpočívat|riposare|відпочивати|odpočívám odpočíváš odpočívá odpočíváme odpočíváte odpočívají|to rest
zpívat|cantare|співати|zpívám zpíváš zpívá zpíváme zpíváte zpívají|to sing
vstávat|alzarsi|вставати|vstávám vstáváš vstává vstáváme vstáváte vstávají|to get up
otevírat|aprire|відчиняти|otevírám otevíráš otevírá otevíráme otevíráte otevírají|to open
zavírat|chiudere|зачиняти|zavírám zavíráš zavírá zavíráme zavíráte zavírají|to close
prodávat|vendere|продавати|prodávám prodáváš prodává prodáváme prodáváte prodávají|to sell
zapomínat|dimenticare|забувати|zapomínám zapomínáš zapomíná zapomínáme zapomínáte zapomínají|to forget
volat|chiamare|дзвонити|volám voláš volá voláme voláte volají|to call
počítat|contare|рахувати|počítám počítáš počítá počítáme počítáte počítají|to count
říkat|dire|казати|říkám říkáš říká říkáme říkáte říkají|to say
běhat|correre (spesso)|бігати|běhám běháš běhá běháme běháte běhají|to run (often)
pomáhat|aiutare|допомагати|pomáhám pomáháš pomáhá pomáháme pomáháte pomáhají|to help
posílat|mandare|надсилати|posílám posíláš posílá posíláme posíláte posílají|to send
spěchat|avere fretta|поспішати|spěchám spěcháš spěchá spěcháme spěcháte spěchají|to hurry
padat|cadere|падати|padám padáš padá padáme padáte padají|to fall
létat|volare (spesso)|літати|létám létáš létá létáme létáte létají|to fly (often)
chytat|acchiappare|ловити|chytám chytáš chytá chytáme chytáte chytají|to catch
potkávat|incontrare|зустрічати|potkávám potkáváš potkává potkáváme potkáváte potkávají|to meet
dýchat|respirare|дихати|dýchám dýcháš dýchá dýcháme dýcháte dýchají|to breathe
nechávat|lasciare|залишати|nechávám necháváš nechává necháváme necháváte nechávají|to leave
doufat|sperare|сподіватися|doufám doufáš doufá doufáme doufáte doufají|to hope
kopat|scavare; calciare|копати|kopám kopáš kopá kopáme kopáte kopají|to dig; to kick
vítat|dare il benvenuto|вітати|vítám vítáš vítá vítáme vítáte vítají|to welcome
znamenat|significare|означати|znamenám znamenáš znamená znamenáme znamenáte znamenají|to mean
začínat|cominciare|починати|začínám začínáš začíná začínáme začínáte začínají|to begin`,
  im: `mluvit|parlare|говорити|mluvím mluvíš mluví mluvíme mluvíte mluví|to speak
bydlet|abitare|жити|bydlím bydlíš bydlí bydlíme bydlíte bydlí|to live (somewhere)
vidět|vedere|бачити|vidím vidíš vidí vidíme vidíte vidí|to see
učit|insegnare|вчити|učím učíš učí učíme učíte učí|to teach
vařit|cucinare|варити|vařím vaříš vaří vaříme vaříte vaří|to cook
platit|pagare|платити|platím platíš platí platíme platíte platí|to pay
myslet|pensare|думати|myslím myslíš myslí myslíme myslíte myslí/myslejí|to think
rozumět|capire|розуміти|rozumím rozumíš rozumí rozumíme rozumíte rozumí/rozumějí|to understand
umět|sapere fare|вміти|umím umíš umí umíme umíte umí/umějí|to know how to
spát|dormire|спати|spím spíš spí spíme spíte spí|to sleep
prosit|chiedere per favore|просити|prosím prosíš prosí prosíme prosíte prosí|to ask, to beg
nosit|portare (spesso)|носити|nosím nosíš nosí nosíme nosíte nosí|to carry (often)
vozit|trasportare (spesso)|возити|vozím vozíš vozí vozíme vozíte vozí|to transport (often)
kouřit|fumare|курити|kouřím kouříš kouří kouříme kouříte kouří|to smoke
slyšet|sentire|чути|slyším slyšíš slyší slyšíme slyšíte slyší|to hear
sedět|stare seduto|сидіти|sedím sedíš sedí sedíme sedíte sedí|to be sitting
ležet|stare sdraiato|лежати|ležím ležíš leží ležíme ležíte leží|to be lying
běžet|correre (ora)|бігти|běžím běžíš běží běžíme běžíte běží|to run (now)
letět|volare (ora)|летіти|letím letíš letí letíme letíte letí|to fly (now)
večeřet|cenare|вечеряти|večeřím večeříš večeří večeříme večeříte večeří|to have dinner
končit|finire|закінчувати|končím končíš končí končíme končíte končí|to finish
kreslit|disegnare|малювати|kreslím kreslíš kreslí kreslíme kreslíte kreslí|to draw
chodit|andare (spesso, a piedi)|ходити|chodím chodíš chodí chodíme chodíte chodí|to go (often, on foot)
jezdit|andare (spesso, con un mezzo)|їздити|jezdím jezdíš jezdí jezdíme jezdíte jezdí|to go (often, by vehicle)
věřit|credere|вірити|věřím věříš věří věříme věříte věří|to believe
stát|stare in piedi; costare|стояти; коштувати|stojím stojíš stojí stojíme stojíte stojí|to stand; to cost
držet|tenere|тримати|držím držíš drží držíme držíte drží|to hold
muset|dovere|мусити|musím musíš musí musíme musíte musí/musejí|must, to have to
uklízet|mettere in ordine|прибирати|uklízím uklízíš uklízí uklízíme uklízíte uklízí/uklízejí|to tidy up
vracet|restituire|повертати|vracím vracíš vrací vracíme vracíte vracejí/vrací|to give back
zkoušet|provare|пробувати|zkouším zkoušíš zkouší zkoušíme zkoušíte zkoušejí/zkouší|to try
slavit|festeggiare|святкувати|slavím slavíš slaví slavíme slavíte slaví|to celebrate
svítit|splendere, fare luce|світити|svítím svítíš svítí svítíme svítíte svítí|to shine
mlčet|tacere|мовчати|mlčím mlčíš mlčí mlčíme mlčíte mlčí|to be silent
křičet|gridare|кричати|křičím křičíš křičí křičíme křičíte křičí|to shout
radit|consigliare|радити|radím radíš radí radíme radíte radí|to advise
měnit|cambiare|міняти|měním měníš mění měníme měníte mění|to change
honit|rincorrere|ганяти|honím honíš honí honíme honíte honí|to chase
topit|riscaldare|опалювати|topím topíš topí topíme topíte topí|to heat
sázet|piantare|садити|sázím sázíš sází sázíme sázíte sázejí/sází|to plant
vyprávět|raccontare|розповідати|vyprávím vyprávíš vypráví vyprávíme vyprávíte vyprávějí/vypráví|to tell (a story)
trpět|soffrire|страждати|trpím trpíš trpí trpíme trpíte trpí|to suffer`,
  u: `psát|scrivere|писати|píšu/píši píšeš píše píšeme píšete píšou/píší|to write
číst|leggere|читати|čtu čteš čte čteme čtete čtou|to read
pít|bere|пити|piju/piji piješ pije pijeme pijete pijou/pijí|to drink
kupovat|comprare|купувати|kupuju/kupuji kupuješ kupuje kupujeme kupujete kupujou/kupují|to buy
pracovat|lavorare|працювати|pracuju/pracuji pracuješ pracuje pracujeme pracujete pracujou/pracují|to work
jet|andare (con un mezzo)|їхати|jedu jedeš jede jedeme jedete jedou|to go (by vehicle)
jít|andare (a piedi)|іти|jdu jdeš jde jdeme jdete jdou|to go (on foot)
hrát|giocare; suonare|грати|hraju/hraji hraješ hraje hrajeme hrajete hrajou/hrají|to play
chápat|capire|розуміти|chápu chápeš chápe chápeme chápete chápou|to understand, to grasp
plavat|nuotare|плавати|plavu plaveš plave plaveme plavete plavou|to swim
brát|prendere|брати|beru bereš bere bereme berete berou|to take
prát|lavare (i panni)|прати|peru pereš pere pereme perete perou|to wash (clothes)
nést|portare (ora)|нести|nesu neseš nese neseme nesete nesou|to carry (now)
vézt|trasportare (ora)|везти|vezu vezeš veze vezeme vezete vezou|to transport (now)
žít|vivere|жити|žiju/žiji žiješ žije žijeme žijete žijou/žijí|to live
mýt|lavare|мити|myju/myji myješ myje myjeme myjete myjou/myjí|to wash
šít|cucire|шити|šiju/šiji šiješ šije šijeme šijete šijou/šijí|to sew
lhát|mentire|брехати|lžu lžeš lže lžeme lžete lžou|to lie (tell lies)
zvát|invitare|запрошувати|zvu zveš zve zveme zvete zvou|to invite
cestovat|viaggiare|подорожувати|cestuju/cestuji cestuješ cestuje cestujeme cestujete cestujou/cestují|to travel
studovat|studiare|навчатися|studuju/studuji studuješ studuje studujeme studujete studujou/studují|to study
potřebovat|aver bisogno|потребувати|potřebuju/potřebuji potřebuješ potřebuje potřebujeme potřebujete potřebujou/potřebují|to need
milovat|amare|любити|miluju/miluji miluješ miluje milujeme milujete milujou/milují|to love
tancovat|ballare|танцювати|tancuju/tancuji tancuješ tancuje tancujeme tancujete tancujou/tancují|to dance
ukazovat|mostrare|показувати|ukazuju/ukazuji ukazuješ ukazuje ukazujeme ukazujete ukazujou/ukazují|to show
malovat|dipingere|малювати фарбами|maluju/maluji maluješ maluje malujeme malujete malujou/malují|to paint
opravovat|riparare, correggere|ремонтувати, виправляти|opravuju/opravuji opravuješ opravuje opravujeme opravujete opravujou/opravují|to repair, to correct
telefonovat|telefonare|телефонувати|telefonuju/telefonuji telefonuješ telefonuje telefonujeme telefonujete telefonujou/telefonují|to phone
fotografovat|fotografare|фотографувати|fotografuju/fotografuji fotografuješ fotografuje fotografujeme fotografujete fotografujou/fotografují|to take photos
nakupovat|fare la spesa|робити покупки|nakupuju/nakupuji nakupuješ nakupuje nakupujeme nakupujete nakupujou/nakupují|to go shopping
plakat|piangere|плакати|pláču pláčeš pláče pláčeme pláčete pláčou|to cry
česat|pettinare|чесати|češu češeš češe češeme češete češou|to comb
mazat|spalmare; cancellare|мазати|mažu mažeš maže mažeme mažete mažou|to spread; to delete
péct|cuocere al forno|пекти|peču pečeš peče pečeme pečete pečou|to bake
téct|scorrere|текти|teču tečeš teče tečeme tečete tečou|to flow
růst|crescere|рости|rostu rosteš roste rosteme rostete rostou|to grow
bít|picchiare|бити|biju/biji biješ bije bijeme bijete bijou/bijí|to beat
krýt|coprire|крити|kryju/kryji kryješ kryje kryjeme kryjete kryjou/kryjí|to cover`,
  irr: `být|essere|бути|jsem jsi je jsme jste jsou|to be
chtít|volere|хотіти|chci chceš chce chceme chcete chtějí|to want
moct|potere|могти|můžu/mohu můžeš může můžeme můžete můžou/mohou|can, to be able to
jíst|mangiare|їсти|jím jíš jí jíme jíte jedí|to eat
vědět|sapere|знати|vím víš ví víme víte vědí|to know (a fact)`
};

