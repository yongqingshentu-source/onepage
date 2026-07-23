import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Header from '../components/layout/Header'

describe('responsive navigation', () => {
  it('opens and closes after selecting a link', async () => {
    const user = userEvent.setup()
    render(<Header />)
    const toggle = screen.getByRole('button', { name: '打开导航菜单' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await user.click(screen.getByRole('link', { name: '作品' }))
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})
