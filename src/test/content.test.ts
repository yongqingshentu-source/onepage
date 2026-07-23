import { describe, expect, it } from 'vitest'
import { portfolioContent } from '../content/portfolio'

describe('portfolio content', () => {
  it('contains every required page section and three works', () => {
    expect(portfolioContent.navigation.map((item) => item.target)).toEqual(['about', 'works', 'contact'])
    expect(portfolioContent.works).toHaveLength(3)
    expect(portfolioContent.contact.isDemo).toBe(true)
  })
})
