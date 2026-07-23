import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import WorksSection from '../components/sections/WorksSection'

describe('selected works', () => {
  it('expands and collapses work details', async () => {
    const user = userEvent.setup()
    render(<WorksSection />)
    const button = screen.getByRole('button', { name: '了解《醉翁亭记》' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/山水并非背景/)).toBeVisible()
    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })
})
