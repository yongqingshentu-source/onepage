import { ArrowDownRight } from 'lucide-react'
import { portfolioContent } from '../../content/portfolio'
import { scrollToSection } from '../../utils/scroll'

export default function HeroSection() {
  const { hero } = portfolioContent
  return <section id="top" className="hero">
    <div className="hero-copy"><h1>{hero.name}</h1><p className="role">{hero.role}</p><i className="accent-line" /><p className="statement">{hero.statement}</p><div className="hero-actions"><a className="button primary" href="#works" onClick={(event) => scrollToSection(event, 'works')}>查看作品 <ArrowDownRight /></a><a className="button" href="#contact" onClick={(event) => scrollToSection(event, 'contact')}>与我联系 <ArrowDownRight /></a></div></div>
    <div className="orbit" aria-hidden="true"><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="orbit-seal">歐<br/>陽<br/><span>修</span></div><i className="orbit-dot"/><span className="vertical-text">文以载道 · 知古鉴今</span></div>
  </section>
}
