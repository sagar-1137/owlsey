"use client";

import React from "react";
import { TESTIMONIALS } from "@/data/testimonials";
import { Arrow, Mask } from "../ui";
import { useSlider } from "../useSlider";

const QuoteMark = () => (
  <svg viewBox="0 0 44 40" className="x-voice-mark" fill="currentColor" aria-hidden="true">
    <path d="M0 40V24.6C0 10.9 6 2.7 18 0l2.1 5.4C13.5 7.6 10.1 12 9.6 18.4H18V40H0Zm24.3 0V24.6C24.3 10.9 30.3 2.7 42.3 0L44 5.4c-6.6 2.2-10 6.6-10.5 13H42V40H24.3Z" />
  </svg>
);

/** Dark band with a blue glow: a short lead left, real client words right. */
export const ExpVoices: React.FC = () => {
  const count = TESTIMONIALS.length;
  const { index, goTo, next, prev, bind } = useSlider(Math.max(count, 1), { autoplay: 10000 });
  if (!count) return null;

  return (
    <section className="s-band s-band--ink s-section x-voices" aria-label="What clients say" data-m-section data-dark>
      <div className="x-voices-glow" aria-hidden="true" />
      <div className="x-voices-grid">
        <div className="x-voices-lead">
          <Mask kind="text">
            <p>
              Clients judge the work the way we do: did the software fit how the business runs, and was the project run
              the way it was promised?
            </p>
          </Mask>
          {count > 1 ? (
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
          ) : null}
        </div>
        <div className="x-voices-right">
          <div className="s-slider" {...bind} aria-roledescription="carousel" aria-live="polite">
            <div className="s-track" style={{ transform: `translateX(calc(-${index} * (100% + 100px)))` }}>
              {TESTIMONIALS.map((item, i) => (
                <figure key={item.role} className="x-voice" aria-hidden={i !== index}>
                  <QuoteMark />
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
          {count > 1 ? (
            <div className="s-arrows x-voices-arrows">
              <button type="button" className="s-round x-round-light" onClick={prev} aria-label="Previous testimonial">
                <Arrow className="rotate-180" />
              </button>
              <button type="button" className="s-round x-round-light" onClick={next} aria-label="Next testimonial">
                <Arrow />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};
