import React from "react";
import Link from "next/link";
import { Arrow, Mask } from "../ui";

type Offer = { title: string; text: string; href?: string };

/**
 * "+ WHAT WE BUILD" rule, a lead sentence at statement size, a short note,
 * then dashed rows: offer title left, what it is right (with a link when the
 * offer has its own page).
 */
export const ServiceOffers: React.FC<{ name: string; offers: Offer[]; industry?: boolean }> = ({ name, offers, industry }) => (
  <section className="s-band s-band--paper s-section s-svoff" aria-labelledby="svoff-title" data-m-section>
    <p className="s-svlabel">
      <span className="s-plus" data-m-plus aria-hidden="true" />
      <span className="s-label">What we build</span>
    </p>
    <div className="s-svoff-lead">
      <Mask>
        <h2 id="svoff-title" className="s-h3">
          {industry
            ? `Software for ${name.toLowerCase()} businesses, shaped around how each one runs. We start from the requirement, not a package.`
            : `${name} covers a wide range of systems, and every business needs a different mix. We start from the requirement, not a package.`}
        </h2>
      </Mask>
      <Mask kind="text">
        <p className="s-svoff-note">
          These are the systems we most often build {industry ? "in this industry" : "under this service"}. Each one is scoped in writing, with a fixed
          estimate, before any build work begins.
        </p>
      </Mask>
    </div>
    <div className="s-svoff-list">
      {offers.map((offer) => (
        <article key={offer.title} className="s-svoff-row">
          <Mask>
            <h3 className="s-h3 s-svoff-title">{offer.title}</h3>
          </Mask>
          <div className="s-svoff-body">
            <Mask kind="text">
              <p>{offer.text}</p>
            </Mask>
            {offer.href ? (
              <Link href={offer.href} className="s-textlink">
                Learn more<span className="sr-only"> about {offer.title}</span> <Arrow />
              </Link>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  </section>
);
