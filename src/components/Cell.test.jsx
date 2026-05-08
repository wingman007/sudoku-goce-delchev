import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Cell } from './Cell'

describe('Cell', () => {
  it('renders empty when value is 0', () => {
    render(<Cell value={0} onSelect={() => {}} />)
    expect(screen.getByRole('button')).toHaveTextContent('')
  })
  it('renders value when non-zero', () => {
    render(<Cell value={7} onSelect={() => {}} />)
    expect(screen.getByRole('button')).toHaveTextContent('7')
  })
  it('applies selected class', () => {
    render(<Cell value={0} isSelected onSelect={() => {}} />)
    expect(screen.getByRole('button')).toHaveClass('selected')
  })
  it('applies error class', () => {
    render(<Cell value={3} isError onSelect={() => {}} />)
    expect(screen.getByRole('button')).toHaveClass('error')
  })
  it('applies original class', () => {
    render(<Cell value={5} isOriginal onSelect={() => {}} />)
    expect(screen.getByRole('button')).toHaveClass('original')
  })
  it('calls onSelect on click', async () => {
    const onSelect = vi.fn()
    render(<Cell value={0} onSelect={onSelect} />)
    await userEvent.click(screen.getByRole('button'))
    expect(onSelect).toHaveBeenCalledOnce()
  })
})
