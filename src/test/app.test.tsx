import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App'

describe('portfolio page', () => {
  it('renders the creator identity and required sections', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: '欧阳修' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '关于' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '作品' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '联系' })).toBeInTheDocument()
    expect(screen.getByText('文学创作')).toBeInTheDocument()
    expect(screen.getByText('示例个人主页')).toBeInTheDocument()
  })
})
