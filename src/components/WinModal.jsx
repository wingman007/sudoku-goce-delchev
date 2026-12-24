import { useEffect, useState } from 'react'
import { formatTime } from '../utils/time'

const COLORS = ['#7c6aff','#ff6b6b','#ffd93d','#6bcb77','#4d96ff','#ff9ff3']

function Confetti() {
  const pieces = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 2,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    size: 6 + Math.random() * 8,
    rotate: Math.random() * 360,
  }))
  return (
    <div className="confetti-container" aria-hidden="true">
      {pieces.map(p => (
        <div key={p.id} className="confetti-piece" style={{
          left: `${p.left}%`, top: '-10px',
          width: p.size, height: p.size * 0.6,
          background: p.color,
          transform: `rotate(${p.rotate}deg)`,
          animationDuration: `${p.duration}s`,
          animationDelay: `${p.delay}s`,
        }} />
      ))}
    </div>
  )
}

export function WinModal({ difficulty, result, onPlayAgain }) {
  const [show, setShow] = useState(false)
  useEffect(() => { const t = setTimeout(() => setShow(true), 100); return () => clearTimeout(t) }, [])
  const label = difficulty.charAt(0).toUpperCase() + difficulty.slice(1)
  return (
    <div className={`win-overlay${show ? ' visible' : ''}`}>
      <Confetti />
      <div className="win-card">
        <div className="win-emoji">🎉</div>
        <h2 className="win-title">You solved it!</h2>
        <p className="win-subtitle">{label} completed{result && ` in ${formatTime(result.time)}`}</p>
        {result?.isNewBest && <p className="win-best">New best time!</p>}
        <button className="win-btn" onClick={onPlayAgain}>Play Again</button>
      </div>
    </div>
  )
}
