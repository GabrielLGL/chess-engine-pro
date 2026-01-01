import { Piece } from './Piece.js';

export class Bishop extends Piece {
    constructor(color) { super(color, 'bishop'); }

    isValidMove(start, end, board) {
        // Diagonale uniquement
        if (Math.abs(start.x - end.x) !== Math.abs(start.y - end.y)) return false;
        return board.isPathClear(start, end);
    }
}