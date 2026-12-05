'use strict';

/* Base comune a tutti i giochi. Si carica prima del codice del gioco.
   Il gioco definisce, se gli servono:
   - TR = { cs: {...}, uk: {...}, en: {...} }: traduzioni, con l'italiano come chiave;
   - onLang(): cosa ridisegnare quando cambia la lingua. */

const $ = id => document.getElementById(id);

/* Crea un elemento con classe e testo. */
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};

const rnd = n => Math.floor(Math.random() * n);
const any = a => a[rnd(a.length)];
const shuffle = a => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = rnd(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/* Le lettere di una parola ceca: CH è una lettera sola ("chata" -> ch, a, t, a). */
const pismena = w => w.match(/ch|./gisu) || [];

/* Salvataggi: ogni gioco ha il suo prefisso. Se il browser li blocca, il gioco funziona lo stesso. */
function makeStore(prefix) {
  return {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(prefix + key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(prefix + key, JSON.stringify(value)); } catch (e) { /* solo per questa sessione */ }
    }
  };
}

/* Lingua: quella scelta vale per tutti i giochi. */
let LANGS = [['it', 'IT', 'Italiano'], ['cs', 'CZ', 'Čeština'], ['uk', 'UA', 'Українська'], ['en', 'EN', 'English']];
const LANG_KEY = 'cestina.lang';
const readLang = () => {
  try { return localStorage.getItem(LANG_KEY); } catch (e) { return null; }
};
const urlLang = new URLSearchParams(location.search).get('lang');
/* Alla prima visita: la lingua del telefono o del computer (ceco, ucraino, italiano), altrimenti inglese. */
const deviceLang = () => {
  const map = { cs: 'cs', sk: 'cs', uk: 'uk', it: 'it', en: 'en' };
  for (const l of navigator.languages || [navigator.language || '']) {
    const code = map[String(l).slice(0, 2).toLowerCase()];
    if (code) return code;
  }
  return 'en';
};
const pickLang = () => [urlLang, readLang(), deviceLang(), 'en'].find(l => LANGS.some(x => x[0] === l)) || LANGS[0][0];
let lang = pickLang();
/* La lingua del menu può essere diversa, se una pagina non ha quella scelta. */
let menuLang = urlLang || readLang() || lang;

/* Per chi lo controlla: i testi senza traduzione trovati finora. */
window.Core = { missing: new Set() };

/* L'inglese di un testo italiano dei dati: sta in TR.en del gioco, con l'italiano come chiave. */
const toEn = it => {
  const en = typeof TR !== 'undefined' && TR.en ? TR.en[it] : undefined;
  if (en === undefined) {
    window.Core.missing.add(it);
    return it;
  }
  return en;
};
/* Un testo dei dati che ha l'italiano e l'ucraino accanto: in inglese si cerca in TR.en. */
const itUk = (it, uk) => (lang === 'uk' ? uk : lang === 'en' ? toEn(it) : it);
/* Lo stesso per un oggetto con i campi it, uk e, se c'è, en. */
const trObj = o => (lang === 'en' && o.en !== undefined ? o.en : itUk(o.it, o.uk));
/* Un oggetto con cs, it, uk (ed en): il testo nella lingua scelta. */
const inLang = o => (lang === 'cs' ? o.cs : trObj(o));

const T = (s, vars = {}) => {
  let out = s;
  if (lang !== 'it') {
    out = TR[lang][s];
    if (out === undefined) {
      window.Core.missing.add(s);
      out = s;
    }
  }
  /* Con una funzione: un "$" nel valore resta com'è. */
  for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, () => v);
  return out;
};

/* Limita le lingue di questa pagina: va chiamata prima di buildLangs. */
function onlyLangs(codes) {
  LANGS = LANGS.filter(x => codes.includes(x[0]));
  lang = pickLang();
}

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(e => {
    e.dataset.t = e.dataset.t || e.innerHTML;
    e.innerHTML = T(e.dataset.t);
  });
  document.querySelectorAll('[data-ta]').forEach(e => {
    e.dataset.ta = e.dataset.ta || e.getAttribute('aria-label');
    e.setAttribute('aria-label', T(e.dataset.ta));
    if (e.title) e.title = T(e.dataset.ta);
  });
  document.querySelectorAll('.only-tr').forEach(e => { e.hidden = lang === 'cs'; });
  const menu = $('menuLink');
  if (menu) {
    /* Si torna nella sezione del menu da cui si è partiti. */
    let sez = '';
    try { sez = sessionStorage.getItem('cestina.sez') || ''; } catch (e) { /* niente */ }
    menu.href = `index.html?lang=${menuLang}${sez ? `#${sez}` : ''}`;
  }
  const box = $('langs');
  if (box) {
    for (const b of box.querySelectorAll('[data-lang]')) b.setAttribute('aria-checked', String(b.dataset.lang === lang));
    const now = box.querySelector('.lang-now');
    if (now) now.textContent = (LANGS.find(x => x[0] === lang) || LANGS[0])[1];
  }
  if (typeof onLang === 'function') onLang();
}

function setLang(code) {
  lang = code;
  menuLang = code;
  try { localStorage.setItem(LANG_KEY, code); } catch (e) { /* solo per questa sessione */ }
  /* Altrimenti, ricaricando, vincerebbe di nuovo il ?lang= dell'indirizzo. */
  try {
    const u = new URL(location.href);
    u.searchParams.set('lang', code);
    history.replaceState(null, '', u);
  } catch (e) { /* indirizzo non modificabile: resta la scelta salvata */ }
  applyLang();
}

/* Il pulsante "Language" apre il menu con le lingue. */
function buildLangs() {
  const box = $('langs');
  box.className = 'langs';
  box.removeAttribute('role');
  const open = el('button', 'lang-btn');
  open.type = 'button';
  open.setAttribute('aria-haspopup', 'menu');
  open.setAttribute('aria-expanded', 'false');
  open.append('Language ', el('b', 'lang-now'), el('span', 'lang-arrow', '▾'));
  const menu = el('div', 'lang-menu');
  menu.setAttribute('role', 'menu');
  menu.hidden = true;
  const show = yes => {
    menu.hidden = !yes;
    open.setAttribute('aria-expanded', String(yes));
  };
  open.addEventListener('click', () => show(menu.hidden));
  for (const [code, , name] of LANGS) {
    const b = el('button', '', name);
    b.type = 'button';
    b.dataset.lang = code;
    b.lang = code;
    b.setAttribute('role', 'menuitemradio');
    b.addEventListener('click', () => {
      show(false);
      setLang(code);
      open.focus();
    });
    menu.append(b);
  }
  document.addEventListener('click', e => { if (!box.contains(e.target)) show(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.hidden) {
      show(false);
      open.focus();
    }
  });
  box.append(open, menu);
  /* Solo il menu: il resto della pagina lo traduce applyLang, che il gioco chiama quando è pronto. */
  open.querySelector('.lang-now').textContent = (LANGS.find(x => x[0] === lang) || LANGS[0])[1];
  for (const b of menu.children) b.setAttribute('aria-checked', String(b.dataset.lang === lang));
}

/* Tema: si sceglie nel menu e vale per tutti i giochi. Questo file sta nell'<head>,
   così il tema è già attivo prima che la pagina si disegni. */
const SKINS = ['caramelle', 'classico', 'verde', 'pastello', 'ufficiale', 'mare', 'tramonto', 'oro'];
const readSetting = key => {
  try { return localStorage.getItem(key); } catch (e) { return null; }
};
const saveSetting = (key, value) => {
  try { localStorage.setItem(key, value); } catch (e) { /* solo per questa sessione */ }
};
/* 'cestina.aspetto' dal 25/11: il tema Caramelle (da videogioco) è il nuovo predefinito per tutti. */
let skin = SKINS.includes(readSetting('cestina.aspetto')) ? readSetting('cestina.aspetto') : 'caramelle';

function applySkin() {
  const root = document.documentElement;
  if (skin === 'classico') {
    delete root.dataset.skin;
    delete root.dataset.theme;
  } else {
    root.dataset.skin = skin;
    /* I temi hanno i loro colori: il tema scuro del sistema vale solo per il classico. */
    root.dataset.theme = 'light';
  }
}
function setSkin(name) {
  skin = name;
  saveSetting('cestina.aspetto', name);
  applySkin();
}
applySkin();

/* Effetti: piccoli pezzi colorati che volano via. Chi ha chiesto meno movimento non li vede. */
function fly(x, y, count, reach, fall) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let box = $('fx');
  if (!box) {
    box = el('div');
    box.id = 'fx';
    box.setAttribute('aria-hidden', 'true');
    document.body.append(box);
  }
  for (let i = 0; i < count; i++) {
    const bit = el('i');
    const angle = Math.random() * Math.PI * 2;
    const dist = reach * (0.5 + Math.random() * 0.6);
    bit.style.left = `${x}px`;
    bit.style.top = `${y}px`;
    bit.style.setProperty('--x', `${Math.cos(angle) * dist}px`);
    bit.style.setProperty('--y', `${Math.sin(angle) * dist + fall}px`);
    bit.style.setProperty('--r', `${rnd(540) - 270}deg`);
    bit.style.background = `var(--fx${i % 4 + 1})`;
    bit.addEventListener('animationend', () => bit.remove());
    box.append(bit);
  }
}

/* Piccole scintille da un elemento, per una risposta giusta. */
function sparkle(target) {
  const r = target.getBoundingClientRect();
  if (r.width) fly(r.left + r.width / 2, r.top + r.height / 2, 10, 60, 0);
}

/* Coriandoli e la melodia del gioco, per un gioco finito bene. */
function celebrate() {
  sfx.win();
  const w = document.documentElement.clientWidth;
  for (const x of [0.25, 0.5, 0.75]) fly(w * x, innerHeight * 0.3, 16, 170, 130);
}

/* Uso offline e installazione (PWA): solo sul sito vero, non da file né dentro un'anteprima. */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && window.top === window
    && !/claude|anthropic/.test(location.hostname)) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
