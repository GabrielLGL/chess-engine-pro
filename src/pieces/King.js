import { Piece } from './Piece.js';

export class King extends Piece {
    // Initialise un roi
    constructor(color) { super(color, 'king'); }
    
    // Vérifie si le mouvement du roi est valide
    isValidMove(start, end, board) {
        const dx = Math.abs(start.x - end.x);
        const dy = Math.abs(start.y - end.y);

        // 1. Mouvement normal (1 case)
        if (dx <= 1 && dy <= 1) return true;

        // 2. LOGIQUE DU ROQUE
        // Conditions : Roi n'a pas bougé + Mouvement horizontal de 2 cases
        if (!this.hasMoved && dy === 0 && dx === 2) {
            // Direction du roque (Petit roque vers x=7, Grand roque vers x=0)
            const direction = Math.sign(end.x - start.x);
            const rookX = direction === 1 ? 7 : 0;
            const rook = board.getPieceAt(rookX, start.y);

            // Vérifier la Tour
            if (rook && rook.type === 'rook' && rook.color === this.color && !rook.hasMoved) {
                let checkX = start.x + direction;
                while (checkX !== rookX) {
                    if (board.getPieceAt(checkX, start.y) !== null) return false;
                    checkX += direction;
                }
                return true;
            }
        }

        return false;
    }
}