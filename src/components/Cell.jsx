export function Cell({ value, isSelected, isOriginal, isError, isHighlighted, onSelect }) {
  const classes = ['cell',
    isSelected    && 'selected',
    isOriginal    && 'original',
    isError       && 'error',
    isHighlighted && 'highlighted',
  ].filter(Boolean).join(' ')

  return (
    <button className={classes} onClick={onSelect} aria-label={`cell ${value || 'empty'}`}>
      {value !== 0 ? value : ''}
    </button>
  )
}
