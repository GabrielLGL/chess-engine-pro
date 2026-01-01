import { Piece } from './Piece.js';

export class Knight extends Piece {
    constructor(color) { super(color, 'knight'); }

    isValidMove(start, end, board) {
        const dx = Math.abs(start.x - end.x);
        const dy = Math.abs(start.y - end.y);
        // 2 cases d'un côté, 1 de l'autre
        return (dx === 2 && dy === 1) || (dx === 1 && dy === 2);
    }
}