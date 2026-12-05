'use strict';

/* Testi e contenuti del gioco. */
const TR = {
  cs: {
    '← Menu': '← Menu',
    "Trova nella griglia il nome ceco di ogni figura. Le parole vanno in tutte le 8 direzioni: anche all’indietro, in su e in diagonale. Trascina il dito sulla parola, oppure tocca la prima e l'ultima lettera. Alla fine, fra le lettere rimaste, compare una frase nascosta.":
      'Najdi v mřížce české slovo ke každému obrázku. Slova vedou všemi osmi směry: i pozpátku, nahoru a šikmo. Přejeď prstem po slově, nebo klepni na první a poslední písmeno. Na konci se mezi zbylými písmeny objeví tajenka.',
    'Facile': 'Lehká',
    'Medio': 'Střední',
    'Difficile': 'Těžká',
    'Parole': 'Slova',
    'Lato della griglia': 'Strana mřížky',
    'Griglia': 'Mřížka',
    'Nuova griglia': 'Nová mřížka',
    'Bravo, le hai trovate tutte!': 'Výborně, všechno je nalezeno!',
    'Frase nascosta': 'Tajenka',
    'Gioca ancora': 'Hrát znovu',
    'Trovate: {n} di {m}': 'Nalezeno: {n} z {m}',
    'Questa parola non c’è tra le figure.': 'Toto slovo mezi obrázky není.',
    'Ora tocca l’ultima lettera.': 'Teď klepni na poslední písmeno.'
  },
  uk: {
    '← Menu': '← Меню',
    "Trova nella griglia il nome ceco di ogni figura. Le parole vanno in tutte le 8 direzioni: anche all’indietro, in su e in diagonale. Trascina il dito sulla parola, oppure tocca la prima e l'ultima lettera. Alla fine, fra le lettere rimaste, compare una frase nascosta.":
      'Знайди в сітці чеську назву кожної картинки. Слова йдуть у всіх 8 напрямках: також назад, угору й навскоси. Проведи пальцем по слову або торкнися першої й останньої літери. Наприкінці серед решти літер з’явиться прихована фраза.',
    'Facile': 'Легкі',
    'Medio': 'Середні',
    'Difficile': 'Складні',
    'Parole': 'Слова',
    'Lato della griglia': 'Сторона сітки',
    'Griglia': 'Сітка',
    'Nuova griglia': 'Нова сітка',
    'Bravo, le hai trovate tutte!': 'Чудово, усе знайдено!',
    'Frase nascosta': 'Прихована фраза',
    'Gioca ancora': 'Грати ще',
    'Trovate: {n} di {m}': 'Знайдено: {n} з {m}',
    'Questa parola non c’è tra le figure.': 'Цього слова немає серед картинок.',
    'Ora tocca l’ultima lettera.': 'Тепер торкнися останньої літери.'
  }
};

/* Frasi nascoste: si usa solo una che entra nelle lettere rimaste. */
const PHRASES = [
  { s: 'Výborně!', it: 'Ottimo!', uk: 'Чудово!', en: 'Excellent!' },
  { s: 'Dobrá práce!', it: 'Bel lavoro!', uk: 'Гарна робота!', en: 'Good work!' },
  { s: 'Umíš dobře česky!', it: 'Sai bene il ceco!', uk: 'Ти добре знаєш чеську!', en: 'You know Czech well!' },
  { s: 'Cvičení dělá mistra.', it: 'La pratica rende perfetti.', uk: 'Вправа робить майстра.', en: 'Practice makes perfect.' },
  { s: 'Bez práce nejsou koláče.', it: 'Senza lavoro non ci sono dolci.', uk: 'Без праці нема колачів.', en: 'No work, no cakes.' },
  { s: 'Kdo se bojí, nesmí do lesa.', it: 'Chi ha paura non entri nel bosco.', uk: 'Хто боїться, хай не йде до лісу.', en: 'Whoever is afraid shouldn\'t go into the forest.' },
  { s: 'Všude dobře, doma nejlépe.', it: 'Ovunque si sta bene, a casa meglio.', uk: 'Скрізь добре, а вдома найкраще.', en: 'It\'s good everywhere, but best at home.' }
];


/* English */
TR.en = {
  "← Menu": "← Menu",
  "Trova nella griglia il nome ceco di ogni figura. Le parole vanno in tutte le 8 direzioni: anche all’indietro, in su e in diagonale. Trascina il dito sulla parola, oppure tocca la prima e l'ultima lettera. Alla fine, fra le lettere rimaste, compare una frase nascosta.": "Find the Czech name of each picture in the grid. Words go in all 8 directions: also backwards, upwards and diagonally. Drag your finger across the word, or tap its first and last letter. At the end, a hidden sentence appears among the letters left over.",
  "Facile": "Easy",
  "Medio": "Medium",
  "Difficile": "Hard",
  "Parole": "Words",
  "Lato della griglia": "Grid size",
  "Griglia": "Grid",
  "Nuova griglia": "New grid",
  "Bravo, le hai trovate tutte!": "Well done, you found them all!",
  "Frase nascosta": "Hidden sentence",
  "Gioca ancora": "Play again",
  "Trovate: {n} di {m}": "Found: {n} of {m}",
  "Questa parola non c’è tra le figure.": "This word is not among the pictures.",
  "Ora tocca l’ultima lettera.": "Now tap the last letter."
};
