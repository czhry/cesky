'use strict';

/* Suoni. Si carica dopo core.js. Ogni pagina dice chi è con <html data-game="...">:
   ha uno strumento, un clic, varianti per la risposta giusta e una melodia di vittoria tutti suoi.
   Per cambiare il suono di un gioco basta toccare la sua riga in GAME_SOUNDS. */

/* Tutto basso apposta: non alzare senza provare a orecchio. */
const VOLUME = 0.03;
const CLICK_VOLUME = 0.01;

/* p: armonici [rapporto, intensità]. a: attacco. d: durata della coda. */
const INSTRUMENTS = {
  soft: { p: [[1, 1]], a: 0.003, d: 0.2 },
  bell: { p: [[1, 1], [2.01, 0.35], [3.01, 0.12]], a: 0.003, d: 0.7 },
  glass: { p: [[1, 1], [2.76, 0.3], [5.4, 0.1]], a: 0.002, d: 0.5 },
  kalimba: { p: [[1, 1], [3.1, 0.18]], a: 0.002, d: 0.32 },
  marimba: { p: [[1, 1], [4, 0.22]], a: 0.002, d: 0.24 },
  block: { p: [[1, 1], [2.4, 0.3]], a: 0.001, d: 0.09 },
  pluck: { type: 'triangle', p: [[1, 1], [2, 0.25]], a: 0.002, d: 0.2 },
  pizz: { type: 'triangle', p: [[1, 1], [3, 0.1]], a: 0.001, d: 0.11 },
  harp: { type: 'triangle', p: [[1, 1], [2, 0.4], [3, 0.12]], a: 0.004, d: 0.45 },
  flute: { p: [[1, 1], [2, 0.12]], a: 0.05, d: 0.3 },
  reed: { type: 'triangle', p: [[1, 1], [2, 0.3], [3, 0.15]], a: 0.02, d: 0.22 },
  /* Solo per i clic: brevissimi. */
  tick: { p: [[1, 1]], a: 0.001, d: 0.016 },
  tock: { type: 'triangle', p: [[1, 1]], a: 0.001, d: 0.022 },
  wood: { p: [[1, 1], [2.4, 0.3]], a: 0.001, d: 0.03 }
};

/* root: nota di partenza in Hz. step: secondi fra le note. Le melodie sono semitoni rispetto a root. */
const GAME_SOUNDS = {
  index: { inst: 'soft', root: 739.99, step: 0.08, click: [1200, 'tick'], good: [[5, 0]], win: [-7, 0, -3, 5], bad: [-24, -29] },
  smik: { inst: 'pluck', root: 392, step: 0.06, click: [950, 'tock'], good: [[0, 7], [0, 12], [7, 12]], win: [0, 7, 12, 19, 24], bad: [-5, -12] },
  'pet-pismen': { inst: 'kalimba', root: 523.25, step: 0.1, click: [1500, 'tick'], good: [[0, 4], [0, 7], [4, 9]], win: [0, 2, 4, 7, 9, 12], bad: [-3, -8] },
  osmismerka: { inst: 'glass', root: 1046.5, step: 0.09, click: [1800, 'tick'], good: [[7, 0], [12, 7], [4, 12]], win: [12, 7, 4, 0, 4, 7, 12], bad: [-12, -17] },
  krizovky: { inst: 'marimba', root: 440, step: 0.08, click: [760, 'wood'], good: [[0, 3, 7], [7, 3, 0], [3, 7, 12]], win: [0, 3, 7, 10, 12, 15], bad: [-2, -7] },
  'ten-ta-to': { inst: 'block', root: 493.88, step: 0.075, click: [560, 'wood'], good: [[0, 0, 7], [7, 7, 0], [5, 7, 12]], win: [0, 0, 5, 5, 12, 12], bad: [-7, -12] },
  'sedm-padu': { inst: 'bell', root: 587.33, step: 0.13, click: [1000, 'tick'], good: [[0, 7], [0, 5], [5, 12]], win: [12, 7, 4, 0, 7, 12, 19], bad: [-12, -13] },
  sklonovani: { inst: 'harp', root: 466.16, step: 0.09, click: [1250, 'wood'], good: [[0, 3, 10], [0, 10, 15], [3, 7, 10]], win: [0, 3, 7, 10, 15, 19, 22], bad: [-2, -11] },
  casovani: { inst: 'pizz', root: 880, step: 0.05, click: [1300, 'tock'], good: [[0, 4, 7], [7, 4, 7], [0, 7, 12]], win: [0, 4, 7, 4, 7, 12], bad: [-9, -14] },
  'vidove-pary': { inst: 'harp', root: 349.23, step: 0.07, click: [500, 'tock'], good: [[0, 4, 7, 12], [0, 7, 12], [4, 7, 11]], win: [0, 4, 7, 11, 12, 16, 19], bad: [-1, -6] },
  slovosled: { inst: 'kalimba', root: 329.63, step: 0.085, click: [820, 'wood'], good: [[0, 2, 4], [0, 2, 7], [2, 4, 9]], win: [0, 2, 4, 5, 7, 9, 11, 12], bad: [-4, -5] },
  cteni: { inst: 'flute', root: 440, step: 0.14, click: [380, 'tock'], good: [[0, 5]], win: [0, 5, 9, 12], bad: [-12] },
  rozumeni: { inst: 'flute', root: 622.25, step: 0.16, click: [1100, 'wood'], good: [[0, 4], [9, 0], [5, 12]], win: [0, 7, 4, 12], bad: [-8, -13] },
  hnizda: { inst: 'bell', root: 554.37, step: 0.09, click: [880, 'wood'], good: [[0, 7, 12], [0, 4, 9], [5, 9, 12]], win: [0, 7, 12, 16, 19, 24], bad: [-4, -9] },
  'kolo-pismen': { inst: 'glass', root: 783.99, step: 0.07, click: [1400, 'wood'], good: [[0, 4, 7, 12], [0, 5, 9], [7, 11, 14]], win: [0, 4, 7, 12, 16, 19, 24], bad: [-6, -11] },
  'souboj-slov': { inst: 'pizz', root: 698.46, step: 0.08, click: [640, 'tick'], good: [[0, 7], [0, 4, 7], [5, 9]], win: [0, 4, 7, 0, 7, 12, 16], bad: [-1, -13] },
  hodiny: { inst: 'glass', root: 659.25, step: 0.11, click: [2000, 'tock'], good: [[0, 12], [7, 19], [0, 7, 12]], win: [0, 12, 7, 19, 12, 24], bad: [-7, -19] },
  cisla: { inst: 'marimba', root: 392, step: 0.09, click: [1350, 'tick'], good: [[0, 2, 4], [4, 2, 0, 7], [0, 4, 9]], win: [0, 2, 4, 7, 9, 7, 12], bad: [-6, -18] },
  ypsilon: { inst: 'pluck', root: 587.33, step: 0.07, click: [1700, 'wood'], good: [[0, 5], [5, 0, 12], [0, 12]], win: [0, 5, 12, 5, 12, 17, 24], bad: [-3, -15] },
  poslech: { inst: 'flute', root: 523.25, step: 0.12, click: [900, 'tick'], good: [[0, 7, 12], [5, 9], [0, 4, 7, 12]], win: [0, 4, 7, 9, 12, 16], bad: [-2, -14] },
  'slovo-ze-slova': { inst: 'kalimba', root: 659.25, step: 0.07, click: [1300, 'tick'], good: [[0, 4], [0, 7], [4, 11]], win: [0, 4, 7, 11, 14, 19], bad: [-5, -10] },
  'retez-slov': { inst: 'pluck', root: 587.33, step: 0.07, click: [1100, 'wood'], good: [[0, 5], [0, 7], [5, 12]], win: [0, 5, 7, 12, 17], bad: [-7, -12] },
  'slovni-ping-pong': { inst: 'block', root: 392, step: 0.06, click: [700, 'tock'], good: [[0, 12], [0, 7, 0], [12, 7]], win: [0, 4, 7, 12, 7, 12, 19], bad: [-8, -20] },
  protiklady: { inst: 'bell', root: 830.61, step: 0.075, click: [1150, 'wood'], good: [[0, 12, 7], [9, 2], [-5, 4, 11]], win: [0, 7, 0, 7, 12, 19], bad: [-7, -9] },
  kviz: { inst: 'reed', root: 440, step: 0.1, click: [1050, 'tick'], good: [[0, 4, 7, 12], [12, 7], [5, 9, 12]], win: [0, 5, 9, 12, 9, 12, 17], bad: [-5, -17] },
  dvojice: { inst: 'harp', root: 659.25, step: 0.06, click: [1900, 'tock'], good: [[0, 4], [7, 11], [4, 7, 12]], win: [12, 11, 7, 4, 0, 4, 7, 12], bad: [-1, -5] },
  prislovi: { inst: 'flute', root: 392, step: 0.13, click: [600, 'wood'], good: [[0, 3, 7], [7, 10], [3, 7, 12]], win: [0, 3, 7, 10, 12, 15], bad: [-4, -16] },
  kalendar: { inst: 'bell', root: 440, step: 0.09, click: [2300, 'wood'], good: [[0, 5, 9], [9, 5], [0, 9, 14]], win: [0, 5, 9, 14, 9, 14, 17], bad: [-9, -12] },
  vid: { inst: 'marimba', root: 349.23, step: 0.08, click: [2600, 'tock'], good: [[0, 7, 4], [4, 11], [0, 4, 11]], win: [0, 4, 7, 11, 14, 11, 7], bad: [-10, -13] },
  'co-je-to': { inst: 'glass', root: 587.33, step: 0.08, click: [2450, 'tick'], good: [[0, 9], [4, 9, 16], [0, 4, 9]], win: [0, 4, 9, 12, 16, 21], bad: [-11, -15] },
  'kde-kam': { inst: 'kalimba', root: 493.88, step: 0.09, click: [2150, 'tock'], good: [[0, 7, 14], [2, 9], [0, 5, 14]], win: [0, 2, 7, 9, 14, 19], bad: [-5, -14] },
  'minuly-cas': { inst: 'pluck', root: 329.63, step: 0.08, click: [1550, 'tick'], good: [[0, 3, 7], [7, 3], [0, 7, 15]], win: [0, 3, 7, 12, 15, 19], bad: [-6, -9] },
  sedmikraska: { inst: 'kalimba', root: 698.46, step: 0.07, click: [1750, 'tock'], good: [[0, 2], [4, 7], [2, 9]], win: [0, 2, 4, 9, 7, 12, 14], bad: [-3, -7] },
  zajmena: { inst: 'block', root: 587.33, step: 0.07, click: [3000, 'tock'], good: [[0, 4, 12], [7, 4], [0, 12, 16]], win: [0, 4, 7, 12, 16, 12, 19], bad: [-4, -12] },
  rodina: { inst: 'pizz', root: 587.33, step: 0.1, click: [3300, 'tick'], good: [[0, 7], [4, 11], [0, 4, 7]], win: [0, 4, 7, 12, 16, 19], bad: [-5, -12] },
  'den-v-praze': { inst: 'reed', root: 293.66, step: 0.12, click: [450, 'tock'], good: [[0, 4, 7], [7, 12], [0, 5, 9]], win: [0, 4, 7, 12, 7, 12], bad: [-3, -10] }
};

const gameId = document.documentElement.dataset.game;
const voice = GAME_SOUNDS[gameId] || GAME_SOUNDS.index;

let soundOn = readSetting('cestina.sound') !== 'off';
let audioCtx = null;

const hz = (root, semitones) => root * 2 ** (semitones / 12);

/* Suona una nota su un contesto audio: serve anche ai test, che registrano senza altoparlanti. */
function playNote(ctx, out, freq, at, instrument, volume) {
  const inst = INSTRUMENTS[instrument];
  const total = inst.p.reduce((sum, [, amp]) => sum + amp, 0);
  for (const [ratio, amp] of inst.p) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = inst.type || 'sine';
    o.frequency.value = freq * ratio;
    g.gain.setValueAtTime(0.00001, at);
    g.gain.linearRampToValueAtTime(volume * amp / total, at + inst.a);
    g.gain.exponentialRampToValueAtTime(0.00001, at + inst.a + inst.d);
    o.connect(g).connect(out);
    o.start(at);
    o.stop(at + inst.a + inst.d + 0.02);
  }
}

/* Una melodia: elenco di semitoni rispetto alla nota di partenza del gioco. */
function playTune(ctx, out, start, v, notes, instrument = v.inst, volume = VOLUME) {
  notes.forEach((s, i) => playNote(ctx, out, hz(v.root, s), start + i * v.step, instrument, volume));
}

function withAudio(fn) {
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    fn(audioCtx, audioCtx.destination, audioCtx.currentTime + 0.005);
  } catch (e) { /* audio non disponibile */ }
}

/* Mai la stessa variante due volte di fila. */
let lastGood = -1;
function nextGood() {
  const n = voice.good.length;
  lastGood = n > 1 ? (lastGood + 1 + rnd(n - 1)) % n : 0;
  return voice.good[lastGood];
}

const sfx = {
  good() { withAudio((c, o, t) => playTune(c, o, t, voice, nextGood())); },
  bad() { withAudio((c, o, t) => playTune(c, o, t, voice, voice.bad, 'soft')); },
  win() { withAudio((c, o, t) => playTune(c, o, t, voice, voice.win)); },
  /* Passaggio di livello e serie: l'inizio della melodia di vittoria. */
  level() { withAudio((c, o, t) => playTune(c, o, t, voice, voice.win.slice(0, 3))); },
  combo() { withAudio((c, o, t) => playTune(c, o, t, voice, voice.win.slice(0, 4))); }
};

function renderSound() {
  $('soundBtn').textContent = soundOn ? '🔊' : '🔇';
  $('soundBtn').setAttribute('aria-pressed', String(soundOn));
}
function setSound(on) {
  soundOn = on;
  saveSetting('cestina.sound', on ? 'on' : 'off');
}
function setupSound() {
  renderSound();
  $('soundBtn').addEventListener('click', () => {
    setSound(!soundOn);
    renderSound();
    $('soundBtn').blur();
  });
}

/* Clic appena percettibile su pulsanti e collegamenti. */
document.addEventListener('pointerdown', e => {
  if (!e.target.closest('button, a, label')) return;
  withAudio((c, o, t) => playNote(c, o, voice.click[0], t, voice.click[1], CLICK_VOLUME));
}, true);
