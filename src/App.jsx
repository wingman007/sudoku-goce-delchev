import { useState, useEffect } from 'react'
import { StartScreen } from './components/StartScreen'
import { GameBoard } from './components/GameBoard'
import { GameHeader } from './components/GameHeader'

export default function App() {
  const [theme, setTheme] = useState('dark')
  const [screen, setScreen] = useState('start')
  const [difficulty, setDifficulty] = useState('easy')
  const [gameKey, setGameKey] = useState(0)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  function handleStart(d) {
    setDifficulty(d)
    setGameKey(k => k + 1)
    setScreen('game')
  }

  function toggleTheme() {
    setTheme(t => t === 'dark' ? 'light' : 'dark')
  }

  if (screen === 'start') {
    return <StartScreen onStart={handleStart} theme={theme} onToggleTheme={toggleTheme} />
  }

  return (
    <div className="app-layout">
      <GameHeader
        difficulty={difficulty}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNewGame={() => setScreen('start')}
      />
      <GameBoard key={gameKey} difficulty={difficulty} onNewGame={() => setScreen('start')} />
    </div>
  )
}
