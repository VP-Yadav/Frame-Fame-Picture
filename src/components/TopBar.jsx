import React, { useState } from 'react'
import { useSmoothScroll } from '../hooks/useAnimations'

export default function TopBar() {
  const [show, setShow] = useState(true)
  const scrollTo = useSmoothScroll()
  if (!show) return null

  return (
    <div className="topbar">
      <div className="topbar-inner">
        <div className="topbar-scroll">
          {[0, 1].map(i => (
            <span className="topbar-text" key={i} aria-hidden={i === 1}>
              <i className="fas fa-star" /> Now Booking for Summer 2026 &nbsp;•&nbsp; Limited Slots Available &nbsp;•&nbsp;
              <a href="#contact" onClick={e => { e.preventDefault(); scrollTo('#contact') }}>Book Your Session →</a>
            </span>
          ))}
        </div>
      </div>
      <button className="topbar-close" onClick={() => setShow(false)} aria-label="Close"><i className="fas fa-times" /></button>
    </div>
  )
}
