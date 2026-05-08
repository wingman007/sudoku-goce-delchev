import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NumberPad } from './NumberPad'

describe('NumberPad', () => {
  it('renders buttons 1-9', () => {
    render(<NumberPad activeValue={0} onInput={() => {}} onErase={() => {}} />)
    for (let i = 1; i <= 9; i++) {
      expect(screen.getByRole('button', { name: String(i) })).toBeInTheDocument()
    }
  })
  it('renders Erase button', () => {
    render(<NumberPad activeValue={0} onInput={() => {}} onErase={() => {}} />)
    expect(screen.getByRole('button', { name: /erase/i })).toBeInTheDocument()
  })
  it('calls onInput with correct number', async () => {
    const onInput = vi.fn()
    render(<NumberPad activeValue={0} onInput={onInput} onErase={() => {}} />)
    await userEvent.click(screen.getByRole('button', { name: '5' }))
    expect(onInput).toHaveBeenCalledWith(5)
  })
  it('calls onErase', async () => {
    const onErase = vi.fn()
    render(<NumberPad activeValue={0} onInput={() => {}} onErase={onErase} />)
    await userEvent.click(screen.getByRole('button', { name: /erase/i }))
    expect(onErase).toHaveBeenCalledOnce()
  })
  it('marks active value button as active', () => {
    render(<NumberPad activeValue={3} onInput={() => {}} onErase={() => {}} />)
    expect(screen.getByRole('button', { name: '3' })).toHaveClass('active')
  })
})
