import React from "react";
import { HeroGlow } from "../HeroGlow";
import Link from "next/link";

type Crumb = { label: string; href?: string };

const Crumbs: React.FC<{ items?: Crumb[] }> = ({ items }) =>
  items?.length ? (
    <nav aria-label="Breadcrumb" className="s-crumbs">
      {items.map((item, index) => (
        <React.Fragment key={item.label}>
          {index ? <span aria-hidden="true">/</span> : null}
          {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
        </React.Fragment>
      ))}
    </nav>
  ) : null;

/**
 * Full-height blue hero for inner pages: title low on the page with a "+"
 * marker, then a dashed rule and up to two lead paragraphs.
 */
export const GradientHero: React.FC<{
  title: React.ReactNode;
  lead: React.ReactNode[];
  crumbs?: Crumb[];
  aside?: React.ReactNode;
  /** A HeroPanel with this page's own data. */
  panel?: React.ReactNode;
  seed?: number;
}> = ({ title, lead, crumbs, aside, panel, seed }) => (
  <section className="s-phero" aria-labelledby="page-title" data-dark>
    <div className="s-hero-bg" aria-hidden="true">
      <HeroGlow seed={seed} />
    </div>
    <div className="s-phero-inner">
      <div className="s-phero-title">
        {panel}
        <Crumbs items={crumbs} />
        <span className="s-plus" aria-hidden="true" />
        <div className="s-mask">
          <h1 id="page-title" className="s-h2" data-m-hero>
            {title}
          </h1>
        </div>
        {aside ? <div className="s-phero-aside">{aside}</div> : null}
      </div>
      <div className="s-phero-row">
        {lead.map((text, index) => (
          <div key={index} className="s-mask">
            <p className="s-p8" data-m-hero>
              {text}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/**
 * White hero with a blue glow in the top-right corner. `side` puts content
 * (a form, a fact list) beside the title; `children` runs below it.
 */
export const LightHero: React.FC<{
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs?: Crumb[];
  side?: React.ReactNode;
  children?: React.ReactNode;
}> = ({ title, intro, crumbs, side, children }) => (
  <section className={`s-lhero ${side ? "s-lhero--split" : ""}`} aria-labelledby="page-title">
    <div className="s-lhero-glow" aria-hidden="true" />
    <div className="s-lhero-head">
      <div className="s-lhero-title">
        <Crumbs items={crumbs} />
        <span className="s-plus" aria-hidden="true" />
        <div className="s-mask">
          <h1 id="page-title" className="s-h2" data-m-hero>
            {title}
          </h1>
        </div>
        {intro ? (
          <div className="s-mask">
            <div className="s-lhero-intro" data-m-hero>
              {intro}
            </div>
          </div>
        ) : null}
      </div>
      {side ? <div className="s-lhero-side">{side}</div> : null}
    </div>
    {children ? <div className="s-lhero-body">{children}</div> : null}
  </section>
);
