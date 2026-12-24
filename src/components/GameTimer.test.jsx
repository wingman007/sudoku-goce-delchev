import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, act, fireEvent } from '@testing-library/react'
import { GameBoard } from './GameBoard'
import { getBestTime } from '../utils/time'

const { solution, puzzle } = vi.hoisted(() => {
  const solution = Array.from({ length: 81 }, (_, i) => {
    const r = Math.floor(i / 9), c = i % 9
    return ((r * 3 + Math.floor(r / 3) + c) % 9) + 1
  })
  return { solution, puzzle: [0, ...solution.slice(1)] }
})
vi.mock('../utils/sudoku', async importOriginal => ({
  ...(await importOriginal()),
  generatePuzzle: () => ({ puzzle: [...puzzle], solution }),
}))

describe('game timer', () => {
  beforeEach(() => { localStorage.clear(); vi.useFakeTimers() })
  afterEach(() => vi.useRealTimers())

  it('counts, stops on win and saves the best time', () => {
    const { container } = render(<GameBoard difficulty="easy" onNewGame={() => {}} />)
    act(() => vi.advanceTimersByTime(65_000))
    expect(screen.getByRole('timer')).toHaveTextContent('01:05')

    fireEvent.click(container.querySelector('.game-grid').children[0])
    fireEvent.keyDown(window, { key: String(solution[0]) })
    expect(screen.getByText('New best time!')).toBeInTheDocument()
    expect(getBestTime('easy')).toBe(65)

    act(() => vi.advanceTimersByTime(30_000))
    expect(screen.getByRole('timer')).toHaveTextContent('01:05')
  })
})
