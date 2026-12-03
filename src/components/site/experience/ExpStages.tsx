import React from "react";
import { Btn, Mask, Subtitle } from "../ui";

export type Stage = { title: string; paras: string[]; cta?: { href: string; label: string } };

/**
 * "++ LABEL" rule, then one row per stage: a large title on the left, a few
 * paragraphs on the right (as the reference lists its solutions).
 */
export const ExpStages: React.FC<{ label: string; stages: Stage[] }> = ({ label, stages }) => (
  <section className="s-band s-band--paper s-section x-stages" aria-label={label} data-m-section>
    <hr className="s-rule" />
    <Subtitle right>{label}</Subtitle>
    <div className="x-stages-list">
      {stages.map((stage, index) => (
        <article key={stage.title} className="x-stage">
          <div className="x-stage-head">
            <span className="x-stage-num">{String(index + 1).padStart(2, "0")}</span>
            <Mask>
              <h2 className="s-h3">{stage.title}</h2>
            </Mask>
            {stage.cta ? (
              <Btn href={stage.cta.href} tone="black">
                {stage.cta.label}
              </Btn>
            ) : null}
          </div>
          <div className="x-stage-body">
            {stage.paras.map((para) => (
              <Mask key={para} kind="text">
                <p>{para}</p>
              </Mask>
            ))}
          </div>
        </article>
      ))}
    </div>
  </section>
);
