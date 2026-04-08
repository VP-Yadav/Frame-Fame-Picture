import React, { useState, useEffect, useRef, useCallback } from 'react'
import { heroSlides, heroStats } from '../data/siteData'
import { useCounter, useSmoothScroll } from '../hooks/useAnimations'

function Stat({ target, suffix, label }) {
  const [ref, count] = useCounter(target)
  return <div className="stat"><span className="stat-num" ref={ref}>{count}</span>{suffix}<p>{label}</p></div>
}

export default function Hero() {
  const [cur, setCur] = useState(0)
  const iv = useRef(null)
  const scrollTo = useSmoothScroll()
  const len = heroSlides.length

  const go = useCallback(n => setCur(((n % len) + len) % len), [len])
  const auto = useCallback(() => { clearInterval(iv.current); iv.current = setInterval(() => setCur(c => (c + 1) % len), 5000) }, [len])

  useEffect(() => { auto(); return () => clearInterval(iv.current) }, [auto])

  const arrow = dir => { go(cur + dir); auto() }

  // Swipe
  const tx = useRef(0)
  const onTS = e => { tx.current = e.changedTouches[0].screenX }
  const onTE = e => { const d = tx.current - e.changedTouches[0].screenX; if (Math.abs(d) > 50) { arrow(d > 0 ? 1 : -1) } }

  return (
    <section className="hero" id="home" onMouseEnter={() => clearInterval(iv.current)} onMouseLeave={auto} onTouchStart={onTS} onTouchEnd={onTE}>
      <div className="hero-slider">
        {heroSlides.map((s, i) => <div key={i} className={`hero-slide${i === cur ? ' active' : ''}`} style={{ backgroundImage: `url(${s.url})` }} />)}
      </div>
      <div className="hero-overlay" />

      <button className="slider-arrow slider-prev" onClick={() => arrow(-1)}><i className="fas fa-chevron-left" /></button>
      <button className="slider-arrow slider-next" onClick={() => arrow(1)}><i className="fas fa-chevron-right" /></button>
      <div className="slider-dots">
        {heroSlides.map((_, i) => <button key={i} className={`slider-dot${i === cur ? ' active' : ''}`} onClick={() => { go(i); auto() }} />)}
      </div>

      <div className="container hero-content">
        <p className="hero-tagline">Capturing Tiny Miracles</p>
        <h1 className="hero-title">Every Giggle.<br />Every <span className="highlight-hero">Wonder</span>.<br />Forever Yours.</h1>
        <p className="hero-desc">We freeze the fleeting moments of childhood into timeless treasures. From first steps to toothless grins — every milestone deserves a masterpiece.</p>
        <div className="hero-btns">
          <a href="#gallery" className="btn btn-primary" onClick={e => { e.preventDefault(); scrollTo('#gallery') }}>View Our Work</a>
          <a href="#contact" className="btn btn-hero-outline" onClick={e => { e.preventDefault(); scrollTo('#contact') }}>Get in Touch</a>
        </div>
        <div className="hero-stats">{heroStats.map(s => <Stat key={s.label} {...s} />)}</div>
      </div>
      <div className="hero-scroll-indicator"><span>Scroll</span><div className="scroll-line" /></div>
    </section>
  )
}
