import React, { useState, useMemo } from "react";
import { galleryFilters, galleryItems } from "../data/siteData";
import { useLightbox } from "./LightboxContext";

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const { open } = useLightbox();
  const items = useMemo(
    () =>
      filter === "all"
        ? galleryItems
        : galleryItems.filter((i) => i.category === filter),
    [filter],
  );

  const click = (item) => {
    const imgs = items.map((i) => ({ src: i.img, caption: i.title }));
    open(
      imgs,
      items.findIndex((i) => i.id === item.id),
    );
  };

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <p className="section-label center">Our Portfolio</p>
        <h2 className="section-title center">
          A Peek Into Our <span className="highlight">Gallery</span>
        </h2>
        <p className="section-subtitle">
          Moments we've been privileged to capture — each one a little universe
          of love.
        </p>
        <div className="gallery-filters">
          {galleryFilters.map((f) => (
            <button
              key={f}
              className={`filter-btn${filter === f ? " active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {items.map((item) => (
            <div
              key={item.id}
              className={`gallery-item${item.tall ? " tall" : ""}`}
              onClick={() => click(item)}
            >
              <div className="gallery-card">
                <img src={item.img} alt={item.title} loading="lazy" />
                <div className="gallery-overlay">
                  <span className="gallery-tag">{item.category}</span>
                  <h4>{item.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
