"use client";

import React from "react";
import { TESTIMONIALS } from "@/data/testimonials";
import { Arrow, Mask } from "../ui";
import { useSlider } from "../useSlider";

const QuoteMark = () => (
  <svg viewBox="0 0 44 40" className="s-quote-mark" fill="currentColor" aria-hidden="true">
    <path d="M0 40V24.6C0 10.9 6 2.7 18 0l2.1 5.4C13.5 7.6 10.1 12 9.6 18.4H18V40H0Zm24.3 0V24.6C24.3 10.9 30.3 2.7 42.3 0L44 5.4c-6.6 2.2-10 6.6-10.5 13H42V40H24.3Z" />
  </svg>
);

/** Real client words only; the section hides itself while the list is empty. */
export const HomeTestimonials: React.FC = () => {
  const count = TESTIMONIALS.length;
  const { index, goTo, next, prev, bind } = useSlider(Math.max(count, 1), { autoplay: 10000 });
  if (!count) return null;

  return (
    <section id="testimonials" className="s-band s-band--paper s-section" aria-labelledby="testimonials-title" data-m-section>
      <div className="s-quotes">
        <div className="s-quotes-intro">
          <div>
            <Mask>
              <h2 id="testimonials-title" className="s-h2">
                Testimonials
              </h2>
            </Mask>
            <Mask kind="text">
              <p className="s-p6">
                Good software starts with understanding the business behind it. We take the time to learn how your team
                works and keep communication open from the first call to launch.
              </p>
            </Mask>
            <Mask kind="text">
              <p className="s-p6">Here is what clients say about working with Owlsey.</p>
            </Mask>
          </div>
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
        </div>

        <div className="s-quotes-right">
          <div className="s-slider" {...bind} aria-roledescription="carousel" aria-live="polite">
            <div className="s-track" style={{ transform: `translateX(calc(-${index} * (100% + 100px)))` }}>
              {TESTIMONIALS.map((item, i) => (
                <figure key={item.role} className="s-quote" aria-hidden={i !== index}>
                  <QuoteMark />
                  <div>
                    <blockquote>{item.quote}</blockquote>
                    <figcaption className="s-quote-who">
                      {item.name ? <strong>{item.name}</strong> : null}
                      <span>{item.role}</span>
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          </div>
          {count > 1 ? (
            <div className="s-arrows">
              <button type="button" className="s-round" onClick={prev} aria-label="Previous testimonial">
                <Arrow className="rotate-180" />
              </button>
              <button type="button" className="s-round" onClick={next} aria-label="Next testimonial">
                <Arrow />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};
