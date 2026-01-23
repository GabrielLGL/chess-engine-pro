import { Piece } from './Piece.js';

export class Pawn extends Piece {
    // Initialise un pion
    constructor(color) { super(color, 'pawn'); }

    // Vérifie si le mouvement du pion est valide
    isValidMove(start, end, board) {
        const direction = this.color === 'white' ? -1 : 1; // Blanc monte, Noir descend
        const startRow = this.color === 'white' ? 6 : 1;
        const dx = end.x - start.x;
        const dy = end.y - start.y;

        // 1. Avancer de 1 case (doit être vide)
        if (dx === 0 && dy === direction) {
            return board.getPieceAt(end.x, end.y) === null;
        }
        
        // 2. Avancer de 2 cases au départ (doit être vide)
        if (dx === 0 && dy === 2 * direction && start.y === startRow) {
            return board.getPieceAt(end.x, end.y) === null && 
                   board.getPieceAt(end.x, end.y - direction) === null;
        }

        // 3. Manger en diagonale
        if (Math.abs(dx) === 1 && dy === direction) {
            const target = board.getPieceAt(end.x, end.y);
            return target !== null && target.color !== this.color;
        }

        return false;
    }
}