"use client";

import React, { useEffect, useState } from "react";
import { HeroGlow } from "../HeroGlow";
import { Btn } from "../ui";

/** Confirmed facts only (CLAUDE.md → Content honesty). */
const facts = [
  { value: "2020", label: "building software since" },
  { value: "28+", label: "projects delivered" },
  { value: "7–8", label: "core engineers + specialists" },
  { value: "Free", label: "discovery call" },
  { value: "Fixed", label: "written estimate" },
  { value: "Yours", label: "the code and IP" },
  { value: "Weekly", label: "demos while we build" },
];

/** Three tickers of what we build; each steps to its next line every 4s. */
const captions = [
  ["Web applications", "Customer portals", "Business platforms", "Dashboards"],
  ["SaaS products", "Subscriptions & billing", "Mobile products", "Multi-tenancy"],
  ["Internal tools & ERP", "HR & people workflows", "Operations", "Integrations"],
];

const FactRow: React.FC<{ hidden?: boolean }> = ({ hidden }) => (
  <div className="s-facts" aria-hidden={hidden || undefined}>
    {facts.map((fact) => (
      <div key={fact.label} className="s-fact">
        <strong>{fact.value}</strong>
        <span>{fact.label}</span>
      </div>
    ))}
  </div>
);

export const HomeHero: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % captions[0].length), 4000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="s-hero" aria-labelledby="hero-title" data-dark>
      <div className="s-hero-bg" aria-hidden="true">
        <HeroGlow />
      </div>

      <div className="s-hero-inner">
        <div className="s-hero-title">
          <div className="s-mask">
            <h1 id="hero-title" className="s-h1" data-m-hero>
              Custom software development for growing businesses
            </h1>
          </div>
          <span className="s-plus" aria-hidden="true" />
        </div>

        <div className="s-hero-row">
          <div className="s-hero-captions" aria-label="What we build">
            {captions.map((column, i) => (
              <div key={i} className="s-caption">
                <div style={{ transform: `translateY(-${step * 22}px)` }}>
                  {column.map((item, j) => (
                    <p key={item} className="s-p7" aria-hidden={j !== step || undefined}>
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="s-hero-info">
            <div className="s-mask">
              <p data-m-hero>
                When spreadsheets and off-the-shelf tools stop keeping up, we design and build the software your business
                actually runs on — web apps, SaaS platforms, mobile apps and internal tools. 28+ projects since 2020, from our
                studio in Surat, India, for clients wherever they are. Free discovery, a fixed estimate, and the code is yours.
              </p>
            </div>
            <div className="s-hero-btns">
              <Btn href="/contact" tone="blue" arrow={false}>
                Start a project
              </Btn>
              <Btn href="/projects" arrow={false}>
                See our work
              </Btn>
            </div>
          </div>
        </div>
      </div>

      <div className="s-hero-strip">
        <div className="s-marquee" style={{ "--s-marquee-speed": "70s" } as React.CSSProperties}>
          <FactRow />
          <FactRow hidden />
        </div>
      </div>
    </section>
  );
};
