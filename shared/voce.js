'use strict';

/* Voce ceca e numeri in lettere, comuni ai giochi che parlano (Čísla, Poslech) e a Rodina per i prezzi.
   Si carica dopo core.js. La pagina ha <p id="voiceInfo"> e nel suo TR le traduzioni dei tre avvisi;
   chiama startVoice() all'avvio. */

const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
let czVoice = null;
/* Il pulsante che si accende mentre la voce parla: la pagina può cambiarlo. */
const voce = { btn: slow => $(slow ? 'slowBtn' : 'sayBtn') };

/* Si cerca una voce ceca (meglio Google); se non c'è si prova lo stesso con la lingua cs-CZ. */
function findVoice() {
  if (canSpeak) {
    const list = speechSynthesis.getVoices();
    czVoice = list.find(v => /^cs/i.test(v.lang) && /google/i.test(v.name)) || list.find(v => /^cs/i.test(v.lang)) || null;
  }
  renderVoice();
}
function renderVoice() {
  const box = $('voiceInfo');
  if (!box) return;
  if (!canSpeak) {
    box.textContent = T('Questo browser non sa leggere ad alta voce: prova con Chrome, Edge o Safari.');
    box.className = 'warn';
  } else if (czVoice) {
    box.textContent = T('Voce ceca: {v}', { v: czVoice.name });
    box.className = '';
  } else {
    box.textContent = T('Non trovo una voce ceca su questo dispositivo. Il gioco prova lo stesso, ma la pronuncia potrebbe essere sbagliata. Su Windows: Impostazioni → Ora e lingua → Voce → Aggiungi voci → Čeština. Su Android: Impostazioni → Sintesi vocale → Google → installa il ceco.');
    box.className = 'warn';
  }
}
function startVoice() {
  findVoice();
  if (canSpeak) speechSynthesis.addEventListener?.('voiceschanged', findVoice);
}
function speak(text, slow) {
  if (!canSpeak) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'cs-CZ';
  if (czVoice) u.voice = czVoice;
  u.rate = slow ? 0.6 : 0.9;
  const btn = voce.btn(slow);
  if (btn) {
    u.onstart = () => btn.classList.add('speaking');
    u.onend = u.onerror = () => btn.classList.remove('speaking');
  }
  speechSynthesis.speak(u);
}

/* I numeri in parole, come si contano: 21 = dvacet jedna, 200 = dvě stě, 5000 = pět tisíc, 2 000 000 = dva miliony. */
const UNIT = ['', 'jedna', 'dva', 'tři', 'čtyři', 'pět', 'šest', 'sedm', 'osm', 'devět'];
const TEEN = ['deset', 'jedenáct', 'dvanáct', 'třináct', 'čtrnáct', 'patnáct', 'šestnáct', 'sedmnáct', 'osmnáct', 'devatenáct'];
const TENS = ['', '', 'dvacet', 'třicet', 'čtyřicet', 'padesát', 'šedesát', 'sedmdesát', 'osmdesát', 'devadesát'];
const HUNDREDS = ['', 'sto', 'dvě stě', 'tři sta', 'čtyři sta', 'pět set', 'šest set', 'sedm set', 'osm set', 'devět set'];

function under1000(n) {
  const out = [];
  if (n >= 100) out.push(HUNDREDS[Math.floor(n / 100)]);
  const t = n % 100;
  if (t >= 20) out.push(TENS[Math.floor(t / 10)] + (t % 10 ? ' ' + UNIT[t % 10] : ''));
  else if (t >= 10) out.push(TEEN[t - 10]);
  else if (t > 0) out.push(UNIT[t]);
  return out.join(' ');
}
function words(n) {
  if (n === 0) return 'nula';
  if (n >= 1000000) {
    const m = Math.floor(n / 1000000);
    const head = m === 1 ? 'milion' : m <= 4 ? `${UNIT[m]} miliony` : `${under1000(m)} milionů`;
    return n % 1000000 ? `${head} ${words(n % 1000000)}` : head;
  }
  const th = Math.floor(n / 1000);
  const out = [];
  if (th === 1) out.push('tisíc');
  else if (th >= 2 && th <= 4) out.push(`${UNIT[th]} tisíce`);
  else if (th) out.push(`${under1000(th)} tisíc`);
  if (n % 1000) out.push(under1000(n % 1000));
  return out.join(' ');
}
