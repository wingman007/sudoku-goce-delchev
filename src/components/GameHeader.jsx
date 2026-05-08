export function GameHeader({ difficulty, theme, onToggleTheme, onNewGame }) {
  return (
    <header className="game-header">
      <h1 className="game-title">Sudoku</h1>
      <span className={`difficulty-badge ${difficulty}`}>{difficulty}</span>
      <div className="header-actions">
        <button className="icon-btn" onClick={onToggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <button className="new-game-btn" onClick={onNewGame}>New Game</button>
      </div>
    </header>
  )
}
