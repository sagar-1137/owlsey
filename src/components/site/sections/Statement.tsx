import React from "react";
import { Mask } from "../ui";

/** One large sentence, set in from the left, with optional actions under it. */
export const StatementSection: React.FC<{
  children: React.ReactNode;
  actions?: React.ReactNode;
  tone?: "paper" | "ink" | "blue";
  below?: React.ReactNode;
}> = ({ children, actions, tone = "paper", below }) => (
  <section
    className={`s-band s-band--${tone} s-section s-statement-sec`}
    data-m-section
    {...(tone !== "paper" ? { "data-dark": true } : {})}
  >
    <div className="s-statement-wrap">
      <Mask>
        <p className="s-statement">{children}</p>
      </Mask>
      {actions ? <div className="s-statement-actions">{actions}</div> : null}
    </div>
    {below}
  </section>
);
