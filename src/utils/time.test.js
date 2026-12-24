import { describe, it, expect, beforeEach } from 'vitest'
import { formatTime, getBestTime, recordTime } from './time'

describe('formatTime', () => {
  it('formats minutes and seconds', () => {
    expect(formatTime(0)).toBe('00:00')
    expect(formatTime(65)).toBe('01:05')
  })
  it('adds hours when needed', () => expect(formatTime(3661)).toBe('1:01:01'))
})

describe('best times', () => {
  beforeEach(() => localStorage.clear())

  it('is null before any win', () => expect(getBestTime('easy')).toBeNull())
  it('keeps the fastest time only', () => {
    expect(recordTime('easy', 100)).toBe(true)
    expect(recordTime('easy', 120)).toBe(false)
    expect(recordTime('easy', 90)).toBe(true)
    expect(getBestTime('easy')).toBe(90)
  })
  it('stores each difficulty separately', () => {
    recordTime('easy', 100)
    recordTime('hard', 900)
    expect(getBestTime('easy')).toBe(100)
    expect(getBestTime('hard')).toBe(900)
  })
  it('survives corrupted storage', () => {
    localStorage.setItem('sudoku-best-times', '{broken')
    expect(getBestTime('easy')).toBeNull()
    expect(recordTime('easy', 50)).toBe(true)
  })
})
