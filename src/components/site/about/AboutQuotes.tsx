"use client";

import React from "react";
import Link from "next/link";
import { TESTIMONIALS } from "@/data/testimonials";
import { Arrow } from "../ui";
import { useSlider } from "../useSlider";

/** Blue quote card with a centred slider; real client words only. */
export const AboutQuotes: React.FC = () => {
  const count = TESTIMONIALS.length;
  const { index, next, prev, bind } = useSlider(Math.max(count, 1), { autoplay: 9000 });
  if (!count) return null;

  return (
    <section className="s-band s-band--paper s-section s-aquote-sec" aria-label="What clients say" data-m-section>
      <div className="s-aquote" data-dark>
        <div className="s-slider" {...bind} aria-roledescription="carousel" aria-live="polite">
          <div className="s-track" style={{ transform: `translateX(calc(-${index} * (100% + 100px)))` }}>
            {TESTIMONIALS.map((item, i) => (
              <figure key={item.role} className="s-aquote-item" aria-hidden={i !== index}>
                <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
                <figcaption>
                  {item.name ? <strong>{item.name}</strong> : null}
                  <span>{item.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        {count > 1 ? (
          <div className="s-arrows s-aquote-arrows">
            <button type="button" className="s-round s-round--light" onClick={prev} aria-label="Previous testimonial">
              <Arrow className="rotate-180" />
            </button>
            <button type="button" className="s-round s-round--light" onClick={next} aria-label="Next testimonial">
              <Arrow />
            </button>
          </div>
        ) : null}
        <div className="s-aquote-foot">
          <Link href="/projects">
            See the work behind these words <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
};
