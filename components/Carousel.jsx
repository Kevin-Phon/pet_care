"use client";

import { useEffect, useMemo, useState } from "react";

export default function Carousel({
  slides,
  interval = 5000,
  className = "",
  controlsLabel,
  dotLabel,
  previousLabel,
  nextLabel,
}) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slideCount = slides.length;

  const activeIndex = useMemo(() => {
    if (slideCount === 0) {
      return 0;
    }

    return ((index % slideCount) + slideCount) % slideCount;
  }, [index, slideCount]);

  useEffect(() => {
    if (isPaused || slideCount <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setIndex((currentIndex) => currentIndex + 1);
    }, interval);

    return () => window.clearInterval(timer);
  }, [interval, isPaused, slideCount]);

  return (
    <div
      className={`carousel ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="carousel-viewport">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides}
        </div>
      </div>

      <div className="carousel-controls" aria-label={controlsLabel}>
        <button
          className="carousel-button"
          type="button"
          onClick={() => setIndex(activeIndex - 1)}
          aria-label={previousLabel}
        >
          &lsaquo;
        </button>
        <div className="carousel-dots" aria-label={dotLabel}>
          {slides.map((_, dotIndex) => (
            <button
              className={`carousel-dot${
                dotIndex === activeIndex ? " is-active" : ""
              }`}
              type="button"
              aria-label={`Go to slide ${dotIndex + 1}`}
              aria-current={dotIndex === activeIndex ? "true" : "false"}
              onClick={() => setIndex(dotIndex)}
              key={dotIndex}
            />
          ))}
        </div>
        <button
          className="carousel-button"
          type="button"
          onClick={() => setIndex(activeIndex + 1)}
          aria-label={nextLabel}
        >
          &rsaquo;
        </button>
      </div>
    </div>
  );
}
