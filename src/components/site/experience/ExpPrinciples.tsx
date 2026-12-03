import React from "react";
import { Mask, Subtitle } from "../ui";

const VALUES = [
  { count: 1, unit: "demo", label: "every week — working software, not a status report" },
  { count: 3, unit: "days", label: "at most for a considered reply (business days)" },
];

/** Blue band: small lead left, large statement right, counted values below. */
export const ExpPrinciples: React.FC = () => (
  <section className="s-band s-band--blue s-section x-prin" aria-labelledby="x-prin-title" data-m-section data-dark>
    <hr className="s-rule" />
    <Subtitle as="p">Working principles</Subtitle>
    <div className="x-prin-grid">
      <Mask kind="text" className="x-prin-lead">
        <p>Measured by what ships, not by what is promised.</p>
      </Mask>
      <div className="x-prin-main">
        <Mask>
          <h2 id="x-prin-title" className="x-prin-statement">
            Durable systems, built to be maintained. Predictable delivery over optimistic estimates. Software handed over
            so your team keeps moving without us.
          </h2>
        </Mask>
        <div className="x-prin-values">
          {VALUES.map((value) => (
            <div key={value.label} className="s-value x-prin-value" data-m-value>
              <div className="s-value-head">
                <span className="s-value-num">
                  <span data-m-count={value.count}>{value.count}</span>
                  <small>{value.unit}</small>
                </span>
                <p>{value.label}</p>
              </div>
              <div className="s-value-bar" aria-hidden="true">
                <span className="s-value-load" data-m-load style={{ "--load": "100%" } as React.CSSProperties} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
