import { Plus } from 'lucide-react'
import { useState } from 'react'
import { portfolioContent } from '../../content/portfolio'
import SectionHeading from '../ui/SectionHeading'

export default function WorksSection() {
  const [expanded, setExpanded] = useState<string | null>(null)
  return <section id="works" aria-label="作品" className="works">
    <SectionHeading index="SELECTED WORKS" title="作品" description="写作、研究与文化思考的实践记录" />
    <div className="work-list">{portfolioContent.works.map((work) => { const open = expanded === work.id; return <article className={`work-item ${open ? 'expanded' : ''}`} key={work.id}>
      <span className="work-number">{work.index}</span><div className="work-main"><h2>{work.title}</h2><p>{work.subtitle}</p></div><dl><div><dt>类型</dt><dd>{work.type}</dd></div><div><dt>年份</dt><dd>{work.year}</dd></div></dl>
      <button aria-expanded={open} aria-controls={`work-details-${work.id}`} aria-label={`了解《${work.title}》`} onClick={() => setExpanded(open ? null : work.id)}><span>了解作品</span><Plus /></button>
      <div id={`work-details-${work.id}`} className="work-details" hidden={!open}><p>{work.details}</p></div>
    </article> })}</div>
  </section>
}
