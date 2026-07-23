import { portfolioContent } from '../../content/portfolio'
import { useReveal } from '../../hooks/useReveal'
import SectionHeading from '../ui/SectionHeading'

export default function AboutSection() {
  const { ref, isVisible } = useReveal<HTMLElement>()
  return <section id="about" aria-label="关于" ref={ref} className={`about reveal ${isVisible ? 'visible' : ''}`}>
    <SectionHeading index="ABOUT OYX" title="关于" />
    <div className="about-grid"><div className="about-copy"><h2>{portfolioContent.about.heading}</h2>{portfolioContent.about.paragraphs.map((p) => <p key={p}>{p}</p>)}<div className="motto">以文会友，以学启思，以策传文。</div></div>
      <div className="capabilities"><p className="rail-title">核心能力 <span>CAPABILITIES</span></p>{portfolioContent.about.capabilities.map((item) => <article key={item.index}><span className="cap-index">{item.index}</span><div><small>{item.coordinate}</small><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></div>
  </section>
}
