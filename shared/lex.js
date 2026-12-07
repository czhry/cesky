'use strict';
/* Tutte le forme delle parole ceche da 4 a 12 lettere (data/slova.js, 3 MB, dai Czech CC0 dictionaries).
   Si caricano solo quando un gioco le chiede con loadLex(). LEX[L] = le parole di L lettere una dopo
   l'altra, in ordine, con CH scritto '#'. Se il file non arriva (senza rete e senza copia salvata)
   LEX resta vuoto e i giochi usano solo il loro dizionario. */
let LEX = null;
let lexLoading = false;
const lexWaiting = [];

function decodeLex() {
  LEX = {};
  for (const part of SLOVA_CS.split('|')) {
    const eq = part.indexOf('=');
    const L = Number(part.slice(0, eq));
    const out = [];
    let prev = '';
    let i = eq + 1;
    while (i < part.length) {
      const keep = part.charCodeAt(i) - 65;
      let j = i + 1;
      /* Le maiuscole aprono una parola nuova; # (CH) e le minuscole no. */
      while (j < part.length && !(part.charCodeAt(j) >= 65 && part.charCodeAt(j) <= 90)) j++;
      prev = prev.slice(0, keep) + part.slice(i + 1, j);
      out.push(prev);
      i = j;
    }
    LEX[L] = out.join('');
  }
}

/* done() si chiama quando la lista è pronta (o quando non è arrivata). */
function loadLex(done) {
  if (LEX) {
    if (done) done();
    return;
  }
  if (done) lexWaiting.push(done);
  if (lexLoading) return;
  const finish = () => {
    lexLoading = false;
    if (typeof SLOVA_CS !== 'undefined') decodeLex();
    else LEX = {};
    lexWaiting.splice(0).forEach(f => f());
  };
  if (typeof SLOVA_CS !== 'undefined') return finish();
  lexLoading = true;
  const sc = document.createElement('script');
  sc.src = 'data/slova.js';
  sc.onload = finish;
  sc.onerror = finish;
  document.head.append(sc);
}

const lexKey = w => w.replace(/ch/g, '#');

/* La parola (minuscola) è una forma ceca vera? */
function lexHas(w) {
  const key = lexKey(w);
  const L = key.length;
  const S = LEX && LEX[L];
  if (!S) return false;
  let lo = 0;
  let hi = S.length / L - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const x = S.substr(mid * L, L);
    if (x === key) return true;
    if (x < key) lo = mid + 1;
    else hi = mid - 1;
  }
  return false;
}

/* Le forme vere scritte come w senza segni (zena → žena, ženě...). Le mappe si fanno una volta per lunghezza. */
const lexPlainMaps = {};
function lexFindPlain(w) {
  const key = lexPlain(lexKey(w));
  const L = key.length;
  const S = LEX && LEX[L];
  if (!S) return [];
  if (!lexPlainMaps[L]) {
    const map = new Map();
    for (let i = 0; i < S.length; i += L) {
      const form = S.substr(i, L);
      const p = lexPlain(form);
      if (map.has(p)) map.get(p).push(form);
      else map.set(p, [form]);
    }
    lexPlainMaps[L] = map;
  }
  return (lexPlainMaps[L].get(key) || []).map(x => x.replace(/#/g, 'ch'));
}

/* Senza segni: s e š contano uguali. Gli insiemi si fanno una volta per lunghezza. */
const lexPlainSets = {};
const lexPlain = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
function lexHasPlain(w) {
  const key = lexPlain(lexKey(w));
  const L = key.length;
  const S = LEX && LEX[L];
  if (!S) return false;
  if (!lexPlainSets[L]) {
    const set = new Set();
    for (let i = 0; i < S.length; i += L) set.add(lexPlain(S.substr(i, L)));
    lexPlainSets[L] = set;
  }
  return lexPlainSets[L].has(key);
}
