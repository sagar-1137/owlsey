import React from "react";
import { Mask, Subtitle } from "../ui";

/** Big title left, "++ OUR APPROACH" right, two short columns below. */
export const ExpApproach: React.FC = () => (
  <section className="s-band s-band--paper s-section x-approach" aria-labelledby="x-approach-title" data-m-section>
    <div className="x-approach-grid">
      <Mask className="x-approach-title">
        <h2 id="x-approach-title" className="s-h2">
          What sets us apart is how we decide what to build.
        </h2>
      </Mask>
      <div className="x-approach-label">
        <hr className="s-rule" />
        <Subtitle right>Our approach</Subtitle>
      </div>
      <Mask kind="text" className="x-approach-a">
        <p>
          Many projects start from a fixed stack or a ready-made package. We start from the requirement, then choose the
          technology that fits it — tested against cost, scale and who will run the software after launch.
        </p>
      </Mask>
      <Mask kind="text" className="x-approach-b">
        <p>
          Hard problems are welcome. When a better result needs a different technology or approach than the one first
          asked for, we say so — with the reason — before anything is built.
        </p>
      </Mask>
    </div>
  </section>
);
