import { formatTime, getBestTimes } from '../utils/time'

const DIFFICULTIES = [
  { id: 'easy',   label: 'Easy',   desc: '35 cells to fill', color: '#6bcb77' },
  { id: 'medium', label: 'Medium', desc: '45 cells to fill', color: '#ffd93d' },
  { id: 'hard',   label: 'Hard',   desc: '55 cells to fill', color: '#ff4f6a' },
]

export function StartScreen({ onStart, theme, onToggleTheme }) {
  const best = getBestTimes()
  return (
    <div className="start-screen">
      <button className="icon-btn theme-toggle-start" onClick={onToggleTheme} aria-label="Toggle theme">
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
      <div className="start-content">
        <h1 className="start-title">Sudoku</h1>
        <p className="start-subtitle">Choose your difficulty</p>
        <div className="difficulty-cards">
          {DIFFICULTIES.map((d, i) => (
            <button
              key={d.id}
              className="diff-card"
              onClick={() => onStart(d.id)}
              style={{ '--card-color': d.color, animationDelay: `${i * 0.1}s` }}
            >
              <span className="diff-label" style={{ color: d.color }}>{d.label}</span>
              <span className="diff-desc">{d.desc}</span>
              {Number.isFinite(best[d.id]) && <span className="diff-best">🏆 {formatTime(best[d.id])}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
