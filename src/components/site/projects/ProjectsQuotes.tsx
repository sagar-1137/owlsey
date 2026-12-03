"use client";

import React from "react";
import { TESTIMONIALS } from "@/data/testimonials";
import { Arrow, Subtitle } from "../ui";
import { useSlider } from "../useSlider";

const QuoteMark = () => (
  <svg viewBox="0 0 44 40" className="p-quote-mark" fill="currentColor" aria-hidden="true">
    <path d="M0 40V24.6C0 10.9 6 2.7 18 0l2.1 5.4C13.5 7.6 10.1 12 9.6 18.4H18V40H0Zm24.3 0V24.6C24.3 10.9 30.3 2.7 42.3 0L44 5.4c-6.6 2.2-10 6.6-10.5 13H42V40H24.3Z" />
  </svg>
);

/**
 * Blue testimonial band: large quote on the right, who said it underneath,
 * dots and arrows. Real client words only; hidden while the list is empty.
 * Quotes are never tied to a case here (NDA clients could be identified).
 */
export const ProjectsQuotes: React.FC = () => {
  const count = TESTIMONIALS.length;
  const { index, goTo, next, prev, bind } = useSlider(Math.max(count, 1), { autoplay: 10000 });
  if (!count) return null;

  return (
    <section className="s-band s-band--blue s-section p-quotes" aria-label="What clients say" data-m-section data-dark>
      <hr className="s-rule" />
      <Subtitle right>In their words</Subtitle>
      <div className="p-quotes-grid">
        <QuoteMark />
        <div className="s-slider p-quotes-slider" {...bind} aria-roledescription="carousel" aria-live="polite">
          <div className="s-track" style={{ transform: `translateX(calc(-${index} * (100% + 100px)))` }}>
            {TESTIMONIALS.map((item, i) => (
              <figure key={item.role} className="p-quote" aria-hidden={i !== index}>
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  {item.name ? <strong>{item.name}</strong> : null}
                  <span>{item.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
      {count > 1 ? (
        <div className="p-quotes-nav">
          <div className="s-dots" role="tablist" aria-label="Choose a testimonial">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.role}
                type="button"
                role="tab"
                aria-label={`Testimonial ${i + 1} of ${count}`}
                aria-selected={i === index}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <div className="s-arrows">
            <button type="button" className="s-round p-round-light" onClick={prev} aria-label="Previous testimonial">
              <Arrow className="rotate-180" />
            </button>
            <button type="button" className="s-round p-round-light" onClick={next} aria-label="Next testimonial">
              <Arrow />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
};
