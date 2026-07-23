import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ContactSection from '../components/sections/ContactSection'

describe('contact email', () => {
  it('copies the demo email and announces success', async () => {
    const user = userEvent.setup()
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined)
    render(<ContactSection />)
    await user.click(screen.getByRole('button', { name: '复制邮箱' }))
    expect(writeText).toHaveBeenCalledWith('hello@ouyangxiu.example')
    expect(screen.getByText('邮箱已复制')).toBeInTheDocument()
  })

  it('offers a manual fallback when copying fails', async () => {
    const user = userEvent.setup()
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error('denied'))
    render(<ContactSection />)
    await user.click(screen.getByRole('button', { name: '复制邮箱' }))
    expect(screen.getByText('请手动复制邮箱')).toBeInTheDocument()
  })
})
