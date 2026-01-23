import { Piece } from './Piece.js';

export class Knight extends Piece {
    // Initialise un cavalier
    constructor(color) { super(color, 'knight'); }

    // Vérifie si le mouvement du cavalier est valide
    isValidMove(start, end, board) {
        const dx = Math.abs(start.x - end.x);
        const dy = Math.abs(start.y - end.y);
        // 2 cases d'un côté, 1 de l'autre
        return (dx === 2 && dy === 1) || (dx === 1 && dy === 2);
    }
}