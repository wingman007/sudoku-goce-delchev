import { useReducer, useEffect, useCallback } from 'react'
import { generatePuzzle, isSolved } from '../utils/sudoku'
import { Cell } from './Cell'
import { NumberPad } from './NumberPad'
import { WinModal } from './WinModal'

export function gameReducer(state, action) {
  switch (action.type) {
    case 'NEW_GAME': {
      const { puzzle, solution } = generatePuzzle(action.difficulty)
      return { puzzle, solution, original: puzzle.map(v => v !== 0), selected: null, errors: new Set(), won: false }
    }
    case 'SELECT_CELL':
      return { ...state, selected: action.index }
    case 'INPUT_NUMBER': {
      const { selected, puzzle, solution, original, errors } = state
      if (selected === null || original[selected]) return state
      const newPuzzle = [...puzzle]
      newPuzzle[selected] = action.value
      const newErrors = new Set(errors)
      action.value !== solution[selected] ? newErrors.add(selected) : newErrors.delete(selected)
      return { ...state, puzzle: newPuzzle, errors: newErrors, won: isSolved(newPuzzle, solution) }
    }
    case 'ERASE_CELL': {
      const { selected, puzzle, original, errors } = state
      if (selected === null || original[selected]) return state
      const newPuzzle = [...puzzle]
      newPuzzle[selected] = 0
      const newErrors = new Set(errors)
      newErrors.delete(selected)
      return { ...state, puzzle: newPuzzle, errors: newErrors }
    }
    default: return state
  }
}

export function GameBoard({ difficulty, onNewGame }) {
  const [state, dispatch] = useReducer(
    gameReducer,
    null,
    () => gameReducer({ puzzle:[], solution:[], original:[], selected:null, errors:new Set(), won:false },
                      { type:'NEW_GAME', difficulty })
  )
  const { puzzle, solution, original, selected, errors, won } = state
  const selectedValue = selected !== null ? puzzle[selected] : 0

  const handleKeyDown = useCallback((e) => {
    if (selected === null) return
    const n = parseInt(e.key)
    if (n >= 1 && n <= 9) dispatch({ type: 'INPUT_NUMBER', value: n })
    else if (e.key === 'Backspace' || e.key === 'Delete') dispatch({ type: 'ERASE_CELL' })
    else if (e.key === 'ArrowRight' && selected % 9 < 8) dispatch({ type: 'SELECT_CELL', index: selected + 1 })
    else if (e.key === 'ArrowLeft'  && selected % 9 > 0) dispatch({ type: 'SELECT_CELL', index: selected - 1 })
    else if (e.key === 'ArrowDown'  && selected < 72)    dispatch({ type: 'SELECT_CELL', index: selected + 9 })
    else if (e.key === 'ArrowUp'    && selected > 8)     dispatch({ type: 'SELECT_CELL', index: selected - 9 })
  }, [selected])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  function isHighlighted(idx) {
    if (selected === null || idx === selected) return false
    if (selectedValue !== 0 && puzzle[idx] === selectedValue) return true
    const sR = Math.floor(selected/9), sC = selected%9, sB = Math.floor(sR/3)*3+Math.floor(sC/3)
    const r  = Math.floor(idx/9),      c  = idx%9,      b  = Math.floor(r/3)*3+Math.floor(c/3)
    return r===sR || c===sC || b===sB
  }

  return (
    <div className="game-board-wrapper">
      <div className="game-grid">
        {puzzle.map((value, idx) => (
          <Cell
            key={idx}
            value={value}
            isSelected={selected === idx}
            isOriginal={original[idx]}
            isError={errors.has(idx)}
            isHighlighted={!errors.has(idx) && isHighlighted(idx)}
            onSelect={() => dispatch({ type: 'SELECT_CELL', index: idx })}
          />
        ))}
      </div>
      <NumberPad
        activeValue={selectedValue}
        onInput={v => dispatch({ type: 'INPUT_NUMBER', value: v })}
        onErase={() => dispatch({ type: 'ERASE_CELL' })}
      />
      {won && <WinModal difficulty={difficulty} onPlayAgain={onNewGame} />}
    </div>
  )
}
