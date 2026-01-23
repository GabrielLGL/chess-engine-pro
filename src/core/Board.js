import { Rook } from '../pieces/Rook.js';
import { Knight } from '../pieces/Knight.js';
import { Bishop } from '../pieces/Bishop.js';
import { Queen } from '../pieces/Queen.js';
import { King } from '../pieces/King.js';
import { Pawn } from '../pieces/Pawn.js';

export class Board {
    // Initialise le plateau d'échecs
    constructor() {
        this.grid = []; 
        this.reset();
    }

    // Réinitialise le plateau avec les pièces en position de départ
    reset() {
        this.grid = Array(8).fill(null).map(() => Array(8).fill(null));
        const initRow = (row, color) => {
            const types = [Rook, Knight, Bishop, Queen, King, Bishop, Knight, Rook];
            types.forEach((Type, x) => {
                this.grid[row][x] = new Type(color);
            });
        };
        initRow(0, 'black');
        initRow(7, 'white');
        for (let x = 0; x < 8; x++) {
            this.grid[1][x] = new Pawn('black');
            this.grid[6][x] = new Pawn('white');
        }
    }

    // Retourne la pièce à la position donnée
    getPieceAt(x, y) {
        if (x < 0 || x > 7 || y < 0 || y > 7) return null;
        return this.grid[y][x];
    }

    // Déplace une pièce d'une position à une autre
    movePiece(start, end) {
        const p = this.getPieceAt(start.x, start.y);
        this.grid[end.y][end.x] = p;
        this.grid[start.y][start.x] = null;
        p.hasMoved = true;
    }

    // Clone le plateau pour simuler des coups (Indispensable pour "Echec et Mat")
    clone() {
        const newBoard = new Board();
        // Copie manuelle de la grille pour éviter les références partagées
        newBoard.grid = this.grid.map(row => row.map(p => {
            if (!p) return null;
            // On recrée une copie de la pièce pour garder son état (hasMoved, etc.)
            const clonePiece = Object.assign(Object.create(Object.getPrototypeOf(p)), p);
            return clonePiece;
        }));
        return newBoard;
    }

    // Vérifie si le chemin entre deux positions est dégagé
    isPathClear(start, end) {
        const dx = Math.sign(end.x - start.x);
        const dy = Math.sign(end.y - start.y);
        let currX = start.x + dx;
        let currY = start.y + dy;
        while (currX !== end.x || currY !== end.y) {
            if (this.getPieceAt(currX, currY) !== null) return false;
            currX += dx;
            currY += dy;
        }
        return true;
    }

    // Trouve les coordonnées du Roi
    findKing(color) {
        for (let y = 0; y < 8; y++) {
            for (let x = 0; x < 8; x++) {
                const p = this.getPieceAt(x, y);
                if (p && p.type === 'king' && p.color === color) {
                    return { x, y };
                }
            }
        }
        return null;
    }

    // Vérifie si une case est attaquée par l'ennemi
    isSquareUnderAttack(x, y, defenderColor) {
        const enemyColor = defenderColor === 'white' ? 'black' : 'white';
        
        // On parcourt toutes les pièces ennemies
        for (let py = 0; py < 8; py++) {
            for (let px = 0; px < 8; px++) {
                const piece = this.getPieceAt(px, py);
                if (piece && piece.color === enemyColor) {
                    // Si cette pièce peut aller sur la case (x, y), alors c'est attaqué
                    // Note : On passe 'this' (le board) pour la vérification
                    if (piece.isValidMove({x: px, y: py}, {x, y}, this)) {
                        return true;
                    }
                }
            }
        }
        return false;
    }
}