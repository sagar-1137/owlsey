import React from "react";
import { Btn, Mask, Subtitle } from "../ui";
import { ProcessBand } from "../sections/ProcessBand";

/** A stepped line drawing: releases built up in stages. */
const StepsArt = () => (
  <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="1.2" className="s-principle-art" aria-hidden="true">
    <rect x="62" y="2" width="31" height="31" />
    <rect x="32" y="32" width="31" height="31" />
    <rect x="2" y="62" width="31" height="31" />
    <path d="M8 48 L46 10 M46 10 H34 M46 10 V22" />
  </svg>
);

export const HomeApproach: React.FC = () => (
  <>
    <section id="approach" className="s-band s-band--paper s-section" aria-labelledby="approach-title" data-m-section>
      <div className="s-approach">
        <Mask>
          <h2 id="approach-title" className="s-h2" style={{ maxWidth: 560 }}>
            How we build custom software
          </h2>
        </Mask>
        <Subtitle right>How we work</Subtitle>
        <Mask kind="text">
          <p className="s-p8">
            Every business runs differently, so we don&apos;t start from a template. We begin with a free discovery to
            understand the requirement, then give you a written scope and a fixed estimate before any build work begins.
          </p>
        </Mask>
        <Mask kind="text">
          <p className="s-p8">
            From there a small, senior team designs, builds and releases in steps — with a demo every week, so you see
            progress as it happens and changes surface early, not at the end.
          </p>
        </Mask>
      </div>
    </section>

    <ProcessBand />

    <section className="s-band s-band--ink s-section s-glow-tl" aria-labelledby="principles-title" data-m-section data-dark>
      <Mask>
        <p id="principles-title" className="s-statement s-principles-statement">
          Requirement first, stack second — so the software fits how your business works, not the other way round.
        </p>
      </Mask>

      <div className="s-principle s-principle--a">
        <div className="s-principle-copy">
          <Mask kind="text">
            <p>
              Our engineers work across web, mobile and cloud — React, Next.js, Flutter, Node.js and more — so we choose
              the stack that suits your requirement, not the one we happen to prefer.
            </p>
          </Mask>
        </div>
        <StepsArt />
      </div>

      <div className="s-principle s-principle--b">
        <div className="s-principle-copy">
          <Mask kind="text">
            <p>
              From the first call to launch and beyond, communication stays clear: a written scope, weekly demos, and the
              first months of support included, as set in your agreement.
            </p>
          </Mask>
          <Btn href="/experience" tone="blue">
            How we deliver
          </Btn>
        </div>
      </div>
    </section>
  </>
);
