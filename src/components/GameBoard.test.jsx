import { describe, it, expect } from 'vitest'
import { gameReducer } from './GameBoard'
import { generatePuzzle } from '../utils/sudoku'

function makeState(difficulty = 'easy') {
  const { puzzle, solution } = generatePuzzle(difficulty)
  return { puzzle, solution, original: puzzle.map(v => v !== 0), selected: null, errors: new Set(), won: false }
}

describe('gameReducer', () => {
  it('SELECT_CELL sets selected', () => {
    const next = gameReducer(makeState(), { type: 'SELECT_CELL', index: 10 })
    expect(next.selected).toBe(10)
  })
  it('INPUT_NUMBER fills empty cell with correct value', () => {
    const s = makeState()
    const idx = s.puzzle.indexOf(0)
    const next = gameReducer({ ...s, selected: idx }, { type: 'INPUT_NUMBER', value: s.solution[idx] })
    expect(next.puzzle[idx]).toBe(s.solution[idx])
    expect(next.errors.has(idx)).toBe(false)
  })
  it('INPUT_NUMBER marks error on wrong value', () => {
    const s = makeState()
    const idx = s.puzzle.indexOf(0)
    const wrong = s.solution[idx] === 1 ? 2 : 1
    const next = gameReducer({ ...s, selected: idx }, { type: 'INPUT_NUMBER', value: wrong })
    expect(next.errors.has(idx)).toBe(true)
  })
  it('INPUT_NUMBER ignores original cells', () => {
    const s = makeState()
    const idx = s.original.findIndex(Boolean)
    const next = gameReducer({ ...s, selected: idx }, { type: 'INPUT_NUMBER', value: 9 })
    expect(next.puzzle[idx]).toBe(s.puzzle[idx])
  })
  it('ERASE_CELL clears non-original cell', () => {
    const s = makeState()
    const idx = s.puzzle.indexOf(0)
    const filled = { ...s, puzzle: [...s.puzzle], selected: idx }
    filled.puzzle[idx] = 5
    const next = gameReducer(filled, { type: 'ERASE_CELL' })
    expect(next.puzzle[idx]).toBe(0)
  })
  it('ERASE_CELL ignores original cells', () => {
    const s = makeState()
    const idx = s.original.findIndex(Boolean)
    const next = gameReducer({ ...s, selected: idx }, { type: 'ERASE_CELL' })
    expect(next.puzzle[idx]).toBe(s.puzzle[idx])
  })
  it('NEW_GAME resets state', () => {
    const s = { ...makeState(), selected: 5, won: true }
    const next = gameReducer(s, { type: 'NEW_GAME', difficulty: 'hard' })
    expect(next.selected).toBeNull()
    expect(next.won).toBe(false)
    expect(next.puzzle.filter(v => v === 0).length).toBe(55)
  })
})
