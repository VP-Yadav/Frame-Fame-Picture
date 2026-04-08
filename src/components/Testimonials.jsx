import React from 'react'
import { testimonials } from '../data/siteData'
import { useScrollReveal } from '../hooks/useAnimations'

function Card({ t }) {
  const [ref, vis] = useScrollReveal()
  return (
    <div className={`testimonial-card fade-in${vis ? ' visible' : ''}`} ref={ref}>
      <div className="stars">★★★★★</div>
      <p className="testimonial-text">"{t.text}"</p>
      <div className="testimonial-author">
        <img className="author-avatar" src={t.avatar} alt={t.name} loading="lazy" />
        <div><h5>{t.name}</h5><span>{t.role}</span></div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <p className="section-label center">Kind Words</p>
        <h2 className="section-title center">What Families <span className="highlight">Say</span></h2>
        <div className="testimonials-grid">{testimonials.map(t => <Card key={t.id} t={t} />)}</div>
      </div>
    </section>
  )
}
