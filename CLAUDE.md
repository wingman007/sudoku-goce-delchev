# Sudoku — Goce Delchev

Browser Sudoku game for high school students. Vite + React, runs at `http://localhost:5173`.

## Commands

    npm run dev    # start dev server
    npm test       # run Vitest tests
    npm run build  # production build

## Architecture

- `src/utils/sudoku.js` — Pure JS engine: `generatePuzzle(difficulty)`, `hasConflict(board,index,value)`, `isSolved(puzzle,solution)`
- `src/utils/time.js` — `formatTime(seconds)` and best times per difficulty (localStorage)
- `src/components/GameBoard.jsx` — Grid + `gameReducer` (exported). Actions: `NEW_GAME`, `SELECT_CELL`, `INPUT_NUMBER`, `ERASE_CELL`
- `src/components/Cell.jsx` — Single cell, pure display
- `src/components/NumberPad.jsx` — 1–9 + Erase
- `src/components/GameHeader.jsx` — Title, badge, theme toggle, new game button
- `src/components/StartScreen.jsx` — Animated difficulty picker
- `src/components/WinModal.jsx` — Confetti win overlay
- `src/App.jsx` — Root: theme (`data-theme` on `<html>`), screen routing
- `src/index.css` — All styles and animations

## Theming

CSS custom properties on `[data-theme="dark"]` / `[data-theme="light"]` on `<html>`.
