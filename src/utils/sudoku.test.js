import { describe, it, expect } from 'vitest'
import { hasConflict, generatePuzzle, isSolved } from './sudoku'

describe('hasConflict', () => {
  it('detects row conflict', () => {
    const b = Array(81).fill(0); b[0] = 5
    expect(hasConflict(b, 1, 5)).toBe(true)
  })
  it('detects column conflict', () => {
    const b = Array(81).fill(0); b[0] = 5
    expect(hasConflict(b, 9, 5)).toBe(true)
  })
  it('detects 3x3 box conflict', () => {
    const b = Array(81).fill(0); b[0] = 5
    expect(hasConflict(b, 10, 5)).toBe(true)
  })
  it('returns false when no conflict', () => {
    const b = Array(81).fill(0); b[0] = 5
    expect(hasConflict(b, 30, 5)).toBe(false)
  })
})

describe('generatePuzzle', () => {
  it('easy: 35 empty cells', () => {
    expect(generatePuzzle('easy').puzzle.filter(v => v === 0).length).toBe(35)
  })
  it('medium: 45 empty cells', () => {
    expect(generatePuzzle('medium').puzzle.filter(v => v === 0).length).toBe(45)
  })
  it('hard: 55 empty cells', () => {
    expect(generatePuzzle('hard').puzzle.filter(v => v === 0).length).toBe(55)
  })
  it('solution has no conflicts', () => {
    const { solution } = generatePuzzle('medium')
    for (let i = 0; i < 81; i++) {
      const v = solution[i]; solution[i] = 0
      expect(hasConflict(solution, i, v)).toBe(false)
      solution[i] = v
    }
  })
  it('non-empty puzzle cells match solution', () => {
    const { puzzle, solution } = generatePuzzle('easy')
    puzzle.forEach((v, i) => { if (v !== 0) expect(v).toBe(solution[i]) })
  })
  it('throws for unknown difficulty', () => {
    expect(() => generatePuzzle('bananas')).toThrow()
  })
})

describe('isSolved', () => {
  it('true when puzzle equals solution', () => {
    const sol = Array.from({ length: 81 }, (_, i) => (i % 9) + 1)
    expect(isSolved([...sol], sol)).toBe(true)
  })
  it('false when puzzle has empty cells', () => {
    const sol = Array.from({ length: 81 }, (_, i) => (i % 9) + 1)
    const p = [...sol]; p[0] = 0
    expect(isSolved(p, sol)).toBe(false)
  })
  it('false when puzzle has wrong value', () => {
    const sol = Array.from({ length: 81 }, (_, i) => (i % 9) + 1)
    const p = [...sol]; p[0] = p[0] === 1 ? 2 : 1
    expect(isSolved(p, sol)).toBe(false)
  })
})
