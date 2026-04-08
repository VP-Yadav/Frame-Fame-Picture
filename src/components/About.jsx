import React from "react";
import { aboutImages, aboutFeatures } from "../data/siteData";
import { useScrollReveal } from "../hooks/useAnimations";

export default function About() {
  const [imgRef, imgVis] = useScrollReveal();
  const [txtRef, txtVis] = useScrollReveal();

  return (
    <section className="about" id="about">
      <div className="container about-grid">
        <div
          className={`about-images fade-in${imgVis ? " visible" : ""}`}
          ref={imgRef}
        >
          <div className="about-img about-img-1">
            <img src={aboutImages.img1} alt="Baby in wrap" loading="lazy" />
          </div>
          <div className="about-img about-img-2">
            <img src={aboutImages.img2} alt="Child laughing" loading="lazy" />
          </div>
          <div className="about-badge">
            <span className="badge-number">8+</span>
            <span className="badge-text">
              Years of
              <br />
              Magic
            </span>
          </div>
        </div>
        <div
          className={`about-content fade-in${txtVis ? " visible" : ""}`}
          ref={txtRef}
        >
          <p className="section-label">About Us</p>
          <h2 className="section-title">
            We See the World
            <br />
            Through <span className="highlight">Little Eyes</span>
          </h2>
          <p className="about-text">
            At Frame Fame Picture, we believe every child is a universe of joy
            waiting to be explored. Our approach is gentle, patient, and full of
            play — because the best photos happen when kids are simply being
            kids.
          </p>
          <p className="about-text">
            Founded by a mother-photographer duo, we understand the chaos and
            beauty of childhood. We don't just take pictures; we tell your
            family's story in colors, light, and laughter.
          </p>
          <div className="about-features">
            {aboutFeatures.map((f) => (
              <div className="feature" key={f.title}>
                <div className="feature-icon">
                  <i className={`fas ${f.icon}`} />
                </div>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
