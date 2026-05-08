function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function hasConflict(board, index, value) {
  const row = Math.floor(index / 9);
  const col = index % 9;
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let i = 0; i < 9; i++) {
    if (row * 9 + i !== index && board[row * 9 + i] === value) return true;
    if (i * 9 + col !== index && board[i * 9 + col] === value) return true;
    const r = boxRow + Math.floor(i / 3);
    const c = boxCol + (i % 3);
    if (r * 9 + c !== index && board[r * 9 + c] === value) return true;
  }
  return false;
}

function solve(board) {
  const empty = board.indexOf(0);
  if (empty === -1) return true;
  for (const num of shuffle([1,2,3,4,5,6,7,8,9])) {
    if (!hasConflict(board, empty, num)) {
      board[empty] = num;
      if (solve(board)) return true;
      board[empty] = 0;
    }
  }
  return false;
}

const REMOVE = { easy: 35, medium: 45, hard: 55 };

export function generatePuzzle(difficulty) {
  const count = REMOVE[difficulty];
  if (count === undefined) throw new Error(`Unknown difficulty: "${difficulty}"`);
  const solution = Array(81).fill(0);
  solve(solution);
  const puzzle = [...solution];
  shuffle([...Array(81).keys()]).slice(0, count).forEach(i => { puzzle[i] = 0; });
  return { puzzle, solution };
}

export function isSolved(puzzle, solution) {
  return puzzle.every((v, i) => v !== 0 && v === solution[i]);
}
