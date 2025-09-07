import Game, {
    GameSavingData,
    readGameSaving,
    writeGameSaving
} from './game.js'

export const game = new Game();
game.start();