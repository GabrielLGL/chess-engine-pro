import { Piece } from './Piece.js';

export class Rook extends Piece {
    constructor(color) {
        super(color, 'rook');
    }

    isValidMove(start, end, board) {
        // 1. Mouvement en ligne droite uniquement
        if (start.x !== end.x && start.y !== end.y) {
            return false;
        }
        // 2. Uniquement si le chemin est libre
        return board.isPathClear(start, end);
    }
}