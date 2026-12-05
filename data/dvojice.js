'use strict';

/* Testi del gioco Dvojice (prima si chiamava Pexeso), per due giocatori. Figure e parole vengono da slovnik.js. */
const TR = {
 "cs": {
  "← Menu": "← Menu",
  "Coppie di carte": "Dvojice",
  "Per due giocatori, Blu e Rosso. A turno girate due carte: cercate la figura e la sua parola ceca. Se trovi una coppia giochi ancora, se sbagli tocca all'altro. Vince chi trova più coppie.": "Pro dva hráče, Modrého a Červeného. Střídavě otáčíte dvě karty a hledáte obrázek a jeho české slovo. Když najdeš dvojici, hraješ znovu, když se spleteš, hraje druhý. Vyhrává ten, kdo najde víc dvojic.",
  "Livello": "Úroveň",
  "Facile: 6 coppie, parole semplici": "Lehká: 6 dvojic, jednoduchá slova",
  "Medio: 8 coppie": "Střední: 8 dvojic",
  "Difficile: 10 coppie, parole rare": "Těžká: 10 dvojic, méně častá slova",
  "Gioca": "Hrát",
  "Blu": "Modrý",
  "Rosso": "Červený",
  "Turno: {p}": "Na tahu: {p}",
  "Vince {p}!": "Vyhrává {p}!",
  "Pareggio!": "Remíza!",
  "Le parole di questa partita:": "Slova z této hry:",
  "Ancora": "Znovu",
  "Cambia livello": "Změnit úroveň"
 },
 "uk": {
  "← Menu": "← Меню",
  "Coppie di carte": "Пари",
  "Per due giocatori, Blu e Rosso. A turno girate due carte: cercate la figura e la sua parola ceca. Se trovi una coppia giochi ancora, se sbagli tocca all'altro. Vince chi trova più coppie.": "Для двох гравців, Синього й Червоного. По черзі перевертайте по дві картки: шукайте малюнок і його чеське слово. Якщо знайшов пару, ходиш ще раз, якщо помилився, ходить інший. Перемагає той, хто знайде більше пар.",
  "Livello": "Рівень",
  "Facile: 6 coppie, parole semplici": "Легкий: 6 пар, прості слова",
  "Medio: 8 coppie": "Середній: 8 пар",
  "Difficile: 10 coppie, parole rare": "Складний: 10 пар, рідші слова",
  "Gioca": "Грати",
  "Blu": "Синій",
  "Rosso": "Червоний",
  "Turno: {p}": "Хід: {p}",
  "Vince {p}!": "Перемагає {p}!",
  "Pareggio!": "Нічия!",
  "Le parole di questa partita:": "Слова з цієї гри:",
  "Ancora": "Ще раз",
  "Cambia livello": "Змінити рівень"
 }
};

/* English */
TR.en = {
  "← Menu": "← Menu",
  "Coppie di carte": "Pairs",
  "Per due giocatori, Blu e Rosso. A turno girate due carte: cercate la figura e la sua parola ceca. Se trovi una coppia giochi ancora, se sbagli tocca all'altro. Vince chi trova più coppie.": "For two players, Blue and Red. Take turns turning over two cards: look for the picture and its Czech word. If you find a pair you play again, if you miss it's the other player's turn. Whoever finds more pairs wins.",
  "Livello": "Level",
  "Facile: 6 coppie, parole semplici": "Easy: 6 pairs, simple words",
  "Medio: 8 coppie": "Medium: 8 pairs",
  "Difficile: 10 coppie, parole rare": "Hard: 10 pairs, rare words",
  "Gioca": "Play",
  "Blu": "Blue",
  "Rosso": "Red",
  "Turno: {p}": "Turn: {p}",
  "Vince {p}!": "{p} wins!",
  "Pareggio!": "It's a draw!",
  "Le parole di questa partita:": "The words in this game:",
  "Ancora": "Again",
  "Cambia livello": "Change level"
};
