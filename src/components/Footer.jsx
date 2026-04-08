import React, { useState } from "react";
import { quickLinks, sessionLinks } from "../data/siteData";
import { useSmoothScroll } from "../hooks/useAnimations";

export default function Footer() {
  const scrollTo = useSmoothScroll();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const go = (e, href) => {
    e.preventDefault();
    scrollTo(href);
  };
  const sub = (e) => {
    e.preventDefault();
    if (!email) return;
    console.log("Newsletter:", email);
    setDone(true);
    setTimeout(() => {
      setDone(false);
      setEmail("");
    }, 3000);
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#home" className="logo" onClick={(e) => go(e, "#home")}>
            <img src="/icon.jpeg" alt="Frame Fame Capture" className="logo-icon-img" />
            <span className="logo-text">Frame Fame Picture</span>
          </a>
          <p>
            Turning everyday moments into extraordinary memories. Specializing
            in newborn, milestone, and family photography.
          </p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={(e) => go(e, l.href)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-links">
          <h4>Sessions</h4>
          <ul>
            {sessionLinks.map((l) => (
              <li key={l}>
                <a href="#services" onClick={(e) => go(e, "#services")}>
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-newsletter">
          <h4>Stay Updated</h4>
          <p>
            Get photography tips and special offers delivered to your inbox.
          </p>
          <form className="newsletter-form" onSubmit={sub}>
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary">
              {done ? "✓" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>
            &copy; {new Date().getFullYear()} Frame Fame Picture. Made with{" "}
            <span style={{ color: "var(--coral)" }}>♥</span> in Mumbai.
          </p>
        </div>
      </div>
    </footer>
  );
}
