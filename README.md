# Chess Engine Pro ♟️

Un moteur de jeu d'échecs modulaire développé en **JavaScript pur (Vanilla JS)**, démontrant l'application des principes de **Programmation Orientée Objet (POO)** et d'une architecture logicielle propre.

![Chess Engine Preview](./screenshot.png)
*(Ajoute une capture d'écran de ton jeu ici plus tard)*

## 🚀 Fonctionnalités

### Moteur de Jeu (Core)
* **Validation stricte des mouvements** : Respect des règles FIDE (Déplacements, Bloquages).
* **Coups Spéciaux** : 
    * Promotion du Pion (Auto-Queen).
    * Roque (Petit et Grand Roque) avec vérification de sécurité (ne traverse pas d'échec).
* **États de Partie** : Détection automatique de **Échec**, **Échec et Mat**, et **Pat** (Match Nul).

### Intelligence Artificielle (Bot)
* Mode **1 vs Bot** intégré.
* L'IA analyse les coups légaux et priorise la capture de pièces adverses (Heuristique simple).

### Interface Utilisateur (UI/UX)
* **Responsive Design** : S'adapte aux écrans via CSS Grid.
* **Aides visuelles** : 
    * Surlignage des coups possibles (Hints).
    * Indicateur de "Dernier coup joué".
    * Indicateur de "Roi en danger".
* **Menu & Modales** : Navigation fluide et fenêtre de fin de partie.

## 🛠️ Architecture Technique

Le projet suit une architecture **Clean Code** séparant la logique métier de l'interface.

```text
/src
├── /core           # Le "Cerveau" du jeu
│   └── Board.js    # Gestion de la grille 8x8 et de l'état global
│
├── /pieces         # Logique métier (Polymorphisme)
│   ├── Piece.js    # Classe abstraite (Mère)
│   ├── Rook.js     # Logique spécifique à la Tour
│   ├── Pawn.js     # Logique spécifique au Pion
│   └── ...
│
└── main.js         # Contrôleur (Game Loop & DOM Manipulation)