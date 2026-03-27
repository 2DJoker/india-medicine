"use client";

import { useEffect, useState } from "react";

type NewsItem = {
  date: string;
  title: string;
  image: string;
  summary: string;
};

export function NewsCarousel({
  items,
  prevLabel,
  nextLabel
}: {
  items: NewsItem[];
  prevLabel: string;
  nextLabel: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % items.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [items.length]);

  if (items.length === 0) {
    return null;
  }

  const prev = () => setIndex((current) => (current - 1 + items.length) % items.length);
  const next = () => setIndex((current) => (current + 1) % items.length);

  return (
    <section className="news-carousel" aria-roledescription="carousel">
      <div className="news-carousel-viewport">
        <div className="news-carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {items.map((item) => (
            <article key={`${item.date}-${item.title}`} className="news-slide">
              <img src={item.image} alt={item.title} className="news-slide-image" loading="lazy" />
              <p className="news-date">{item.date}</p>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </div>

      {items.length > 1 ? (
        <div className="news-controls">
          <button type="button" onClick={prev} aria-label={prevLabel}>
            {prevLabel}
          </button>
          <div className="news-dots" aria-hidden="true">
            {items.map((_, dotIndex) => (
              <span key={dotIndex} className={dotIndex === index ? "active" : ""} />
            ))}
          </div>
          <button type="button" onClick={next} aria-label={nextLabel}>
            {nextLabel}
          </button>
        </div>
      ) : null}
    </section>
  );
}
