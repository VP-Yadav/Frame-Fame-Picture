import React, { useEffect, useRef } from "react";
import { useLightbox } from "./LightboxContext";

export default function Lightbox() {
  const { isOpen, idx, images, close, next, prev } = useLightbox();
  const closedByBackBtn = useRef(false);
  const touchStart = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!isOpen) return;

    closedByBackBtn.current = false;
    window.history.pushState({ lightbox: true }, "");

    const handlePopState = () => {
      closedByBackBtn.current = true;
      close();
    };
    const handleKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("popstate", handlePopState);
    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("keydown", handleKey);
      if (!closedByBackBtn.current && window.history.state?.lightbox) {
        window.history.back();
      }
    };
  }, [isOpen, close, next, prev]);

  if (!isOpen || !images.length) return null;
  const cur = images[idx];

  const onTouchStart = (e) => {
    touchStart.current = {
      x: e.changedTouches[0].screenX,
      y: e.changedTouches[0].screenY,
    };
  };
  const onTouchEnd = (e) => {
    const dx = touchStart.current.x - e.changedTouches[0].screenX;
    const dy = Math.abs(touchStart.current.y - e.changedTouches[0].screenY);
    if (Math.abs(dx) > 50 && dy < 100) {
      dx > 0 ? next() : prev();
    }
  };

  return (
    <div
      className="lightbox open"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="lightbox-overlay" onClick={close} />
      <button className="lightbox-close" onClick={close}>
        <i className="fas fa-times" />
      </button>
      <button className="lightbox-arrow lightbox-prev" onClick={prev}>
        <i className="fas fa-chevron-left" />
      </button>
      <button className="lightbox-arrow lightbox-next" onClick={next}>
        <i className="fas fa-chevron-right" />
      </button>
      <div className="lightbox-content">
        <img src={cur.src} alt={cur.caption} />
        <div className="lightbox-caption">{cur.caption}</div>
      </div>
    </div>
  );
}
