const KEY = 'sudoku-best-times'

export function formatTime(totalSeconds) {
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  const pad = n => String(n).padStart(2, '0')
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`
}

// localStorage can be blocked or hold bad data; the game must work without it.
export function getBestTimes() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY))
    return data && typeof data === 'object' ? data : {}
  } catch {
    return {}
  }
}

export function getBestTime(difficulty) {
  const t = getBestTimes()[difficulty]
  return Number.isFinite(t) ? t : null
}

// Returns true when this time is a new best for the difficulty.
export function recordTime(difficulty, seconds) {
  const best = getBestTime(difficulty)
  if (best !== null && seconds >= best) return false
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...getBestTimes(), [difficulty]: seconds }))
  } catch { /* storage unavailable: still report the result */ }
  return true
}
