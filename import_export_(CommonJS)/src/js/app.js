const  { Game, GameSavingData } = require('./game');
const loadGame = require('./game').readGameSaving;
const saveGame = require('./game').writeGameSaving;

const game = new Game();
game.start();
