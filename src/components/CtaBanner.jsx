import React from "react";
import { ctaImage } from "../data/siteData";
import { useSmoothScroll } from "../hooks/useAnimations";

export default function CtaBanner() {
  const scrollTo = useSmoothScroll();
  return (
    <section className="cta-banner">
      <div className="cta-bg" style={{ backgroundImage: `url(${ctaImage})` }} />
      <div className="cta-overlay-dark" />
      <div className="container cta-content">
        <h2>
          Ready to Capture Your Little One's{" "}
          <span className="highlight-light">Magic</span>?
        </h2>
        <p>
          Limited slots available each month — book early to secure your date!
        </p>
        <a
          href="#contact"
          className="btn btn-white"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#contact");
          }}
        >
          Book Your Session Today
        </a>
      </div>
    </section>
  );
}
