import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { portfolioContent } from '../../content/portfolio'
import { useActiveSection } from '../../hooks/useActiveSection'
import { scrollToSection } from '../../utils/scroll'

export default function Header() {
  const [open, setOpen] = useState(false)
  const ids = portfolioContent.navigation.map((item) => item.target)
  const active = useActiveSection(ids)
  return <header className="site-header">
    <a className="brand" href="#top" aria-label="返回首页">OYX</a>
    <button className="menu-toggle" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? '关闭导航菜单' : '打开导航菜单'} onClick={() => setOpen(!open)}>
      {open ? <X /> : <Menu />}
    </button>
    <nav id="main-navigation" className={open ? 'nav open' : 'nav'} aria-label="主导航">
      {portfolioContent.navigation.map((item) => <a key={item.target} href={`#${item.target}`} aria-current={active === item.target ? 'page' : undefined} onClick={(event) => { scrollToSection(event, item.target); setOpen(false) }}>{item.label}</a>)}
    </nav>
  </header>
}
