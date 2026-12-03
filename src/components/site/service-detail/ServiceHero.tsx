import React from "react";
import { HeroGlow } from "../HeroGlow";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

/**
 * Blue full-height hero for a service: breadcrumb, a small dashed icon tile
 * on the left edge (as the reference marks each sector), the title low on the
 * page with a "+" marker, then a dashed rule and two lead paragraphs.
 */
export const ServiceHero: React.FC<{
  crumbs: Array<{ label: string; href?: string }>;
  title: React.ReactNode;
  lead: React.ReactNode[];
  Icon: LucideIcon;
  panel?: React.ReactNode;
  seed?: number;
}> = ({ crumbs, title, lead, Icon, panel, seed }) => (
  <section className="s-phero s-svh" aria-labelledby="page-title" data-dark>
    <div className="s-hero-bg" aria-hidden="true">
      <HeroGlow seed={seed} />
    </div>
    <div className="s-phero-inner">
      <div className="s-phero-title">
        {panel}
        <nav aria-label="Breadcrumb" className="s-crumbs">
          {crumbs.map((item, index) => (
            <React.Fragment key={item.label}>
              {index ? <span aria-hidden="true">/</span> : null}
              {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
            </React.Fragment>
          ))}
        </nav>
        <span className="s-plus" aria-hidden="true" />
        <div className="s-mask">
          <h1 id="page-title" className="s-h2" data-m-hero>
            {title}
          </h1>
        </div>
      </div>
      <div className="s-svh-row">
        <span className="s-svh-icon" aria-hidden="true">
          <Icon />
        </span>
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
    </div>
  </section>
);
