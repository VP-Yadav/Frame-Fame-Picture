import React from "react";
import { processSteps } from "../data/siteData";
import { useScrollReveal } from "../hooks/useAnimations";

function Step({ s, last }) {
  const [ref, vis] = useScrollReveal();
  return (
    <div className={`step fade-in${vis ? " visible" : ""}`} ref={ref}>
      <div className="step-number">{s.num}</div>
      {!last && <div className="step-line" />}
      <h4>{s.title}</h4>
      <p>{s.desc}</p>
    </div>
  );
}

export default function Process() {
  return (
    <section className="process">
      <div className="container">
        <p className="section-label center">How It Works</p>
        <h2 className="section-title center">
          From Hello to <span className="highlight">Forever</span>
        </h2>
        <div className="process-steps">
          {processSteps.map((s, i) => (
            <Step key={s.num} s={s} last={i === processSteps.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
