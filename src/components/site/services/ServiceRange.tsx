import React from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { PROJECT_CASES } from "@/data/projectCases";
import { Arrow, Mask, Subtitle } from "../ui";

export type RangeItem = {
  id: string;
  title: string;
  body: string;
  tag: string;
  proof: string[];
  Icon: LucideIcon;
  /** The service's own page, when it has one. */
  href?: string;
};

/** Proof links to real cases; NDA cases are listed under their generic titles. */
const Proof: React.FC<{ slugs: string[] }> = ({ slugs }) => {
  const cases = slugs.flatMap((slug) => PROJECT_CASES.filter((project) => project.slug === slug));
  if (!cases.length) return null;
  return (
    <p className="s-proof">
      <span>See it in:</span>
      {cases.map((project) => (
        <Link key={project.slug} href={`/projects/${project.slug}`}>
          {project.title}
        </Link>
      ))}
    </p>
  );
};

/**
 * "+ + LABEL" rule, then one anchored row per service: icon, title and tag on
 * the left; what it covers, proof and a contact link on the right.
 */
export const ServiceRange: React.FC<{ label: string; heading: string; items: RangeItem[] }> = ({ label, heading, items }) => (
  <section className="s-band s-band--paper s-section s-rows s-svc-range" aria-labelledby="svc-range-title" data-m-section>
    <hr className="s-rule" />
    <Subtitle right>{label}</Subtitle>
    <Mask className="s-rows-heading">
      <h2 id="svc-range-title" className="s-h3">
        {heading}
      </h2>
    </Mask>
    <div className="s-rows-list">
      {items.map(({ id, title, body, tag, proof, Icon, href }) => (
        <article key={id} id={id} className="s-row s-svc-row">
          <div className="s-row-head">
            <Icon className="s-svc-row-icon" aria-hidden="true" />
            <Mask>
              <h3 className="s-h4">{title}</h3>
            </Mask>
            <div className="s-row-meta">
              <span className="s-row-tag">{tag}</span>
            </div>
          </div>
          <Mask kind="text">
            <div className="s-row-body">
              <p>{body}</p>
              <Proof slugs={proof} />
              {href ? (
                <Link href={href} className="s-textlink">
                  More on {title.toLowerCase()} <Arrow />
                </Link>
              ) : (
                <Link href="/contact" className="s-textlink">
                  Discuss a project<span className="sr-only">: {title}</span> <Arrow />
                </Link>
              )}
            </div>
          </Mask>
        </article>
      ))}
    </div>
  </section>
);
