const SYMBOLS = {
    white: { king: '♔', queen: '♕', rook: '♖', bishop: '♗', knight: '♘', pawn: '♙' },
    black: { king: '♚', queen: '♛', rook: '♜', bishop: '♝', knight: '♞', pawn: '♟' }
};

/**
 * Abstract base class for chess pieces.
 */
export class Piece {
    constructor(color, type) {
        if (this.constructor === Piece) {
            throw new Error("Abstract class Piece cannot be instantiated");
        }
        this.color = color; 
        this.type = type;   
        this.hasMoved = false;
    }

    getSymbol() {
        return SYMBOLS[this.color][this.type];
    }

    isValidMove(start, end, board) {
        return false;
    }
}