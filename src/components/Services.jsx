import React from "react";
import { services } from "../data/siteData";

import { useScrollReveal, useSmoothScroll } from "../hooks/useAnimations";
function Card({ s }) {
  const [ref, vis] = useScrollReveal();
  const scrollTo = useSmoothScroll();
  return (
    <div
      className={`service-card fade-in${s.featured ? " featured" : ""}${vis ? " visible" : ""}`}
      ref={ref}
    >
      {s.featured && <div className="featured-badge">Most Popular</div>}
      <div className="service-img">
        <img src={s.img} alt={s.title} loading="lazy" />
      </div>
      <div className="service-body">
        <h3>{s.title}</h3>
        <p className="service-desc">{s.desc}</p>
        <ul className="service-features">
          {s.features.map((f, i) => (
            <li key={i}>
              <i className="fas fa-check" /> {f}
            </li>
          ))}
        </ul>
        <div className="service-price">
          <span className="price">{s.price}</span>
          <span className="price-note">{s.priceNote}</span>
        </div>
        <a
          href="#contact"
          className="btn btn-primary btn-block"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#contact");
          }}
        >
          Book Now
        </a>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <p className="section-label center">What We Offer</p>
        <h2 className="section-title center">
          Photography <span className="highlight">Packages</span>
        </h2>
        <p className="section-subtitle">
          Tailored sessions for every stage of your little one's journey.
        </p>
        <div className="services-grid">
          {services.map((s) => (
            <Card key={s.id} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
