import { Piece } from './Piece.js';

export class Queen extends Piece {
    // Initialise une reine
    constructor(color) { super(color, 'queen'); }

    // Vérifie si le mouvement de la reine est valide
    isValidMove(start, end, board) {
        const isDiagonal = Math.abs(start.x - end.x) === Math.abs(start.y - end.y);
        const isStraight = start.x === end.x || start.y === end.y;

        if (!isDiagonal && !isStraight) return false;
        return board.isPathClear(start, end);
    }
}