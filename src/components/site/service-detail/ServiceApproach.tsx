import React from "react";
import { Mask, Subtitle } from "../ui";

/* Confirmed facts only: free discovery, written scope + fixed estimate,
   weekly demos, code & IP to the client, first months of support. */
export const ServiceApproach: React.FC = () => (
  <section className="s-band s-band--ink s-section s-svapp" aria-labelledby="svapp-title" data-m-section data-dark>
    <div className="s-svapp-glow" aria-hidden="true" data-m-drift="bottom" />
    <hr className="s-rule" />
    <Subtitle as="p" className="s-svapp-sub">
      Our approach
    </Subtitle>
    <Mask>
      <h2 id="svapp-title" className="s-statement s-svapp-statement">
        Understanding the business is central to how we build. We learn how it runs, who will use the software and what
        success looks like — before we recommend a single technology.
      </h2>
    </Mask>
    <div className="s-svapp-cols">
      <Mask kind="text">
        <p>
          Discovery is free. It ends in a written scope and a fixed estimate, so you know what you get, when, and for how
          much before any build work begins. Where a different approach will give a better result than the one first
          asked for, we say so — with the reason.
        </p>
      </Mask>
      <Mask kind="text">
        <p>
          While we build, you see a demo every week, so changes are caught early. The code, designs and IP are yours, an
          NDA is signed on request, and the first months of support after launch are included, as set in your agreement.
        </p>
      </Mask>
    </div>
    <div className="s-svapp-foot" aria-hidden="true">
      <span className="s-pluses">
        <span className="s-plus" data-m-plus />
        <span className="s-plus" data-m-plus />
      </span>
      <span className="s-plus" data-m-plus />
    </div>
  </section>
);
