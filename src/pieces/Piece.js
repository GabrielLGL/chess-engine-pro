const SYMBOLS = {
    white: { king: '♔', queen: '♕', rook: '♖', bishop: '♗', knight: '♘', pawn: '♙' },
    black: { king: '♚', queen: '♛', rook: '♜', bishop: '♝', knight: '♞', pawn: '♟' }
};

/**
 * Abstract base class for chess pieces.
 */
export class Piece {
    // Initialise une pièce
    constructor(color, type) {
        if (this.constructor === Piece) {
            throw new Error("Abstract class Piece cannot be instantiated");
        }
        this.color = color; 
        this.type = type;   
        this.hasMoved = false;
    }

    // Retourne le symbole de la pièce
    getSymbol() {
        return SYMBOLS[this.color][this.type];
    }

    // Vérifie si le mouvement est valide (à implémenter dans les sous-classes)
    isValidMove(start, end, board) {
        return false;
    }
}