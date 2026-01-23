import { Piece } from './Piece.js';

export class Bishop extends Piece {
    // Initialise un fou
    constructor(color) { super(color, 'bishop'); }

    // Vérifie si le mouvement du fou est valide
    isValidMove(start, end, board) {
        // Diagonale uniquement
        if (Math.abs(start.x - end.x) !== Math.abs(start.y - end.y)) return false;
        return board.isPathClear(start, end);
    }
}