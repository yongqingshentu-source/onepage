import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { portfolioContent } from '../../content/portfolio'
import Footer from '../layout/Footer'

export default function ContactSection() {
  const { contact } = portfolioContent
  const [feedback, setFeedback] = useState('')
  async function copyEmail() {
    try { await navigator.clipboard.writeText(contact.email); setFeedback('邮箱已复制') }
    catch { setFeedback('请手动复制邮箱') }
  }
  return <section id="contact" aria-label="联系" className="contact"><p className="contact-label">—　合作 / CONTACT</p><h2>{contact.heading}</h2><p className="contact-intro">{contact.intro}</p>
    <div className="contact-list"><div className="contact-row"><span>01</span><strong>邮箱 / EMAIL</strong><a href={`mailto:${contact.email}`}>{contact.email}</a><button onClick={copyEmail} aria-label="复制邮箱">复制邮箱 <ArrowRight /></button></div>
    {contact.socials.map((item, index) => <div className="contact-row" key={item.label}><span>0{index + 2}</span><strong>{item.label}</strong><span className="social-value">{item.value}</span>{item.href ? <a className="row-arrow" href={item.href} target="_blank" rel="noreferrer" aria-label={`访问${item.label}`}><ArrowRight /></a> : <span className="row-arrow" aria-hidden="true"><ArrowRight /></span>}</div>)}</div>
    <p className="copy-feedback" aria-live="polite">{feedback}</p><p className="demo-note">＊ {contact.isDemo ? '演示信息' : ''}</p><Footer /></section>
}
