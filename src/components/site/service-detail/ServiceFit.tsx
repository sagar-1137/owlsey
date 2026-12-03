import React from "react";
import { Btn, Mask } from "../ui";

/**
 * White statement band. The reference opens with one long sentence; ours is
 * the page's own "good fit" list, set at statement size, line by line.
 */
export const ServiceFit: React.FC<{ fits: string[] }> = ({ fits }) => (
  <section className="s-band s-band--paper s-section s-svfit" aria-labelledby="svfit-title" data-m-section>
    <div className="s-svfit-wrap">
      <Mask kind="text">
        <h2 id="svfit-title" className="s-svfit-label">
          A good fit when
        </h2>
      </Mask>
      <ul className="s-svfit-list">
        {fits.map((fit) => (
          <li key={fit}>
            <Mask>
              <span>{fit}</span>
            </Mask>
          </li>
        ))}
      </ul>
      <div className="s-statement-actions">
        <Btn href="/services" tone="white" className="s-btn--outline">
          All services
        </Btn>
        <Btn href="/projects" tone="white" className="s-btn--outline">
          See our work
        </Btn>
      </div>
    </div>
  </section>
);
