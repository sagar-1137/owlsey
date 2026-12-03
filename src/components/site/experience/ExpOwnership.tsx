import React from "react";
import { Mask } from "../ui";

const StepsArt = () => (
  <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="1.2" className="x-own-art" aria-hidden="true">
    <rect x="62" y="2" width="31" height="31" />
    <rect x="32" y="32" width="31" height="31" />
    <rect x="2" y="62" width="31" height="31" />
    <path d="M8 48 L46 10 M46 10 H34 M46 10 V22" />
  </svg>
);

/** Dark: what the client keeps, then a closing statement about support. */
export const ExpOwnership: React.FC = () => (
  <section className="s-band s-band--ink s-section x-own" aria-labelledby="x-own-title" data-m-section data-dark>
    <Mask>
      <h2 id="x-own-title" className="s-h2">
        Yours to keep
      </h2>
    </Mask>
    <hr className="s-rule x-own-rule" />
    <div className="x-own-intro">
      <Mask kind="text">
        <p>
          When the work is done, the source code, designs and accounts are handed over to you. The repository can live in
          your own organisation from day one, so nothing about the software depends on us.
        </p>
      </Mask>
    </div>
    <hr className="s-rule x-own-rule" />
    <div className="x-own-row">
      <StepsArt />
      <Mask kind="text">
        <p className="x-own-text">
          We sign an NDA whenever you need one, before you share any details. Where a client asks for confidentiality, we
          describe the system we built without naming them — in our portfolio and anywhere else.
        </p>
      </Mask>
    </div>
    <div className="x-own-statement">
      <Mask>
        <p className="s-statement">
          Our support doesn&apos;t end at launch. The first months are included, as agreed — and when you are ready,
          everything is handed to your team with documentation.
        </p>
      </Mask>
    </div>
  </section>
);
