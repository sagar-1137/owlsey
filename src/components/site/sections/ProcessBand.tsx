import React from "react";

/** The delivery path, in the order a client lives it (confirmed facts only). */
export const PROCESS_STEPS = [
  { title: "Free discovery", note: "We learn the business and the requirement." },
  { title: "Written scope", note: "A fixed estimate before any build work." },
  { title: "Design & build", note: "A small, senior team, in steps." },
  { title: "Weekly demos", note: "Progress you see, changes caught early." },
  { title: "Launch & support", note: "First months included, per agreement." },
];

/** Blue parallax strip with the five steps on a dashed path. */
export const ProcessBand: React.FC<{ steps?: Array<{ title: string; note: string }> }> = ({ steps = PROCESS_STEPS }) => (
  <div className="s-parallax s-process" data-m-parallax data-dark>
    <div className="s-parallax-img s-process-layer" data-m-parallax-img>
      <ol className="s-process-steps" aria-label="How a project runs" style={{ "--s-steps": steps.length } as React.CSSProperties}>
        {steps.map((step, index) => (
          <li key={step.title} className="s-process-step">
            <span className="s-process-num" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="s-process-node" aria-hidden="true" />
            <strong>{step.title}</strong>
            <span>{step.note}</span>
          </li>
        ))}
      </ol>
    </div>
  </div>
);
