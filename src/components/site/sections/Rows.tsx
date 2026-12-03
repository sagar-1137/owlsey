import React from "react";
import { Mask, Subtitle } from "../ui";

export type Row = { title: React.ReactNode; body: React.ReactNode; meta?: React.ReactNode; key?: string };

/**
 * "+ + LABEL" rule, then rows of title (left) and copy (right) split by
 * dashed lines — for beliefs, offers, steps and clauses.
 */
export const RowsSection: React.FC<{
  id?: string;
  label: string;
  heading?: React.ReactNode;
  rows: Row[];
  tone?: "paper" | "ink";
  numbered?: boolean;
  footer?: React.ReactNode;
}> = ({ id, label, heading, rows, tone = "paper", numbered = false, footer }) => (
  <section
    id={id}
    className={`s-band s-band--${tone} s-section s-rows`}
    aria-label={typeof heading === "string" ? heading : label}
    data-m-section
    {...(tone === "ink" ? { "data-dark": true } : {})}
  >
    <hr className="s-rule" />
    <Subtitle right>{label}</Subtitle>
    {heading ? (
      <Mask className="s-rows-heading">
        <h2 className="s-h3">{heading}</h2>
      </Mask>
    ) : (
      // Rows are h3s; without a visible heading the label stands in as the
      // section's h2 so the page outline doesn't skip a level.
      <h2 className="sr-only">{label}</h2>
    )}
    <div className="s-rows-list">
      {rows.map((row, index) => (
        <article key={row.key ?? (typeof row.title === "string" ? row.title : index)} className="s-row">
          <div className="s-row-head">
            {numbered ? <span className="s-row-num">{String(index + 1).padStart(2, "0")}</span> : null}
            <Mask>
              <h3 className="s-h4">{row.title}</h3>
            </Mask>
            {row.meta ? <div className="s-row-meta">{row.meta}</div> : null}
          </div>
          <Mask kind="text">
            <div className="s-row-body">{row.body}</div>
          </Mask>
        </article>
      ))}
    </div>
    {footer ? <div className="s-rows-foot">{footer}</div> : null}
  </section>
);
