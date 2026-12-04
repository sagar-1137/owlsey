"use client";

import React, { useState } from "react";
import { HOME_FAQS } from "@/data/faqs";
import { Btn, Mask, Subtitle } from "../ui";

type Faq = { q: string; a: string };

const schemaFor = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

/** One answer open at a time; the panel animates to its own height. */
export const HomeFaq: React.FC<{
  faqs?: Faq[];
  title?: string;
  id?: string;
  schema?: boolean;
  /** `split`: title (and link) in a left column, answers right — shorter band. */
  layout?: "stacked" | "split";
  more?: { href: string; label: string };
}> = ({
  faqs = HOME_FAQS,
  title = "Questions about custom software development",
  id = "faq",
  schema = true,
  layout = "stacked",
  more,
}) => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id={id} className={`s-band s-band--blue s-section ${layout === "split" ? "s-faq--split" : ""}`} aria-labelledby={`${id}-title`} data-m-section data-dark>
      {schema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(faqs)) }} /> : null}
      <hr className="s-rule" />
      <div className="s-faq-head">
        <Subtitle>Questions</Subtitle>
      </div>
      <div className="s-faq-body">
        <Mask>
          <h2 id={`${id}-title`} className="s-h3">
            {title}
          </h2>
        </Mask>
        {more ? (
          <div className="s-faq-more">
            <Btn href={more.href} tone="white">
              {more.label}
            </Btn>
          </div>
        ) : null}
        <div>
          {faqs.map(({ q, a }, index) => {
            const isOpen = open === index;
            return (
              <div key={q} className={`s-faq-item ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="s-faq-btn"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-a-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span className="s-faq-main">
                    <span className="s-faq-num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="s-faq-title">{q}</span>
                  </span>
                  <span className="s-plus s-faq-icon" aria-hidden="true" />
                </button>
                <div
                  id={`${id}-a-${index}`}
                  className="s-faq-hidden"
                  role="region"
                  aria-hidden={!isOpen}
                >
                  <div>
                    <p>{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
