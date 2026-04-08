import React, { useState } from "react";
import { navLinks } from "../data/siteData";
import { useScrollY, useSmoothScroll } from "../hooks/useAnimations";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollY() > 60;
  const scrollTo = useSmoothScroll();

  const go = (e, href) => {
    e.preventDefault();
    scrollTo(href);
    setOpen(false);
  };

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="container nav-container">
        <a href="#home" className="logo" onClick={(e) => go(e, "#home")}>
          <img src="/icon.jpeg" alt="Frame Fame Capture" className="logo-icon-img" />
          <div>
            <span className="logo-text">Frame Fame Picture</span>
            <span className="logo-sub">Capture It All</span>
          </div>
        </a>

        <ul className={`nav-links${open ? " open" : ""}`}>
          <li className="nav-links-mobile-header">
            <img src="/icon.jpeg" alt="Frame Fame Capture" className="logo-icon-img" />
            <span className="logo-text" style={{ color: "var(--text-dark)" }}>
              Frame Fame Picture
            </span>
            <button
              className="nav-sidebar-close"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <i className="fas fa-times" />
            </button>
          </li>
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={(e) => go(e, l.href)}>
                {l.label}
              </a>
            </li>
          ))}
          <li className="nav-mobile-cta">
            <a
              href="#contact"
              className="btn btn-primary btn-block"
              onClick={(e) => go(e, "#contact")}
            >
              Book a Session
            </a>
          </li>
        </ul>

        <div className="nav-right">
          <a
            href="#contact"
            className="nav-cta-btn"
            onClick={(e) => go(e, "#contact")}
          >
            <span className="nav-cta-text">Get Started</span>
            <i className="fas fa-arrow-right" />
          </a>
          <button
            className={`nav-toggle${open ? " active" : ""}`}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
}
