"use client";

import React from "react";
import { TESTIMONIALS } from "@/data/testimonials";
import { Arrow, Mask } from "../ui";
import { useSlider } from "../useSlider";

/** "What our clients say": title left, quote right with a large quote mark.
 *  Real client words only; hidden while the list is empty. */
export const ServiceWords: React.FC = () => {
  const count = TESTIMONIALS.length;
  const { index, goTo, next, prev, bind } = useSlider(Math.max(count, 1), { autoplay: 10000 });
  if (!count) return null;

  return (
    <section className="s-band s-band--paper s-section s-svwords" aria-labelledby="svwords-title" data-m-section>
      <div className="s-svwords-grid">
        <Mask>
          <h2 id="svwords-title" className="s-h2">
            What our clients say
          </h2>
        </Mask>
        <div className="s-svwords-right">
          <div className="s-slider" {...bind} aria-roledescription="carousel" aria-live="polite">
            <div className="s-track" style={{ transform: `translateX(calc(-${index} * (100% + 100px)))` }}>
              {TESTIMONIALS.map((item, i) => (
                <figure key={item.role} className="s-svwords-item" aria-hidden={i !== index}>
                  <svg viewBox="0 0 44 40" className="s-svwords-mark" fill="currentColor" aria-hidden="true">
                    <path d="M0 40V24.6C0 10.9 6 2.7 18 0l2.1 5.4C13.5 7.6 10.1 12 9.6 18.4H18V40H0Zm24.3 0V24.6C24.3 10.9 30.3 2.7 42.3 0L44 5.4c-6.6 2.2-10 6.6-10.5 13H42V40H24.3Z" />
                  </svg>
                  <div>
                    <blockquote>{item.quote}</blockquote>
                    <figcaption>
                      {item.name ? <strong>{item.name}</strong> : null}
                      <span>{item.role}</span>
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
      {count > 1 ? (
        <div className="s-svwords-nav">
          <div className="s-dots" role="tablist" aria-label="Choose a testimonial">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.role}
                type="button"
                role="tab"
                aria-label={`Testimonial ${i + 1} of ${count}`}
                aria-selected={i === index}
                aria-current={i === index}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <div className="s-arrows">
            <button type="button" className="s-round" onClick={prev} aria-label="Previous testimonial">
              <Arrow className="rotate-180" />
            </button>
            <button type="button" className="s-round" onClick={next} aria-label="Next testimonial">
              <Arrow />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
};
