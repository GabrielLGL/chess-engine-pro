import { Board } from './core/Board.js';
import { Queen } from './pieces/Queen.js';

class Game {
    // Initialise le jeu
    constructor(mode = 'pvp') {
        this.board = new Board();
        this.turn = 'white';
        this.mode = mode; 
        this.selectedSquare = null;
        this.possibleMoves = [];
        this.lastMove = null; 
        
        this.uiBoard = document.getElementById('chessboard');
        this.statusText = document.getElementById('turn-indicator');
        this.modal = document.getElementById('game-over-modal');
        this.winnerText = document.getElementById('winner-text');
        this.botTimeout = null;
        this.gameOver = false;
        
        if (this.modal) this.modal.classList.add('hidden');
        
        this.render();
        this.updateStatus();
    }

    // Nettoie les ressources du jeu
    destroy() {
        if (this.botTimeout) clearTimeout(this.botTimeout);
    }

    // Gère le clic sur une case du plateau
    handleSquareClick(x, y) {
        if (this.gameOver || (this.mode === 'pvc' && this.turn === 'black')) return;
        
        const piece = this.board.getPieceAt(x, y);

        // 1. Sélection
        if (piece && piece.color === this.turn) {
            if (this.selectedSquare && this.selectedSquare.x === x && this.selectedSquare.y === y) {
                this.selectedSquare = null;
                this.possibleMoves = [];
            } else {
                this.selectedSquare = { x, y };
                this.possibleMoves = this.getSafeMoves(x, y);
            }
            this.render();
            return;
        }

        // 2. Mouvement
        if (this.selectedSquare) {
            const start = this.selectedSquare;
            const end = { x, y };
            const move = this.possibleMoves.find(m => m.x === x && m.y === y);

            if (move) {
                this.executeMove(start, end);
            }
            this.selectedSquare = null;
            this.possibleMoves = [];
            this.render();
        }
    }

    // Exécute un mouvement de pièce
    executeMove(start, end) {
        const piece = this.board.getPieceAt(start.x, start.y);
        
        // Roque
        if (piece.type === 'king' && Math.abs(end.x - start.x) === 2) {
            const direction = Math.sign(end.x - start.x);
            const rookX = direction === 1 ? 7 : 0;
            const newRookX = start.x + direction;
            this.board.movePiece({x: rookX, y: start.y}, {x: newRookX, y: start.y});
        }

        this.board.movePiece(start, end);

        // Promotion
        if (piece.type === 'pawn' && (end.y === 0 || end.y === 7)) {
            this.board.grid[end.y][end.x] = new Queen(piece.color);
        }

        this.lastMove = { start: start, end: end };

        this.switchTurn();
        this.render();
    }

    // Change de tour de jeu
    switchTurn() {
        this.turn = this.turn === 'white' ? 'black' : 'white';
        
        const gameState = this.checkGameState();
        
        if (gameState === 'checkmate') {
            this.endGame(`Checkmate! ${this.turn === 'white' ? 'Black' : 'White'} Wins!`);
            return;
        } else if (gameState === 'stalemate') {
            this.endGame("Stalemate! Draw.");
            return;
        } else if (gameState === 'check') {
            this.statusText.textContent = `CHECK! ${this.turn === 'white' ? 'White' : 'Black'} to move`;
            this.statusText.style.color = '#e67e22';
        } else {
            this.statusText.textContent = this.turn === 'white' ? 'White' : 'Black';
            this.statusText.style.color = '#ecf0f1';
        }

        if (this.mode === 'pvc' && this.turn === 'black' && !this.gameOver) {
            this.botTimeout = setTimeout(() => { this.playBotMove(); }, 500);
        }
    }

    // Termine le jeu avec un message
    endGame(message) {
        this.gameOver = true;
        this.statusText.textContent = "Game Over";
        if (this.winnerText) this.winnerText.textContent = message;
        if (this.modal) this.modal.classList.remove('hidden');
    }

    // Vérifie l'état du jeu (échec, mat, pat)
    checkGameState() {
        const kingPos = this.board.findKing(this.turn);
        const isCheck = this.board.isSquareUnderAttack(kingPos.x, kingPos.y, this.turn);
        const hasLegalMoves = this.getAllLegalMoves(this.turn).length > 0;

        if (isCheck && !hasLegalMoves) return 'checkmate';
        if (!isCheck && !hasLegalMoves) return 'stalemate';
        if (isCheck) return 'check';
        return 'normal';
    }

    // Joue un coup aléatoire pour le bot
    playBotMove() {
        if (this.gameOver) return;
        const moves = this.getAllLegalMoves('black');
        if (moves.length > 0) {
            const captureMoves = moves.filter(m => this.board.getPieceAt(m.end.x, m.end.y) !== null);
            let chosenMove;
            if (captureMoves.length > 0 && Math.random() > 0.2) {
                chosenMove = captureMoves[Math.floor(Math.random() * captureMoves.length)];
            } else {
                chosenMove = moves[Math.floor(Math.random() * moves.length)];
            }
            this.executeMove(chosenMove.start, chosenMove.end);
        }
    }

    // Obtient tous les mouvements légaux pour une couleur
    getAllLegalMoves(color) {
        const moves = [];
        for (let y = 0; y < 8; y++) {
            for (let x = 0; x < 8; x++) {
                const piece = this.board.getPieceAt(x, y);
                if (piece && piece.color === color) {
                    const safeMoves = this.getSafeMoves(x, y);
                    safeMoves.forEach(end => moves.push({start: {x, y}, end}));
                }
            }
        }
        return moves;
    }

    // Obtient les mouvements sûrs pour une pièce
    getSafeMoves(startX, startY) {
        const moves = [];
        const piece = this.board.getPieceAt(startX, startY);
        if (!piece) return moves;

        for (let y = 0; y < 8; y++) {
            for (let x = 0; x < 8; x++) {
                const end = { x, y };
                const target = this.board.getPieceAt(x, y);
                if (target && target.color === piece.color) continue;
                
                if (piece.isValidMove({ x: startX, y: startY }, end, this.board)) {
                    const virtualBoard = this.board.clone();
                    if (piece.type === 'king' && Math.abs(x - startX) === 2) {
                        if (this.isCastlingValid(startX, startY, x, this.board)) moves.push(end);
                    } else {
                        virtualBoard.movePiece({x: startX, y: startY}, end);
                        const kingPos = virtualBoard.findKing(piece.color);
                        if (!virtualBoard.isSquareUnderAttack(kingPos.x, kingPos.y, piece.color)) moves.push(end);
                    }
                }
            }
        }
        return moves;
    }

    // Vérifie si le roque est valide
    isCastlingValid(startX, startY, endX, board) {
        const direction = Math.sign(endX - startX);
        const color = board.getPieceAt(startX, startY).color;
        if (board.isSquareUnderAttack(startX, startY, color)) return false;
        if (board.isSquareUnderAttack(startX + direction, startY, color)) return false;
        if (board.isSquareUnderAttack(endX, startY, color)) return false;
        return true;
    }

    // Obtient le symbole Unicode de la pièce
    getPieceSymbol(piece) {
        const symbols = { white: { king: '♔', queen: '♕', rook: '♖', bishop: '♗', knight: '♘', pawn: '♙' }, black: { king: '♚', queen: '♛', rook: '♜', bishop: '♝', knight: '♞', pawn: '♟' } };
        return symbols[piece.color][piece.type];
    }

    // Rend l'interface du plateau
    render() {
        this.uiBoard.innerHTML = '';
        for (let y = 0; y < 8; y++) {
            for (let x = 0; x < 8; x++) {
                const square = document.createElement('div');
                square.className = `square ${(x + y) % 2 === 0 ? 'light' : 'dark'}`;
                // Chiffres (1-8) sur la colonne de gauche (x=0)
                if (x === 0) {
                    const rank = document.createElement('span');
                    rank.className = 'coord-rank';
                    rank.textContent = 8 - y;
                    square.appendChild(rank);
                }
                // Lettres (a-h) sur la ligne du bas (y=7)
                if (y === 7) {
                    const file = document.createElement('span');
                    file.className = 'coord-file';
                    file.textContent = String.fromCharCode(97 + x); // 97 = code ASCII pour 'a'
                    square.appendChild(file);
                }

                // Logique d'affichage (Highlight, Pièces...)
                if (this.lastMove) {
                    if ((this.lastMove.start.x === x && this.lastMove.start.y === y) || 
                        (this.lastMove.end.x === x && this.lastMove.end.y === y)) {
                        square.classList.add('last-move');
                    }
                }

                const piece = this.board.getPieceAt(x, y);
                if (piece && piece.type === 'king' && this.board.isSquareUnderAttack(x, y, piece.color)) {
                    square.style.background = '#e74c3c';
                }

                if (this.selectedSquare && this.selectedSquare.x === x && this.selectedSquare.y === y) {
                    square.classList.add('selected');
                }
                const isPossible = this.possibleMoves.some(m => m.x === x && m.y === y);
                if (isPossible) {
                    square.classList.add('hint');
                    if (this.board.getPieceAt(x, y)) square.classList.add('capture');
                }
                
                if (piece) {
                    const span = document.createElement('span');
                    span.className = `piece ${piece.color}`;
                    span.textContent = this.getPieceSymbol(piece);
                    square.appendChild(span);
                }
                square.onclick = () => this.handleSquareClick(x, y);
                this.uiBoard.appendChild(square);
            }
        }
    }
}

// LOGIQUE GLOBALE
// Gère le menu principal et les événements
document.addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('main-menu');
    const gameContainer = document.getElementById('game-container');
    const modal = document.getElementById('game-over-modal');
    
    let currentGame = null;
    let activeMode = 'pvp';

    const startGame = (mode) => {
        if (currentGame) currentGame.destroy();
        activeMode = mode;
        if (modal) modal.classList.add('hidden');
        menu.classList.add('hidden');
        gameContainer.classList.remove('hidden');
        currentGame = new Game(mode);
    };

    const returnToMenu = () => {
        if (currentGame) {
            currentGame.destroy();
            currentGame = null;
        }
        if (modal) modal.classList.add('hidden');
        gameContainer.classList.add('hidden');
        menu.classList.remove('hidden');
    };

    document.getElementById('btn-pvp').addEventListener('click', () => startGame('pvp'));
    document.getElementById('btn-pvc').addEventListener('click', () => startGame('pvc'));
    
    document.getElementById('btn-reset').addEventListener('click', () => {
        startGame(activeMode);
    });

    document.getElementById('btn-back-menu').addEventListener('click', returnToMenu);
    
    const btnPlayAgain = document.getElementById('btn-play-again');
    if (btnPlayAgain) {
        btnPlayAgain.addEventListener('click', () => {
            startGame(activeMode);
        });
    }

    const btnModalMenu = document.getElementById('btn-modal-menu');
    if (btnModalMenu) {
        btnModalMenu.addEventListener('click', returnToMenu);
    }
});