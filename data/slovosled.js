'use strict';

/* Testi e contenuti del gioco. */
const TR = {
 "cs": {
  "← Menu": "← Menu",
  "Punti": "Body",
  "Rimetti in ordine la frase": "Seřaď slova ve větě",
  "In ceco l'ordine è abbastanza libero, ma le paroline come <i>jsem, se, si, mi, ho</i> hanno un posto fisso.": "Slovosled je v češtině docela volný, ale slovíčka jako <i>jsem, se, si, mi, ho</i> mají pevné místo.",
  "<b>La regola:</b> queste paroline stanno al secondo posto, subito dopo il primo elemento della frase, in questo ordine: <b>jsem/bych → se/si → mi/ti/mu → mě/ho/to</b>": "<b>Pravidlo:</b> tato slovíčka stojí na druhém místě, hned za prvním větným členem, v tomto pořadí: <b>jsem/bych → se/si → mi/ti/mu → mě/ho/to</b>",
  "Difficoltà": "Obtížnost",
  "Facile": "Lehká",
  "Medio": "Střední",
  "Difficile": "Těžká",
  "Tutte": "Všechny",
  "Evidenzia le paroline in giallo": "Zvýraznit slovíčka žlutě",
  "Gioca": "Hrát",
  "Come si dice in ceco?": "Slož ze slov správnou větu.",
  "Svuota": "Vyprázdnit",
  "Controlla": "Zkontrolovat",
  "punti": "body",
  "al primo colpo": "napoprvé",
  "frasi": "věty",
  "Gioca ancora": "Hrát znovu",
  "Ripassa solo gli errori": "Procvičit jen chyby",
  "Cambia impostazioni": "Změnit nastavení",
  "\"{w}\"": "„{w}“",
  "e": "a",
  "{w} non può aprire la frase: serve prima un altro elemento.": "{w} nemůže stát na začátku věty: nejdřív musí být jiný větný člen.",
  "Nelle domande con {w} questa parola viene per prima.": "V otázkách s {w} stojí toto slovo na prvním místě.",
  "La frase deve iniziare con {w}.": "Věta musí začínat takto: {w}.",
  "{l} va subito dopo {w}, al secondo posto.": "{l} patří hned za {w}, na druhé místo.",
  "{l} vanno subito dopo {w}, al secondo posto.": "{l} patří hned za {w}, na druhé místo.",
  "Ordine sbagliato fra le paroline: deve essere {c}.": "Špatné pořadí slovíček: má být {c}.",
  "Qui le altre parole hanno un ordine preciso.": "Tady mají i ostatní slova přesné pořadí.",
  "Nella frase secondaria {c} viene subito dopo la congiunzione.": "Ve vedlejší větě stojí {c} hned za spojkou.",
  "Nella domanda {c} viene subito dopo la parola interrogativa.": "V otázce stojí {c} hned za tázacím slovem.",
  "{w} vuol dire jsi + {r}: la forma corta si usa sempre al posto di «jsi {r}».": "{w} znamená jsi + {r}: krátký tvar se používá místo „jsi {r}“.",
  "{w} è un elemento solo, anche se ha più parole:": "{w} je jeden větný člen, i když má víc slov:",
  "{c} stanno al secondo posto, in quest'ordine.": "{c} stojí na druhém místě, v tomto pořadí.",
  "{c} sta al secondo posto, subito dopo il primo elemento.": "{c} stojí na druhém místě, hned za prvním větným členem.",
  "Trascina qui le parole, o toccale": "Přetáhni sem slova, nebo na ně klikni",
  "Va bene così. Ordine più neutro: {s}": "Takhle je to dobře. Nejneutrálnější pořadí: {s}",
  "Giusto!": "Správně!",
  "Non ancora": "Ještě ne",
  "Sposta le parole e riprova.": "Přesuň slova a zkus to znovu.",
  "Ecco la frase giusta": "Tady je správná věta",
  "Vedi risultato": "Zobrazit výsledek",
  "Avanti": "Dál",
  "Record a questa difficoltà: {n}": "Rekord v této obtížnosti: {n}",
  "Ripasso: il punteggio non conta per il record.": "Opakování: skóre se do rekordu nepočítá.",
  "Nuovo record!": "Nový rekord!",
  "Partita finita": "Konec hry",
  "Tutto giusto!": "Všechno správně!"
 },
 "uk": {
  "← Menu": "← Меню",
  "Punti": "Бали",
  "Rimetti in ordine la frase": "Розстав слова в реченні",
  "In ceco l'ordine è abbastanza libero, ma le paroline come <i>jsem, se, si, mi, ho</i> hanno un posto fisso.": "Порядок слів у чеській досить вільний, але слівця на кшталт <i>jsem, se, si, mi, ho</i> мають стале місце.",
  "<b>La regola:</b> queste paroline stanno al secondo posto, subito dopo il primo elemento della frase, in questo ordine: <b>jsem/bych → se/si → mi/ti/mu → mě/ho/to</b>": "<b>Правило:</b> ці слівця стоять на другому місці, одразу після першого елемента речення, у такому порядку: <b>jsem/bych → se/si → mi/ti/mu → mě/ho/to</b>",
  "Difficoltà": "Складність",
  "Facile": "Легка",
  "Medio": "Середня",
  "Difficile": "Важка",
  "Tutte": "Усі",
  "Evidenzia le paroline in giallo": "Виділяти слівця жовтим",
  "Gioca": "Грати",
  "Come si dice in ceco?": "Як це сказати чеською?",
  "Svuota": "Очистити",
  "Controlla": "Перевірити",
  "punti": "бали",
  "al primo colpo": "з першої спроби",
  "frasi": "речення",
  "Gioca ancora": "Грати ще",
  "Ripassa solo gli errori": "Повторити лише помилки",
  "Cambia impostazioni": "Змінити налаштування",
  "\"{w}\"": "«{w}»",
  "e": "і",
  "{w} non può aprire la frase: serve prima un altro elemento.": "{w} не може починати речення: спочатку потрібен інший елемент.",
  "Nelle domande con {w} questa parola viene per prima.": "У запитаннях із {w} це слово стоїть першим.",
  "La frase deve iniziare con {w}.": "Речення має починатися з {w}.",
  "{l} va subito dopo {w}, al secondo posto.": "{l} стоїть одразу після {w}, на другому місці.",
  "{l} vanno subito dopo {w}, al secondo posto.": "{l} стоять одразу після {w}, на другому місці.",
  "Ordine sbagliato fra le paroline: deve essere {c}.": "Неправильний порядок слівець: має бути {c}.",
  "Qui le altre parole hanno un ordine preciso.": "Тут інші слова теж мають точний порядок.",
  "Nella frase secondaria {c} viene subito dopo la congiunzione.": "У підрядному реченні {c} стоїть одразу після сполучника.",
  "Nella domanda {c} viene subito dopo la parola interrogativa.": "У запитанні {c} стоїть одразу після питального слова.",
  "{w} vuol dire jsi + {r}: la forma corta si usa sempre al posto di «jsi {r}».": "{w} означає jsi + {r}: коротку форму вживають замість «jsi {r}».",
  "Dove sei nato?": "Де ти народився?",
  "Come sei stato?": "Як ти поживав?",
  "Che cosa ti sei comprato?": "Що ти собі купив?",
  "Ieri sei tornato tardi.": "Учора ти повернувся пізно.",
  "Perché ti sei arrabbiato?": "Чому ти розсердився?",
  "Quando hai imparato il ceco?": "Коли ти вивчив чеську?",
  "Te lo sei comprato ieri?": "Ти купив собі це вчора?",
  "So che mi hai chiesto scusa.": "Я знаю, що ти в мене перепросив.",
  "Dimmi dove te lo sei comprato.": "Скажи мені, де ти це собі купив.",
  "Te lo sei messo in tasca?": "Ти поклав його собі в кишеню?",
  "Perché non gli hai chiesto scusa?": "Чому ти в нього не перепросив?",
  "{w} è un elemento solo, anche se ha più parole:": "{w} це один елемент, хоча має кілька слів:",
  "{c} stanno al secondo posto, in quest'ordine.": "{c} стоять на другому місці, у такому порядку.",
  "{c} sta al secondo posto, subito dopo il primo elemento.": "{c} стоїть на другому місці, одразу після першого елемента.",
  "Trascina qui le parole, o toccale": "Перетягни слова сюди або натисни на них",
  "Va bene così. Ordine più neutro: {s}": "Так теж правильно. Найбільш нейтральний порядок: {s}",
  "Giusto!": "Правильно!",
  "Non ancora": "Ще ні",
  "Sposta le parole e riprova.": "Перестав слова й спробуй ще раз.",
  "Ecco la frase giusta": "Ось правильне речення",
  "Vedi risultato": "Показати результат",
  "Avanti": "Далі",
  "Record a questa difficoltà: {n}": "Рекорд на цій складності: {n}",
  "Ripasso: il punteggio non conta per il record.": "Повторення: бали не враховуються в рекорд.",
  "Nuovo record!": "Новий рекорд!",
  "Partita finita": "Гру завершено",
  "Tutto giusto!": "Усе правильно!",
  "Mi chiamo Petr.": "Мене звати Петр.",
  "Studio il ceco.": "Я вчу чеську.",
  "Sto bene.": "У мене все добре.",
  "Non vedo l'ora del fine settimana.": "Я з нетерпінням чекаю на вихідні.",
  "Ci vediamo domani.": "Побачимося завтра.",
  "Di mattina faccio la doccia.": "Зранку я приймаю душ.",
  "Ieri ho lavorato.": "Учора я працювала.",
  "Ero a casa.": "Я був удома.",
  "Sono andato a casa.": "Я пішов додому.",
  "Il caffè l'ho bevuto.": "Каву я випила.",
  "Prendi un caffè?": "Вип’єш кави?",
  "Prendo una birra.": "Я візьму пиво.",
  "Petr si è comprato un'auto.": "Петр купив собі автомобіль.",
  "Mi fa male la testa.": "У мене болить голова.",
  "Ti chiamo stasera.": "Я подзвоню тобі ввечері.",
  "Dove sei stato?": "Де ти був?",
  "Come stai?": "Як справи?",
  "Come ti chiami?": "Як тебе звати?",
  "Praga mi piace.": "Мені подобається Прага.",
  "Quel film mi è piaciuto.": "Мені сподобався той фільм.",
  "Mia sorella si chiama Eva.": "Мою сестру звати Єва.",
  "Mia mamma mi ha dato un regalo.": "Моя мама дала мені подарунок.",
  "Petr mi ha comprato dei fiori.": "Петр купив мені квіти.",
  "Ieri mi sono comprato un libro nuovo.": "Учора я купив собі нову книгу.",
  "Stamattina mi sono svegliato tardi.": "Зранку я прокинувся пізно.",
  "D'estate facevamo il bagno in mare.": "Улітку ми купалися в морі.",
  "Non vedevamo l'ora delle vacanze.": "Ми з нетерпінням чекали на відпустку.",
  "Gli ho dato un regalo.": "Я дав йому подарунок.",
  "Ti ho scritto una lettera.": "Я написала тобі листа.",
  "L'ho visto ieri.": "Я бачив його вчора.",
  "Vorrei comprarmi un'auto.": "Я хотів би купити собі автомобіль.",
  "Prenderei volentieri un caffè.": "Я б залюбки випив кави.",
  "Prenderei una birra.": "Я б випив пива.",
  "Dove ci vediamo?": "Де зустрінемося?",
  "Perché non mi hai chiamato?": "Чому ти мені не подзвонив?",
  "Quando sei arrivata?": "Коли ти прийшла?",
  "Dove sei andato?": "Куди ти пішов?",
  "Che cosa ti ha detto?": "Що він тобі сказав?",
  "Gliel'ho detto.": "Я сказала йому це.",
  "Me lo sono comprato.": "Я купив це собі.",
  "Te l'ho mostrato.": "Я показала тобі його.",
  "Me lo sono comprato ieri.": "Я купив його собі вчора.",
  "Gliel'ho prestato ieri.": "Я позичив йому це вчора.",
  "Ce lo siamo comprato ieri.": "Ми купили це собі вчора.",
  "Ieri gli ho chiesto scusa.": "Учора я перепросив його.",
  "Me lo sono messo in borsa.": "Я поклала його собі в сумку.",
  "Vorrei dirti una cosa.": "Я хотіла б тобі дещо сказати.",
  "Penso che tu avessi ragione.": "Думаю, що ти мав рацію.",
  "So che studi il ceco.": "Я знаю, що ти вчиш чеську.",
  "Ha detto che mi chiamerà.": "Він сказав, що подзвонить мені.",
  "Non so dove ho lasciato le chiavi.": "Не знаю, де я залишив ключі.",
  "Non so come si chiama.": "Не знаю, як це називається.",
  "Sono stanca perché non ho dormito bene.": "Я втомлена, бо не виспалася.",
  "Ha chiesto se mi sono comprato il biglietto.": "Він запитав, чи я купив собі квиток.",
  "Verrò quando tornerò a casa.": "Я прийду, коли повернуся додому.",
  "Penso che mi piaccia.": "Думаю, що мені це подобається.",
  "Di mattina mi vesto.": "Уранці я одягаюся.",
  "La sera guardiamo un film.": "Увечері ми дивимося фільм.",
  "Oggi sono stanco.": "Сьогодні я втомлений.",
  "Sabato siamo stati al cinema.": "У суботу ми були в кіно.",
  "Dove siete stati?": "Де ви були?",
  "Come si chiama il tuo cane?": "Як звати твого пса?",
  "Domani mi compro una bici.": "Завтра я куплю собі велосипед.",
  "La domenica studio.": "У неділю я вчуся.",
  "Quando torni?": "Коли ти повернешся?",
  "Che cosa prendete?": "Що ви замовите?",
  "Mi piaci molto.": "Ти мені дуже подобаєшся.",
  "Ieri ho studiato tutto il giorno.": "Учора я вчився цілий день.",
  "La torta mi è venuta bene.": "Торт мені вдався.",
  "A Praga mi sono perso.": "У Празі я заблукав.",
  "Oggi non ho voglia di lavorare.": "Сьогодні мені не хочеться працювати.",
  "Dove l'hai comprato?": "Де ти це купив?",
  "Chi te l'ha detto?": "Хто тобі це сказав?",
  "La nonna mi ha fatto una torta.": "Бабуся спекла мені пиріг.",
  "L'anno scorso abbiamo traslocato.": "Торік ми переїхали.",
  "Come ti va?": "Як у тебе справи?",
  "Te l'ho già detto.": "Я тобі це вже казав.",
  "Ti è piaciuto?": "Тобі це сподобалося?",
  "Penso che ti piacerebbe.": "Думаю, що тобі це сподобалося б.",
  "Non so perché mi sia successo.": "Не знаю, чому це зі мною сталося.",
  "Ha detto che se lo comprerà.": "Вона сказала, що купить собі це.",
  "Te l'ho restituito ieri.": "Я повернув тобі його вчора.",
  "Gliel'ho mandato per posta.": "Я надіслала йому його поштою.",
  "Ha chiesto se gli hai chiesto scusa.": "Він запитав, чи ти перед ним вибачився.",
  "Ce lo siamo comprati l'anno scorso.": "Ми купили собі його торік.",
  "Come state?": "Як у вас справи?",
  "Oggi studio a casa.": "Сьогодні я вчуся вдома.",
  "Lunedì sono stato dal medico.": "У понеділок я був у лікаря.",
  "Ho paura dei cani.": "Я боюся собак.",
  "La sera faccio il bagno.": "Увечері я купаюся.",
  "Mi lavo le mani.": "Я мию руки.",
  "Mi lavo i denti.": "Я чищу зуби.",
  "Il pomeriggio ho dormito.": "Після обіду я спала.",
  "Ho aspettato un'ora alla stazione.": "Я чекав годину на вокзалі.",
  "Dove abitavi?": "Де ти жила?",
  "Che cosa hai fatto ieri?": "Що ти робив учора?",
  "Ti aiuto.": "Я тобі допоможу.",
  "Lo chiamo domani.": "Я подзвоню йому завтра.",
  "D'estate siamo stati al mare.": "Улітку ми були на морі.",
  "A casa ho cucinato la zuppa.": "Удома я варила суп.",
  "A che ora ti svegli?": "О котрій ти прокидаєшся?",
  "Dove abbiamo parcheggiato?": "Де ми припаркувалися?",
  "Ti vedo.": "Я тебе бачу.",
  "Lo conosco bene.": "Я його добре знаю.",
  "Dopo pranzo prendo un caffè.": "Після обіду я вип'ю каву.",
  "Perché ridi?": "Чому ти смієшся?",
  "Al lavoro mi annoio.": "На роботі мені нудно.",
  "Stamattina ho preso un tè.": "Зранку я випила чай.",
  "Ci siamo incontrati a Brno.": "Ми зустрілися в Брно.",
  "Quel libro non mi è piaciuto.": "Ця книжка мені не сподобалася.",
  "Dove vi siete conosciuti?": "Де ви познайомилися?",
  "Quando sei tornata?": "Коли ти повернулася?",
  "Che cosa hai ordinato?": "Що ти собі замовив?",
  "Dove hai messo gli occhiali?": "Куди ти поклав окуляри?",
  "Ieri hai dimenticato l'ombrello.": "Учора ти забув парасольку.",
  "Vorrei imparare a nuotare.": "Я хотіла б навчитися плавати.",
  "Mi piacerebbe andare a vedere Parigi.": "Я б охоче поїхав подивитися Париж.",
  "Potresti aiutarmi?": "Ти міг би мені допомогти?",
  "Eva mi ha mandato una foto.": "Єва надіслала мені фото.",
  "Il capo mi ha dato un giorno libero.": "Шеф дав мені вихідний.",
  "Chi ti ha aiutato?": "Хто тобі допоміг?",
  "Che cosa ti piace mangiare?": "Що тобі смакує?",
  "Ti piace la zuppa?": "Тобі смакує суп?",
  "Ti ho sognato.": "Ти мені снився.",
  "Mi manca casa.": "Я сумую за домом.",
  "Mi sono sentito male.": "Мені стало погано.",
  "Vi piace Praga?": "Як вам подобається Прага?",
  "L'anno scorso mi sono sposato.": "Торік я одружився.",
  "Quando l'hai chiamato?": "Коли ти йому дзвонив?",
  "Gliel'ho dato.": "Я дала його йому.",
  "Me lo sono comprata a Praga.": "Я купила це собі в Празі.",
  "Gliel'hai mostrato?": "Ти показав йому це?",
  "Me lo sono lasciato per domani.": "Я залишив це собі на завтра.",
  "Te l'ho portato.": "Я принесла тобі його.",
  "Penso che non gli sia piaciuto.": "Думаю, що йому це не сподобалося.",
  "Non so se te l'ho detto.": "Не знаю, чи я тобі це казав.",
  "Mi ha detto che si è sposata.": "Вона сказала мені, що вийшла заміж.",
  "Spero che ti piacerà.": "Сподіваюся, що тобі це сподобається.",
  "Ho dimenticato dove l'ho lasciato.": "Я забув, де це залишив.",
  "Ha chiesto perché ridevo.": "Вона запитала, чому я сміявся.",
  "Non sapevo che fossi tornato.": "Я не знала, що ти повернувся.",
  "Gli hai detto che te lo sei comprato?": "Ти сказав йому, що купив це собі?",
  "Te lo sei comprato da sola?": "Ти сама собі його купила?",
  "Quando gliel'hai detto?": "Коли ти йому це сказав?",
  "Perché non me l'hai detto?": "Чому ти мені цього не сказала?",
  "Dove l'avete comprato?": "Де ви це собі купили?",
  "Ti piacerebbe?": "Тобі б це сподобалося?",
  "Me lo potresti prestare?": "Ти могла б мені це позичити?",
  "Ti ho già chiesto scusa.": "Я вже перед тобою вибачився.",
  "Te l'ho mandato ieri.": "Учора я надіслала тобі його.",
  "Non so chi gliel'abbia detto.": "Не знаю, хто йому це сказав.",
  "Chiedigli se gli va bene.": "Запитай його, чи йому це підходить."
 }
};

/* Tessere separate da "/" nell'ordine più neutro, poi punteggiatura e traduzione.
   ^ = la prima tessera deve restare prima (parola interrogativa o congiunzione).
   = = vale solo l'ordine scritto. Le altre tessere possono cambiare posto:
   la grammatica fissa solo le paroline. */
const SENTENCES = {
  1: `=jmenuju/se/Petr|.|Mi chiamo Petr.
učím/se/česky|.|Studio il ceco.
mám/se/dobře|.|Sto bene.
těším/se/na víkend|.|Non vedo l'ora del fine settimana.
zítra/se/uvidíme|.|Ci vediamo domani.
ráno/se/sprchuju|.|Di mattina faccio la doccia.
včera/jsem/pracovala|.|Ieri ho lavorato.
byl/jsem/doma|.|Ero a casa.
šel/jsem/domů|.|Sono andato a casa.
kávu/jsem/vypila|.|Il caffè l'ho bevuto.
dáš/si/kávu|?|Prendi un caffè?
dám/si/pivo|.|Prendo una birra.
Petr/si/koupil/auto|.|Petr si è comprato un'auto.
bolí/mě/hlava|.|Mi fa male la testa.
volám/ti/večer|.|Ti chiamo stasera.
^kde/jsi/byl|?|Dove sei stato?
^jak/se/máš|?|Come stai?
^jak/se/jmenuješ|?|Come ti chiami?
ráno/se/oblékám|.|Di mattina mi vesto.
večer/se/díváme/na film|.|La sera guardiamo un film.
dnes/jsem/unavený|.|Oggi sono stanco.
v sobotu/jsme/byli/v kině|.|Sabato siamo stati al cinema.
^kde/jste/byli|?|Dove siete stati?
^jak/se/jmenuje/tvůj pes|?|Come si chiama il tuo cane?
zítra/si/koupím/kolo|.|Domani mi compro una bici.
v neděli/se/učím|.|La domenica studio.
^kdy/se/vrátíš|?|Quando torni?
^co/si/dáte|?|Che cosa prendete?
^jak/se/máte|?|Come state?
dnes/se/učím/doma|.|Oggi studio a casa.
v pondělí/jsem/byl/u lékaře|.|Lunedì sono stato dal medico.
bojím/se/psů|.|Ho paura dei cani.
večer/se/koupám|.|La sera faccio il bagno.
myju/si/ruce|.|Mi lavo le mani.
čistím/si/zuby|.|Mi lavo i denti.
odpoledne/jsem/spala|.|Il pomeriggio ho dormito.
na nádraží/jsem/čekal/hodinu|.|Ho aspettato un'ora alla stazione.
^kde/jsi/bydlela|?|Dove abitavi?
^co/jsi/dělal/včera|?|Che cosa hai fatto ieri?
pomůžu/ti|.|Ti aiuto.
zavolám/mu/zítra|.|Lo chiamo domani.
v létě/jsme/byli/u moře|.|D'estate siamo stati al mare.
doma/jsem/vařila/polévku|.|A casa ho cucinato la zuppa.
^v kolik/se/budíš|?|A che ora ti svegli?
^kde/jsme/zaparkovali|?|Dove abbiamo parcheggiato?
vidím/tě|.|Ti vedo.
znám/ho/dobře|.|Lo conosco bene.
po obědě/si/dám/kávu|.|Dopo pranzo prendo un caffè.
^proč/se/směješ|?|Perché ridi?
v práci/se/nudím|.|Al lavoro mi annoio.`,

  2: `líbí/se/mi/Praha|.|Praga mi piace.
ten film/se/mi/líbil|.|Quel film mi è piaciuto.
=moje sestra/se/jmenuje/Eva|.|Mia sorella si chiama Eva.
moje maminka/mi/dala/dárek|.|Mia mamma mi ha dato un regalo.
Petr/mi/koupil/květiny|.|Petr mi ha comprato dei fiori.
včera/jsem/si/koupil/novou knihu|.|Ieri mi sono comprato un libro nuovo.
ráno/jsem/se/probudil/pozdě|.|Stamattina mi sono svegliato tardi.
v létě/jsme/se/koupali/v moři|.|D'estate facevamo il bagno in mare.
těšili/jsme/se/na dovolenou|.|Non vedevamo l'ora delle vacanze.
dal/jsem/mu/dárek|.|Gli ho dato un regalo.
napsala/jsem/ti/dopis|.|Ti ho scritto una lettera.
viděl/jsem/ho/včera|.|L'ho visto ieri.
chtěl/bych/si/koupit/auto|.|Vorrei comprarmi un'auto.
rád/bych/si/dal/kávu|.|Prenderei volentieri un caffè.
dal/bych/si/pivo|.|Prenderei una birra.
^kde/se/sejdeme|?|Dove ci vediamo?
^proč/jsi/mi/nevolal|?|Perché non mi hai chiamato?
^kdy/jsi/přišla|?|Quando sei arrivata?
^kam/jsi/šel|?|Dove sei andato?
^co/ti/říkal|?|Che cosa ti ha detto?
^kde/ses/narodil|?|Dove sei nato?
^jak/ses/měl|?|Come sei stato?
^co/sis/koupil|?|Che cosa ti sei comprato?
včera/ses/vrátil/pozdě|.|Ieri sei tornato tardi.
^proč/ses/zlobil|?|Perché ti sei arrabbiato?
^kdy/ses/naučil/česky|?|Quando hai imparato il ceco?
moc/se/mi/líbíš|.|Mi piaci molto.
včera/jsem/se/učil/celý den|.|Ieri ho studiato tutto il giorno.
ten dort/se/mi/povedl|.|La torta mi è venuta bene.
v Praze/jsem/se/ztratil|.|A Praga mi sono perso.
dneska/se/mi/nechce/pracovat|.|Oggi non ho voglia di lavorare.
^kde/jsi/to/koupil|?|Dove l'hai comprato?
^kdo/ti/to/řekl|?|Chi te l'ha detto?
babička/mi/upekla/koláč|.|La nonna mi ha fatto una torta.
loni/jsme/se/přestěhovali|.|L'anno scorso abbiamo traslocato.
^jak/se/ti/daří|?|Come ti va?
ráno/jsem/si/dala/čaj|.|Stamattina ho preso un tè.
v Brně/jsme/se/potkali|.|Ci siamo incontrati a Brno.
ta kniha/se/mi/nelíbila|.|Quel libro non mi è piaciuto.
^kde/jste/se/seznámili|?|Dove vi siete conosciuti?
^kdy/ses/vrátila|?|Quando sei tornata?
^co/sis/objednal|?|Che cosa hai ordinato?
^kam/sis/dal/brýle|?|Dove hai messo gli occhiali?
včera/sis/zapomněl/deštník|.|Ieri hai dimenticato l'ombrello.
chtěla/bych/se/naučit plavat|.|Vorrei imparare a nuotare.
rád/bych/se/podíval/do Paříže|.|Mi piacerebbe andare a vedere Parigi.
mohl/bys/mi/pomoct|?|Potresti aiutarmi?
Eva/mi/poslala/fotku|.|Eva mi ha mandato una foto.
šéf/mi/dal/volno|.|Il capo mi ha dato un giorno libero.
^kdo/ti/pomohl|?|Chi ti ha aiutato?
^co/ti/chutná|?|Che cosa ti piace mangiare?
chutná/ti/ta polévka|?|Ti piace la zuppa?
zdálo/se/mi/o tobě|.|Ti ho sognato.
stýská/se/mi/po domově|.|Mi manca casa.
udělalo/se/mi/špatně|.|Mi sono sentito male.
^jak/se/vám/líbí/Praha|?|Vi piace Praga?
loni/jsem/se/oženil|.|L'anno scorso mi sono sposato.
^kdy/jsi/mu/volal|?|Quando l'hai chiamato?`,

  3: `řekla/jsem/mu/to|.|Gliel'ho detto.
koupil/jsem/si/to|.|Me lo sono comprato.
ukázala/jsem/ti/ho|.|Te l'ho mostrato.
koupil/jsem/si/ho/včera|.|Me lo sono comprato ieri.
půjčil/jsem/mu/to/včera|.|Gliel'ho prestato ieri.
včera/jsme/si/to/koupili|.|Ce lo siamo comprato ieri.
včera/jsem/se/mu/omluvil|.|Ieri gli ho chiesto scusa.
dala/jsem/si/ho/do tašky|.|Me lo sono messo in borsa.
chtěla/bych/ti/něco/říct|.|Vorrei dirti una cosa.
^myslím, že/jsi/měl/pravdu|.|Penso che tu avessi ragione.
^vím, že/se/učíš/česky|.|So che studi il ceco.
^řekl, že/mi/zavolá|.|Ha detto che mi chiamerà.
^nevím, kde/jsem/nechal/klíče|.|Non so dove ho lasciato le chiavi.
=nevím, jak/se/to/jmenuje|.|Non so come si chiama.
^jsem unavená, protože/jsem/se/nevyspala|.|Sono stanca perché non ho dormito bene.
^zeptal se, jestli/jsem/si/koupil/lístek|.|Ha chiesto se mi sono comprato il biglietto.
^přijdu, až/se/vrátím/domů|.|Verrò quando tornerò a casa.
=myslím, že/se/mi/to/líbí|.|Penso che mi piaccia.
koupil/sis/to/včera|?|Te lo sei comprato ieri?
^vím, že/ses/mi/omluvil|.|So che mi hai chiesto scusa.
^řekni mi, kde/sis/to/koupil|.|Dimmi dove te lo sei comprato.
dal/sis/ho/do kapsy|?|Te lo sei messo in tasca?
^proč/ses/mu/neomluvil|?|Perché non gli hai chiesto scusa?
už/jsem/ti/to/říkal|.|Te l'ho già detto.
líbilo/se/ti/to|?|Ti è piaciuto?
^myslím, že/by/se/ti/to/líbilo|.|Penso che ti piacerebbe.
^nevím, proč/se/mi/to/stalo|.|Non so perché mi sia successo.
^řekla, že/si/to/koupí|.|Ha detto che se lo comprerà.
vrátil/jsem/ti/ho/včera|.|Te l'ho restituito ieri.
poslala/jsem/mu/ho/poštou|.|Gliel'ho mandato per posta.
^ptal se, jestli/ses/mu/omluvil|.|Ha chiesto se gli hai chiesto scusa.
koupili/jsme/si/ho/loni|.|Ce lo siamo comprati l'anno scorso.
dala/jsem/mu/ho|.|Gliel'ho dato.
koupila/jsem/si/to/v Praze|.|Me lo sono comprata a Praga.
ukázal/jsi/mu/to|?|Gliel'hai mostrato?
nechal/jsem/si/to/na zítra|.|Me lo sono lasciato per domani.
přinesla/jsem/ti/ho|.|Te l'ho portato.
^myslím, že/se/mu/to/nelíbilo|.|Penso che non gli sia piaciuto.
^nevím, jestli/jsem/ti/to/říkal|.|Non so se te l'ho detto.
^řekla mi, že/se/vdala|.|Mi ha detto che si è sposata.
^doufám, že/se/ti/to/bude líbit|.|Spero che ti piacerà.
^zapomněl jsem, kde/jsem/to/nechal|.|Ho dimenticato dove l'ho lasciato.
^ptala se, proč/jsem/se/smál|.|Ha chiesto perché ridevo.
^nevěděla jsem, že/ses/vrátil|.|Non sapevo che fossi tornato.
^řekl jsi mu, že/sis/to/koupil|?|Gli hai detto che te lo sei comprato?
koupila/sis/ho/sama|?|Te lo sei comprato da sola?
^kdy/jsi/mu/to/řekl|?|Quando gliel'hai detto?
^proč/jsi/mi/to/neřekla|?|Perché non me l'hai detto?
^kde/jste/si/to/koupili|?|Dove l'avete comprato?
líbilo/by/se/ti/to|?|Ti piacerebbe?
mohla/bys/mi/to/půjčit|?|Me lo potresti prestare?
už/jsem/se/ti/omluvil|.|Ti ho già chiesto scusa.
včera/jsem/ti/ho/poslala|.|Te l'ho mandato ieri.
^nevím, kdo/mu/to/řekl|.|Non so chi gliel'abbia detto.
^zeptej se ho, jestli/se/mu/to/hodí|.|Chiedigli se gli va bene.`
};

/* English */
TR.en = {
  "← Menu": "← Menu",
  "Punti": "Points",
  "Rimetti in ordine la frase": "Put the sentence back in order",
  "In ceco l'ordine è abbastanza libero, ma le paroline come <i>jsem, se, si, mi, ho</i> hanno un posto fisso.": "In Czech word order is fairly free, but little words like <i>jsem, se, si, mi, ho</i> have a fixed place.",
  "<b>La regola:</b> queste paroline stanno al secondo posto, subito dopo il primo elemento della frase, in questo ordine: <b>jsem/bych → se/si → mi/ti/mu → mě/ho/to</b>": "<b>The rule:</b> these little words go in second place, right after the first element of the sentence, in this order: <b>jsem/bych → se/si → mi/ti/mu → mě/ho/to</b>",
  "Difficoltà": "Difficulty",
  "Facile": "Easy",
  "Medio": "Medium",
  "Difficile": "Hard",
  "Tutte": "All",
  "Evidenzia le paroline in giallo": "Highlight the little words in yellow",
  "Gioca": "Play",
  "Come si dice in ceco?": "How do you say it in Czech?",
  "Svuota": "Clear",
  "Controlla": "Check",
  "punti": "points",
  "al primo colpo": "first try",
  "frasi": "sentences",
  "Gioca ancora": "Play again",
  "Ripassa solo gli errori": "Review only the mistakes",
  "Cambia impostazioni": "Change settings",
  "\"{w}\"": "\"{w}\"",
  "e": "and",
  "{w} non può aprire la frase: serve prima un altro elemento.": "{w} can't open the sentence: another element has to come first.",
  "Nelle domande con {w} questa parola viene per prima.": "In questions with {w} this word comes first.",
  "La frase deve iniziare con {w}.": "The sentence must start with {w}.",
  "{l} va subito dopo {w}, al secondo posto.": "{l} goes right after {w}, in second place.",
  "{l} vanno subito dopo {w}, al secondo posto.": "{l} go right after {w}, in second place.",
  "Ordine sbagliato fra le paroline: deve essere {c}.": "Wrong order among the little words: it must be {c}.",
  "Qui le altre parole hanno un ordine preciso.": "Here the other words have a fixed order.",
  "Nella frase secondaria {c} viene subito dopo la congiunzione.": "In the subordinate clause {c} comes right after the conjunction.",
  "Nella domanda {c} viene subito dopo la parola interrogativa.": "In the question {c} comes right after the question word.",
  "{w} vuol dire jsi + {r}: la forma corta si usa sempre al posto di «jsi {r}».": "{w} means jsi + {r}: the short form is always used instead of «jsi {r}».",
  "Dove sei nato?": "Where were you born?",
  "Come sei stato?": "How was it?",
  "Che cosa ti sei comprato?": "What did you buy yourself?",
  "Ieri sei tornato tardi.": "Yesterday you came back late.",
  "Perché ti sei arrabbiato?": "Why did you get angry?",
  "Quando hai imparato il ceco?": "When did you learn Czech?",
  "Te lo sei comprato ieri?": "Did you buy it for yourself yesterday?",
  "So che mi hai chiesto scusa.": "I know you apologised to me.",
  "Dimmi dove te lo sei comprato.": "Tell me where you bought it.",
  "Te lo sei messo in tasca?": "Did you put it in your pocket?",
  "Perché non gli hai chiesto scusa?": "Why didn't you apologise to him?",
  "{w} è un elemento solo, anche se ha più parole:": "{w} is a single element, even though it has several words:",
  "{c} stanno al secondo posto, in quest'ordine.": "{c} go in second place, in this order.",
  "{c} sta al secondo posto, subito dopo il primo elemento.": "{c} goes in second place, right after the first element.",
  "Trascina qui le parole, o toccale": "Drag the words here, or tap them",
  "Va bene così. Ordine più neutro: {s}": "That works. More neutral order: {s}",
  "Giusto!": "Correct!",
  "Non ancora": "Not yet",
  "Sposta le parole e riprova.": "Move the words and try again.",
  "Ecco la frase giusta": "Here is the right sentence",
  "Vedi risultato": "See result",
  "Avanti": "Next",
  "Record a questa difficoltà: {n}": "Best at this difficulty: {n}",
  "Ripasso: il punteggio non conta per il record.": "Review: the score doesn't count for the record.",
  "Nuovo record!": "New record!",
  "Partita finita": "Game over",
  "Tutto giusto!": "All correct!",
  "Mi chiamo Petr.": "My name is Petr.",
  "Studio il ceco.": "I study Czech.",
  "Sto bene.": "I'm fine.",
  "Non vedo l'ora del fine settimana.": "I'm looking forward to the weekend.",
  "Ci vediamo domani.": "See you tomorrow.",
  "Di mattina faccio la doccia.": "In the morning I take a shower.",
  "Ieri ho lavorato.": "Yesterday I worked.",
  "Ero a casa.": "I was at home.",
  "Sono andato a casa.": "I went home.",
  "Il caffè l'ho bevuto.": "I drank the coffee.",
  "Prendi un caffè?": "Will you have a coffee?",
  "Prendo una birra.": "I'll have a beer.",
  "Petr si è comprato un'auto.": "Petr bought himself a car.",
  "Mi fa male la testa.": "I have a headache.",
  "Ti chiamo stasera.": "I'll call you tonight.",
  "Dove sei stato?": "Where have you been?",
  "Come stai?": "How are you?",
  "Come ti chiami?": "What's your name?",
  "Praga mi piace.": "I like Prague.",
  "Quel film mi è piaciuto.": "I liked that film.",
  "Mia sorella si chiama Eva.": "My sister's name is Eva.",
  "Mia mamma mi ha dato un regalo.": "My mum gave me a present.",
  "Petr mi ha comprato dei fiori.": "Petr bought me some flowers.",
  "Ieri mi sono comprato un libro nuovo.": "Yesterday I bought myself a new book.",
  "Stamattina mi sono svegliato tardi.": "This morning I woke up late.",
  "D'estate facevamo il bagno in mare.": "In summer we used to swim in the sea.",
  "Non vedevamo l'ora delle vacanze.": "We were looking forward to the holidays.",
  "Gli ho dato un regalo.": "I gave him a present.",
  "Ti ho scritto una lettera.": "I wrote you a letter.",
  "L'ho visto ieri.": "I saw him yesterday.",
  "Vorrei comprarmi un'auto.": "I'd like to buy myself a car.",
  "Prenderei volentieri un caffè.": "I'd gladly have a coffee.",
  "Prenderei una birra.": "I'd have a beer.",
  "Dove ci vediamo?": "Where shall we meet?",
  "Perché non mi hai chiamato?": "Why didn't you call me?",
  "Quando sei arrivata?": "When did you arrive?",
  "Dove sei andato?": "Where did you go?",
  "Che cosa ti ha detto?": "What did he tell you?",
  "Gliel'ho detto.": "I told him.",
  "Me lo sono comprato.": "I bought it for myself.",
  "Te l'ho mostrato.": "I showed it to you.",
  "Me lo sono comprato ieri.": "I bought it for myself yesterday.",
  "Gliel'ho prestato ieri.": "I lent it to him yesterday.",
  "Ce lo siamo comprato ieri.": "We bought it for ourselves yesterday.",
  "Ieri gli ho chiesto scusa.": "Yesterday I apologised to him.",
  "Me lo sono messo in borsa.": "I put it in my bag.",
  "Vorrei dirti una cosa.": "I'd like to tell you something.",
  "Penso che tu avessi ragione.": "I think you were right.",
  "So che studi il ceco.": "I know you study Czech.",
  "Ha detto che mi chiamerà.": "He said he would call me.",
  "Non so dove ho lasciato le chiavi.": "I don't know where I left the keys.",
  "Non so come si chiama.": "I don't know what his name is.",
  "Sono stanca perché non ho dormito bene.": "I'm tired because I didn't sleep well.",
  "Ha chiesto se mi sono comprato il biglietto.": "He asked if I had bought myself the ticket.",
  "Verrò quando tornerò a casa.": "I'll come when I get back home.",
  "Penso che mi piaccia.": "I think I like it.",
  "Di mattina mi vesto.": "In the morning I get dressed.",
  "La sera guardiamo un film.": "In the evening we watch a film.",
  "Oggi sono stanco.": "I'm tired today.",
  "Sabato siamo stati al cinema.": "On Saturday we went to the cinema.",
  "Dove siete stati?": "Where have you been? (plural)",
  "Come si chiama il tuo cane?": "What's your dog's name?",
  "Domani mi compro una bici.": "Tomorrow I'm buying myself a bike.",
  "La domenica studio.": "On Sundays I study.",
  "Quando torni?": "When are you coming back?",
  "Che cosa prendete?": "What will you have? (plural)",
  "Mi piaci molto.": "I like you a lot.",
  "Ieri ho studiato tutto il giorno.": "Yesterday I studied all day.",
  "La torta mi è venuta bene.": "The cake turned out well.",
  "A Praga mi sono perso.": "I got lost in Prague.",
  "Oggi non ho voglia di lavorare.": "Today I don't feel like working.",
  "Dove l'hai comprato?": "Where did you buy it?",
  "Chi te l'ha detto?": "Who told you?",
  "La nonna mi ha fatto una torta.": "Grandma made me a cake.",
  "L'anno scorso abbiamo traslocato.": "Last year we moved house.",
  "Come ti va?": "How's it going?",
  "Te l'ho già detto.": "I already told you.",
  "Ti è piaciuto?": "Did you like it?",
  "Penso che ti piacerebbe.": "I think you'd like it.",
  "Non so perché mi sia successo.": "I don't know why it happened to me.",
  "Ha detto che se lo comprerà.": "He said he'd buy it for himself.",
  "Te l'ho restituito ieri.": "I gave it back to you yesterday.",
  "Gliel'ho mandato per posta.": "I sent it to him by post.",
  "Ha chiesto se gli hai chiesto scusa.": "He asked if you had apologised to him.",
  "Ce lo siamo comprati l'anno scorso.": "We bought it for ourselves last year.",
  "Come state?": "How are you?",
  "Oggi studio a casa.": "Today I'm studying at home.",
  "Lunedì sono stato dal medico.": "On Monday I was at the doctor's.",
  "Ho paura dei cani.": "I'm afraid of dogs.",
  "La sera faccio il bagno.": "In the evening I have a bath.",
  "Mi lavo le mani.": "I'm washing my hands.",
  "Mi lavo i denti.": "I'm brushing my teeth.",
  "Il pomeriggio ho dormito.": "In the afternoon I slept.",
  "Ho aspettato un'ora alla stazione.": "I waited an hour at the station.",
  "Dove abitavi?": "Where did you live?",
  "Che cosa hai fatto ieri?": "What did you do yesterday?",
  "Ti aiuto.": "I'll help you.",
  "Lo chiamo domani.": "I'll call him tomorrow.",
  "D'estate siamo stati al mare.": "In summer we were at the seaside.",
  "A casa ho cucinato la zuppa.": "I cooked soup at home.",
  "A che ora ti svegli?": "What time do you wake up?",
  "Dove abbiamo parcheggiato?": "Where did we park?",
  "Ti vedo.": "I can see you.",
  "Lo conosco bene.": "I know him well.",
  "Dopo pranzo prendo un caffè.": "After lunch I'll have a coffee.",
  "Perché ridi?": "Why are you laughing?",
  "Al lavoro mi annoio.": "I get bored at work.",
  "Stamattina ho preso un tè.": "This morning I had a tea.",
  "Ci siamo incontrati a Brno.": "We met in Brno.",
  "Quel libro non mi è piaciuto.": "I didn't like that book.",
  "Dove vi siete conosciuti?": "Where did you meet?",
  "Quando sei tornata?": "When did you come back?",
  "Che cosa hai ordinato?": "What did you order?",
  "Dove hai messo gli occhiali?": "Where did you put your glasses?",
  "Ieri hai dimenticato l'ombrello.": "Yesterday you forgot your umbrella.",
  "Vorrei imparare a nuotare.": "I'd like to learn to swim.",
  "Mi piacerebbe andare a vedere Parigi.": "I'd love to go and see Paris.",
  "Potresti aiutarmi?": "Could you help me?",
  "Eva mi ha mandato una foto.": "Eva sent me a photo.",
  "Il capo mi ha dato un giorno libero.": "The boss gave me a day off.",
  "Chi ti ha aiutato?": "Who helped you?",
  "Che cosa ti piace mangiare?": "What do you like to eat?",
  "Ti piace la zuppa?": "Do you like the soup?",
  "Ti ho sognato.": "I dreamt about you.",
  "Mi manca casa.": "I miss home.",
  "Mi sono sentito male.": "I felt sick.",
  "Vi piace Praga?": "How do you like Prague?",
  "L'anno scorso mi sono sposato.": "Last year I got married.",
  "Quando l'hai chiamato?": "When did you call him?",
  "Gliel'ho dato.": "I gave it to him.",
  "Me lo sono comprata a Praga.": "I bought it for myself in Prague.",
  "Gliel'hai mostrato?": "Did you show it to him?",
  "Me lo sono lasciato per domani.": "I've left it for tomorrow.",
  "Te l'ho portato.": "I've brought it to you.",
  "Penso che non gli sia piaciuto.": "I think he didn't like it.",
  "Non so se te l'ho detto.": "I don't know if I told you.",
  "Mi ha detto che si è sposata.": "She told me she had got married.",
  "Spero che ti piacerà.": "I hope you'll like it.",
  "Ho dimenticato dove l'ho lasciato.": "I forgot where I left it.",
  "Ha chiesto perché ridevo.": "She asked why I was laughing.",
  "Non sapevo che fossi tornato.": "I didn't know you were back.",
  "Gli hai detto che te lo sei comprato?": "Did you tell him you'd bought it?",
  "Te lo sei comprato da sola?": "Did you buy it yourself?",
  "Quando gliel'hai detto?": "When did you tell him?",
  "Perché non me l'hai detto?": "Why didn't you tell me?",
  "Dove l'avete comprato?": "Where did you buy it?",
  "Ti piacerebbe?": "Would you like it?",
  "Me lo potresti prestare?": "Could you lend it to me?",
  "Ti ho già chiesto scusa.": "I've already apologised to you.",
  "Te l'ho mandato ieri.": "I sent it to you yesterday.",
  "Non so chi gliel'abbia detto.": "I don't know who told him.",
  "Chiedigli se gli va bene.": "Ask him if it suits him."
};
