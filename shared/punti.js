'use strict';

(() => {

/* Punti, gradi, titoli e traguardi. Si carica dopo core.js e sounds.js.
   Tutto sta in una sola chiave, 'cestina.punti', nel browser di chi gioca:
   quando ci sarà l'app pubblica basterà legare questo pacchetto a un account.
   Un gioco, a fine partita, chiama Punti.partita({ giuste, totale, livello, livelli, perfetta }). */

const PUNTI_KEY = 'cestina.punti';

/* Punti per ogni risposta giusta (o parola, coppia, vittoria), prima del livello.
   Una buona partita vale circa 20 punti di base: Facile ×1, Medio ×2, Difficile ×3, perfetta ×1,5. */
const P_VAL = {
  smik: 0.5, 'ten-ta-to': 0.7, casovani: 1, 'pet-pismen': 2, dvojice: 2, osmismerka: 1.5,
  'kolo-pismen': 2, hnizda: 1.2, protiklady: 1, 'souboj-slov': 15, 'slovni-ping-pong': 1.5,
  sedmikraska: 3, krizovky: 4, 'sedm-padu': 1.5, sklonovani: 1.5, 'vidove-pary': 2,
  slovosled: 2, rozumeni: 6, rodina: 1, 'den-v-praze': 1.5, ypsilon: 1.5
};
const P_DEFAULT = 2;

/* Gradi di ogni gioco: la strada è lunga apposta. Velmistr vuol dire centinaia di partite. */
const GRADI = [0, 150, 800, 2500, 7000, 20000];
const GRADI_CS = ['Nováček', 'Učeň', 'Pokročilý', 'Znalec', 'Mistr'];
const GRADI_TR = {
  it: ['Principiante', 'Apprendista', 'Avanzato', 'Esperto', 'Maestro'],
  uk: ['Новачок', 'Учень', 'Просунутий', 'Знавець', 'Майстер'],
  en: ['Beginner', 'Apprentice', 'Advanced', 'Expert', 'Master']
};
/* Il grado più alto ha un nome tutto suo per ogni gioco. */
const VELMISTR = {
  smik: ['Mistr nůžek', 'Maestro delle forbici', 'Майстер ножиць', 'Master of scissors'],
  'pet-pismen': ['Pán písmen', 'Signore delle lettere', 'Володар літер', 'Lord of letters'],
  dvojice: ['Král dvojic', 'Re delle coppie', 'Король пар', 'King of pairs'],
  osmismerka: ['Lovec slov', 'Cacciatore di parole', 'Мисливець за словами', 'Word hunter'],
  'kolo-pismen': ['Pán kola', 'Signore della ruota', 'Володар колеса', 'Lord of the wheel'],
  hnizda: ['Strážce hnízd', 'Guardiano dei nidi', 'Охоронець гнізд', 'Keeper of nests'],
  protiklady: ['Mistr protikladů', 'Maestro dei contrari', 'Майстер протилежностей', 'Master of opposites'],
  'souboj-slov': ['Šampion souboje', 'Campione del duello', 'Чемпіон двобою', 'Duel champion'],
  'slovni-ping-pong': ['Mistr pálky', 'Maestro della racchetta', 'Майстер ракетки', 'Paddle master'],
  'co-je-to': ['Živý slovník', 'Dizionario vivente', 'Живий словник', 'Living dictionary'],
  sedmikraska: ['Zahradník slov', 'Giardiniere delle parole', 'Садівник слів', 'Word gardener'],
  krizovky: ['Luštitel roku', 'Solutore dell’anno', 'Розгадувач року', 'Puzzler of the year'],
  cisla: ['Pán čísel', 'Signore dei numeri', 'Володар чисел', 'Lord of numbers'],
  kalendar: ['Živý kalendář', 'Calendario vivente', 'Живий календар', 'Living calendar'],
  'kde-kam': ['Mistr předložek', 'Maestro delle preposizioni', 'Майстер прийменників', 'Master of prepositions'],
  'ten-ta-to': ['Mistr shody', 'Maestro dell’accordo', 'Майстер узгодження', 'Master of agreement'],
  'sedm-padu': ['Král pádů', 'Re dei casi', 'Король відмінків', 'King of cases'],
  sklonovani: ['Mistr skloňování', 'Maestro delle declinazioni', 'Майстер відмінювання', 'Master of declension'],
  zajmena: ['Mistr zájmen', 'Maestro dei pronomi', 'Майстер займенників', 'Master of pronouns'],
  casovani: ['Mistr časování', 'Maestro dei verbi', 'Майстер дієвідмінювання', 'Master of conjugation'],
  'minuly-cas': ['Pán minulosti', 'Signore del passato', 'Володар минулого', 'Lord of the past'],
  'vidove-pary': ['Dohazovač sloves', 'Sensale dei verbi', 'Сват дієслів', 'Verb matchmaker'],
  ypsilon: ['Pán ypsilonu', 'Signore della ypsilon', 'Володар ипсилону', 'Lord of the Y'],
  vid: ['Strážce vidu', 'Guardiano dell’aspetto', 'Охоронець виду', 'Guardian of aspect'],
  slovosled: ['Architekt vět', 'Architetto delle frasi', 'Архітектор речень', 'Sentence architect'],
  hodiny: ['Pán času', 'Signore del tempo', 'Володар часу', 'Lord of time'],
  poslech: ['Zlaté ucho', 'Orecchio d’oro', 'Золоте вухо', 'Golden ear'],
  kviz: ['Chodící encyklopedie', 'Enciclopedia ambulante', 'Ходяча енциклопедія', 'Walking encyclopedia'],
  prislovi: ['Moudrá sova', 'Civetta saggia', 'Мудра сова', 'Wise owl'],
  cteni: ['Knihomol', 'Topo di biblioteca', 'Книгоїд', 'Bookworm'],
  rozumeni: ['Bystrá hlava', 'Mente sveglia', 'Кмітлива голова', 'Sharp mind'],
  rodina: ['Přítel rodiny', 'Amico di famiglia', 'Друг родини', 'Friend of the family'],
  'den-v-praze': ['Pražský průvodce', 'Guida di Praga', 'Празький гід', 'Prague guide']
};
const LI = { it: 1, uk: 2, en: 3 };

/* Titolo generale: la somma di tutti i giochi. */
const LIVELLI = [
  { at: 0, code: 'A1', cs: 'Turista', it: 'Turista', uk: 'Турист', en: 'Tourist' },
  { at: 1500, code: 'A2', cs: 'Host', it: 'Ospite', uk: 'Гість', en: 'Guest' },
  { at: 8000, code: 'B1', cs: 'Soused', it: 'Vicino di casa', uk: 'Сусід', en: 'Neighbour' },
  { at: 30000, code: 'B2', cs: 'Pražák', it: 'Praghese', uk: 'Пражанин', en: 'Prague local' },
  { at: 80000, code: 'C1', cs: 'Skoro Čech', it: 'Quasi ceco', uk: 'Майже чех', en: 'Almost Czech' },
  { at: 200000, code: 'C2', cs: 'Mistr češtiny', it: 'Maestro di ceco', uk: 'Майстер чеської', en: 'Master of Czech' }
];
/* Cosa si sblocca con il titolo generale (indice in LIVELLI). */
const SBLOCCHI = { mare: 1, sfida: 2, tramonto: 3, oro: 4 };

/* Traguardi. test riceve lo stato. */
const ODZNAKY = [
  { id: 'prvni', ico: '👣', cs: 'První krok', it: 'Prima partita', uk: 'Перша гра', en: 'First game', test: s => s.n >= 1 },
  { id: 'deset', ico: '🎯', cs: 'Rozehřátí', it: '10 partite', uk: '10 ігор', en: '10 games', test: s => s.n >= 10 },
  { id: 'sto', ico: '💯', cs: 'Stovka', it: '100 partite', uk: '100 ігор', en: '100 games', test: s => s.n >= 100 },
  { id: 'tisic', ico: '🏛️', cs: 'Tisícovka', it: '1000 partite', uk: '1000 ігор', en: '1000 games', test: s => s.n >= 1000 },
  { id: 'ochutnavka', ico: '🍬', cs: 'Ochutnávka', it: '10 giochi diversi', uk: '10 різних ігор', en: '10 different games', test: s => giocati(s) >= 10 },
  { id: 'vsechno', ico: '🌍', cs: 'Všechno jsem zkusil', it: 'Tutti i giochi provati', uk: 'Спробував усі ігри', en: 'Tried every game', test: s => giocati(s) >= Object.keys(VELMISTR).length - 1 },
  { id: 'tyden', ico: '📆', cs: 'Týden v kuse', it: '7 giorni di fila', uk: '7 днів поспіль', en: '7 days in a row', test: s => s.giorni.max >= 7 },
  { id: 'mesic', ico: '🗓️', cs: 'Měsíc v kuse', it: '30 giorni di fila', uk: '30 днів поспіль', en: '30 days in a row', test: s => s.giorni.max >= 30 },
  { id: 'bezchyby', ico: '✨', cs: 'Bez chyby', it: '10 partite perfette', uk: '10 ідеальних ігор', en: '10 perfect games', test: s => s.perf >= 10 },
  { id: 'perfekt', ico: '💎', cs: 'Perfekcionista', it: '100 partite perfette', uk: '100 ідеальних ігор', en: '100 perfect games', test: s => s.perf >= 100 },
  { id: 'natezko', ico: '🔥', cs: 'Na těžko', it: '50 partite a Difficile', uk: '50 ігор на «Складно»', en: '50 games on Hard', test: s => s.hard >= 50 },
  { id: 'vyzvy', ico: '⭐', cs: 'Lovec výzev', it: '10 sfide del giorno', uk: '10 викликів дня', en: '10 daily challenges', test: s => s.sfide >= 10 },
  { id: 'znalec', ico: '🥈', cs: 'Znalec', it: 'Esperto in un gioco', uk: 'Знавець однієї гри', en: 'Expert in one game', test: s => maxGrado(s) >= 3 },
  { id: 'mistr', ico: '🥇', cs: 'Mistr oboru', it: 'Maestro in un gioco', uk: 'Майстер однієї гри', en: 'Master of one game', test: s => maxGrado(s) >= 4 },
  { id: 'velmistr', ico: '👑', cs: 'Velmistr', it: 'Il grado più alto in un gioco', uk: 'Найвищий ступінь в одній грі', en: 'Top rank in one game', test: s => maxGrado(s) >= 5 },
  { id: 'trimistri', ico: '🏆', cs: 'Tři mistrovství', it: 'Maestro in 3 giochi', uk: 'Майстер у 3 іграх', en: 'Master of 3 games', test: s => Object.values(s.giochi).filter(g => gradoDi(g.p) >= 4).length >= 3 }
];

const giocati = s => Object.values(s.giochi).filter(g => g.n > 0).length;
const gradoDi = p => GRADI.reduce((k, at, i) => (p >= at ? i : k), 0);
const maxGrado = s => Math.max(0, ...Object.values(s.giochi).map(g => gradoDi(g.p)));
const livelloDi = p => LIVELLI.reduce((k, l, i) => (p >= l.at ? i : k), 0);

const oggi = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const ieri = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return oggi(d);
};

const nuovoStato = () => ({ v: 1, tot: 0, n: 0, perf: 0, hard: 0, sfide: 0, giochi: {}, giorni: { ultimo: '', fila: 0, max: 0, tanti: 0 }, sfidaFatta: '', odznaky: {}, benvenuto: 0 });

/* I record salvati prima dei punti diventano punti di partenza: 15 per partita, al massimo il terzo grado. */
const PREFISSI = {
  casovani: 'casovani', cisla: 'cisla', cojeto: 'co-je-to', denvpraze: 'den-v-praze', pexeso: 'dvojice',
  hnizda: 'hnizda', hodiny: 'hodiny', kalendar: 'kalendar', kdekam: 'kde-kam', kolopismen: 'kolo-pismen',
  krizovky: 'krizovky', kviz: 'kviz', minulycas: 'minuly-cas', osmismerka: 'osmismerka', petpismen: 'pet-pismen',
  poslech: 'poslech', prislovi: 'prislovi', protiklady: 'protiklady', rodina: 'rodina', rozumeni: 'rozumeni',
  sedmikraska: 'sedmikraska', sedmpadu: 'sedm-padu', sklonovani: 'sklonovani', slovnifotbal: 'slovni-ping-pong',
  slovosled: 'slovosled', smik: 'smik', soubojslov: 'souboj-slov', tentato: 'ten-ta-to', vid: 'vid',
  vidovepary: 'vidove-pary', ypsilon: 'ypsilon', zajmena: 'zajmena'
};
function partiteVecchie(key, v) {
  const name = key.slice(key.indexOf('.') + 1);
  if (typeof v === 'number') return /^played$/.test(name) ? v : 0;
  if (!v || typeof v !== 'object') return 0;
  if (name === 'games') return Object.values(v).reduce((a, x) => a + (typeof x === 'number' ? x : 0), 0);
  if (typeof v.played === 'number') return v.played;
  if (/^stats/.test(name)) {
    if (typeof v.read === 'number') return v.read;
    return Object.values(v).reduce((a, x) => a + (x && typeof x.words === 'number' ? x.words : 0), 0);
  }
  return 0;
}
function semina(s) {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      const id = PREFISSI[key.split('.')[0]];
      if (!id) continue;
      let v;
      try { v = JSON.parse(localStorage.getItem(key)); } catch (e) { continue; }
      const n = partiteVecchie(key, v);
      if (!n) continue;
      const g = s.giochi[id] || (s.giochi[id] = { p: 0, n: 0 });
      g.n += n;
    }
  } catch (e) { return s; }
  for (const g of Object.values(s.giochi)) {
    g.p = Math.min(GRADI[2], g.n * 15);
    s.tot += g.p;
    s.n += g.n;
  }
  s.benvenuto = s.tot;
  return s;
}

function leggi() {
  try {
    const raw = localStorage.getItem(PUNTI_KEY);
    if (raw) {
      const s = Object.assign(nuovoStato(), JSON.parse(raw));
      /* Slovní fotbal è diventato Slovní ping-pong: i punti passano al gioco nuovo. */
      if (s.giochi['slovni-fotbal']) {
        s.giochi['slovni-ping-pong'] = s.giochi['slovni-fotbal'];
        delete s.giochi['slovni-fotbal'];
      }
      return s;
    }
  } catch (e) { /* si riparte */ }
  const s = semina(nuovoStato());
  scrivi(s);
  return s;
}
function scrivi(s) {
  try { localStorage.setItem(PUNTI_KEY, JSON.stringify(s)); } catch (e) { /* solo per questa sessione */ }
}

/* La sfida del giorno: un gioco diverso ogni giorno, uguale per tutti.
   Si fa a Difficile: restano fuori i giochi che non hanno quel livello (Šmik, Rodina...). */
const SFIDA_GIOCHI = Object.keys(VELMISTR).filter(id => !['cteni', 'dvojice', 'rodina', 'smik'].includes(id));
function sfidaDelGiorno(d = oggi()) {
  let h = 7;
  for (const c of d) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return SFIDA_GIOCHI[h % SFIDA_GIOCHI.length];
}

/* Testi dell'interfaccia. */
const PT = {
  it: { pts: n => `${fmt(n)} punti`, plus: n => `+${fmt(n)} punti`, day: 'primo gioco di oggi', perfect: 'perfetta', challenge: 'sfida del giorno ×2', newRank: 'Nuovo grado!', newLevel: 'Nuovo titolo!', badge: 'Nuovo traguardo!', unlock: 'Sbloccato', total: 'In tutto', next: n => `ancora ${fmt(n)} al prossimo`, top: 'Grado più alto!', welcome: n => `Benvenuto nei punti! Dalle partite di prima hai già ${fmt(n)} punti.` },
  cs: { pts: n => `${fmt(n)} ${bodu(n)}`, plus: n => `+${fmt(n)} ${bodu(n)}`, day: 'první hra dne', perfect: 'bez chyby', challenge: 'výzva dne ×2', newRank: 'Nový stupeň!', newLevel: 'Nový titul!', badge: 'Nový odznak!', unlock: 'Odemčeno', total: 'Celkem', next: n => `ještě ${fmt(n)} do dalšího`, top: 'Nejvyšší stupeň!', welcome: n => `Vítej v bodech! Za dřívější hry už máš ${fmt(n)} ${bodu(n)}.` },
  uk: { pts: n => `${fmt(n)} балів`, plus: n => `+${fmt(n)} балів`, day: 'перша гра сьогодні', perfect: 'без помилок', challenge: 'виклик дня ×2', newRank: 'Новий ступінь!', newLevel: 'Новий титул!', badge: 'Нове досягнення!', unlock: 'Відкрито', total: 'Усього', next: n => `ще ${fmt(n)} до наступного`, top: 'Найвищий ступінь!', welcome: n => `Вітаємо в балах! За попередні ігри в тебе вже ${fmt(n)} балів.` },
  en: { pts: n => `${fmt(n)} points`, plus: n => `+${fmt(n)} points`, day: 'first game today', perfect: 'perfect', challenge: 'daily challenge ×2', newRank: 'New rank!', newLevel: 'New title!', badge: 'New badge!', unlock: 'Unlocked', total: 'Total', next: n => `${fmt(n)} to the next`, top: 'Top rank!', welcome: n => `Welcome to points! Your earlier games already give you ${fmt(n)} points.` }
};
const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const bodu = n => (n === 1 ? 'bod' : n >= 2 && n <= 4 ? 'body' : 'bodů');
const pl = () => PT[lang] || PT.it;
const SBLOCCO_NOMI = {
  mare: { cs: 'vzhled Moře', it: 'il tema Mare', uk: 'тема «Море»', en: 'the Sea theme' },
  sfida: { cs: 'výzva dne', it: 'la sfida del giorno', uk: 'виклик дня', en: 'the daily challenge' },
  tramonto: { cs: 'vzhled Západ slunce', it: 'il tema Tramonto', uk: 'тема «Захід сонця»', en: 'the Sunset theme' },
  oro: { cs: 'vzhled Zlato', it: 'il tema Oro', uk: 'тема «Золото»', en: 'the Gold theme' }
};

/* Nome di un grado: [ceco, traduzione o ''] */
function nomeGrado(id, k) {
  if (k >= 5) {
    const v = VELMISTR[id] || ['Velmistr', 'Gran maestro', 'Гросмейстер', 'Grandmaster'];
    return [v[0], lang === 'cs' ? '' : v[LI[lang] || 1]];
  }
  return [GRADI_CS[k], lang === 'cs' ? '' : (GRADI_TR[lang] || GRADI_TR.it)[k]];
}
function nomeLivello(k) {
  const l = LIVELLI[k];
  const tr = l[lang] || l.it;
  return [`${l.code} · ${l.cs}`, lang === 'cs' || tr === l.cs ? '' : tr];
}
/* Quanto manca: [fatti, totale del tratto] verso il prossimo gradino, o null in cima. */
function tratto(p, scala) {
  const k = scala.reduce((a, at, i) => (p >= at ? i : a), 0);
  if (k >= scala.length - 1) return null;
  return [p - scala[k], scala[k + 1] - scala[k]];
}

const Punti = {
  GRADI, LIVELLI, ODZNAKY, SBLOCCHI, VELMISTR, SBLOCCO_NOMI,
  stato: leggi,
  gradoDi, livelloDi, nomeGrado, nomeLivello, tratto, fmt, sfidaDelGiorno, oggi,
  testi: pl,
  sbloccato(cosa, s = leggi()) { return livelloDi(s.tot) >= SBLOCCHI[cosa]; },

  /* Da chiamare a fine partita. livello parte da 1; livelli è quanti ce ne sono (3 se manca). */
  partita({ giuste = 0, totale = 0, livello, livelli = 3, perfetta } = {}) {
    const id = document.documentElement.dataset.game;
    if (!id || id === 'index') return 0;
    const s = leggi();
    const g = s.giochi[id] || (s.giochi[id] = { p: 0, n: 0 });
    const prima = { grado: gradoDi(g.p), liv: livelloDi(s.tot), odz: new Set(Object.keys(s.odznaky)) };
    const lv = Number(livello);
    const mult = !lv ? 2 : livelli > 1 ? 1 + 2 * (Math.min(lv, livelli) - 1) / (livelli - 1) : 1;
    const perf = perfetta === undefined ? totale > 0 && giuste >= totale : Boolean(perfetta);
    const righe = [];
    let pts = giuste * (P_VAL[id] || P_DEFAULT) * mult;
    if (perf && giuste > 0) {
      pts *= 1.5;
      righe.push(pl().perfect);
    }
    const hard = lv && lv >= livelli && livelli > 1;
    const d = oggi();
    if (hard && id === sfidaDelGiorno(d) && s.sfidaFatta !== d && livelloDi(s.tot) >= SBLOCCHI.sfida && pts > 0) {
      pts *= 2;
      s.sfidaFatta = d;
      s.sfide++;
      righe.push(pl().challenge);
    }
    pts = Math.round(pts);
    if (s.giorni.ultimo !== d) {
      s.giorni.fila = s.giorni.ultimo === ieri() ? s.giorni.fila + 1 : 1;
      s.giorni.max = Math.max(s.giorni.max, s.giorni.fila);
      s.giorni.tanti++;
      s.giorni.ultimo = d;
      pts += 10;
      righe.push(`+10 ${pl().day}`);
    }
    g.p += pts;
    g.n++;
    if (perf && giuste > 0) {
      g.perf = (g.perf || 0) + 1;
      s.perf++;
    }
    if (hard) s.hard++;
    s.tot += pts;
    s.n++;
    const nuovi = [];
    for (const o of ODZNAKY) {
      if (!s.odznaky[o.id] && o.test(s)) {
        s.odznaky[o.id] = d;
        if (!prima.odz.has(o.id)) nuovi.push(o);
      }
    }
    scrivi(s);
    mostra({ id, s, g, pts, righe, prima, nuovi });
    return pts;
  }
};
window.Punti = Punti;

/* Il riquadro che sale dal basso a fine partita: piccolo, si chiude da solo o toccando ovunque. */
function mostra({ id, s, g, pts, righe, prima, nuovi }) {
  const t = pl();
  document.querySelector('.pt-toast')?.remove();
  const box = el('div', 'pt-toast');
  box.setAttribute('role', 'status');
  const k = gradoDi(g.p);
  const [gcs, gtr] = nomeGrado(id, k);
  const top = el('div', 'pt-top');
  const rank = el('span', 'pt-rank');
  rank.append(el('b', '', gcs));
  if (gtr) rank.append(el('small', '', gtr));
  top.append(el('span', 'pt-plus', t.plus(pts)), rank);
  box.append(top, barra(g.p, GRADI, t));

  const fx = [];
  if (k > prima.grado) fx.push(['🎖️', t.newRank, gcs]);
  const kl = livelloDi(s.tot);
  if (kl > prima.liv) {
    fx.push(['🏆', t.newLevel, nomeLivello(kl)[0]]);
    for (const [cosa, at] of Object.entries(SBLOCCHI)) {
      if (at > prima.liv && at <= kl) fx.push(['🔓', t.unlock, SBLOCCO_NOMI[cosa][lang] || SBLOCCO_NOMI[cosa].it]);
    }
  }
  for (const o of nuovi) fx.push([o.ico, t.badge, lang === 'cs' ? o.cs : `${o.cs} · ${o[lang] || o.it}`]);
  for (const [ico, head, what] of fx) {
    const b = el('div', 'pt-new');
    b.append(el('span', 'pt-ico', ico), el('small', '', head), ' ', el('b', '', what));
    box.append(b);
  }
  box.append(el('div', 'pt-tot', [...righe, `${t.total}: ${t.pts(s.tot)} · ${nomeLivello(kl)[0]}`].join(' · ')));
  document.body.append(box);
  requestAnimationFrame(() => box.classList.add('in'));
  let gone = false;
  const bye = () => {
    if (gone) return;
    gone = true;
    removeEventListener('pointerdown', bye, true);
    box.classList.remove('in');
    setTimeout(() => box.remove(), 300);
  };
  /* Il primo tocco dopo un attimo lo chiude, ovunque sia: così non copre i pulsanti. */
  setTimeout(() => { if (!gone) addEventListener('pointerdown', bye, true); }, 400);
  setTimeout(bye, fx.length ? 20000 : 12000);
  /* La posizione si misura quando il riquadro è salito: prima sta sotto lo schermo. */
  if (fx.length) {
    setTimeout(() => {
      if (!box.isConnected) return;
      const r = box.getBoundingClientRect();
      fly(r.left + r.width / 2, r.top + 20, 22, 150, 60);
    }, 400);
  }
}

function barra(p, scala, t) {
  const wrap = el('div', 'pt-bar');
  const tr = tratto(p, scala);
  const fill = el('i');
  fill.style.width = tr ? `${Math.max(2, (tr[0] / tr[1]) * 100)}%` : '100%';
  const track = el('span', 'pt-track');
  track.append(fill);
  wrap.append(track, el('small', '', tr ? t.next(tr[1] - tr[0]) : t.top));
  return wrap;
}
Punti.barra = (p, scala) => barra(p, scala, pl());

/* Stile del riquadro: qui, così ogni gioco lo ha senza toccare i suoi CSS. */
(() => {
  const css = `
.pt-toast { position: fixed; left: 50%; bottom: 12px; z-index: 60; width: min(360px, calc(100vw - 32px)); box-sizing: border-box;
  transform: translate(-50%, 160%); transition: transform .35s cubic-bezier(.2,1.3,.5,1); padding: 10px 14px;
  background: var(--panel, #fff); color: var(--ink, #222); border-radius: 20px; border: 1px solid var(--line, #ddd);
  box-shadow: 0 4px 0 rgb(0 0 0 / .1), 0 12px 30px rgb(0 0 0 / .22); font-size: .88rem; cursor: pointer; }
.pt-toast.in { transform: translate(-50%, 0); }
.pt-top { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
.pt-plus { font: 800 1.45rem/1.1 var(--fun, var(--serif, sans-serif)); color: var(--accent, #c33); }
.pt-rank { text-align: right; }
.pt-rank b { font-size: .98rem; }
.pt-rank small { margin-left: 5px; }
.pt-rank small, .pt-bar small, .pt-new small { color: var(--muted, #777); }
.pt-bar { margin-top: 4px; }
.pt-track { display: block; height: 8px; border-radius: 999px; background: var(--bg, #eee); overflow: hidden; }
.pt-track i { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, var(--fx1, #f59), var(--fx2, #fc3)); }
.pt-bar small { display: block; font-size: .72rem; margin-top: 2px; }
.pt-new { margin-top: 5px; padding: 4px 9px; border-radius: 12px; background: var(--word, #fff3c4); font-size: .82rem; }
.pt-ico { margin-right: 5px; }
.pt-tot { margin-top: 5px; font-size: .72rem; color: var(--muted, #777); }
@media (prefers-reduced-motion: reduce) { .pt-toast { transition: none; } }`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.append(st);
})();
})();
