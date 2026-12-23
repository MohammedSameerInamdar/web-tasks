# React Chess Mini Project

An offline, two-player chess game built with React and Vite. The chess rules and move validation are implemented in this project; no chess library is used.

## Features
- 8×8 board with the standard starting position and Unicode chess pieces
- Legal move validation for every piece; moves that leave your king in check are rejected
- Turn-based play, check, checkmate and stalemate detection
- Castling, en passant and pawn promotion (choose queen, rook, bishop or knight)
- Separate countdown clocks for White and Black, with pause/resume and selectable time controls
- Move history in algebraic notation, including captures, castling, promotion and check/checkmate suffixes
- Undo last move, captured-piece display and last-move highlighting
- Responsive layout; runs locally without a game-server connection

## Requirements
- Node.js 18 or newer
- npm

## Run locally
1. Extract the ZIP file.
2. Open a terminal in the extracted `chess-mini` folder (the folder containing `package.json`).
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
chess-mini/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx       # React interface, timers and game interaction
    ├── chess.js      # Chess board, move rules, legality and notation
    ├── main.jsx      # React entry point
    └── style.css     # Responsive styling
```

## Notes
- The game is local/offline once npm dependencies are installed; no account or backend is needed.
- The selected timer setting applies to both players in a new game.
- This project intentionally does not import a third-party chess rules library.
