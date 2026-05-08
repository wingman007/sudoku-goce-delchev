export function NumberPad({ activeValue, onInput, onErase }) {
  return (
    <div className="number-pad">
      {[1,2,3,4,5,6,7,8,9].map(n => (
        <button
          key={n}
          className={`pad-btn${activeValue === n ? ' active' : ''}`}
          onClick={() => onInput(n)}
          aria-label={String(n)}
        >
          {n}
        </button>
      ))}
      <button className="pad-btn" onClick={onErase} aria-label="Erase">⌫</button>
    </div>
  )
}
