import React from "react";
import Link from "next/link";
import { Mask, Subtitle } from "../ui";

/**
 * Mid-page band in the page's own colour, as the reference sets one big
 * statement on its sector colour: label, a large sentence, and a short
 * side note that points to the next step.
 */
export const ServiceStatement: React.FC<{ label: string; text: string }> = ({ label, text }) => (
  <section className="s-band s-band--blue s-section s-svst" aria-label={label} data-m-section data-dark>
    <hr className="s-rule" />
    <Subtitle className="s-svst-sub">{label}</Subtitle>
    <Mask>
      <p className="s-statement s-svst-text">{text}</p>
    </Mask>
    <div className="s-svst-note">
      <span className="s-plus" data-m-plus aria-hidden="true" />
      <p>
        Not sure it fits yet? <Link href="/contact">Tell us what you need</Link> — we reply within three business days.
        Or read <Link href="/experience">how a project runs</Link>, from free discovery to support.
      </p>
    </div>
  </section>
);
