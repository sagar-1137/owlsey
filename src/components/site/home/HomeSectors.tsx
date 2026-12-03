"use client";

import React, { useRef } from "react";
import { PROJECT_CASES } from "@/data/projectCases";
import { Arrow, Btn, Mask } from "../ui";
import { SECTORS } from "@/data/sectors";

/**
 * What we build in each sector, written from the scope of real shipped work.
 * Project names live in "Selected work" only; here each card just points to
 * one case as evidence.
 */


const caseExists = (slug: string) => PROJECT_CASES.some((project) => project.slug === slug);

export const HomeSectors: React.FC = () => {
  const railRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 14 : rail.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({ left: step * direction, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="sectors" className="s-band s-band--ink s-section s-sectors" aria-labelledby="sectors-title" data-m-section data-dark>
      <div className="s-sectors-bg s-sectors-bg--top" data-m-drift="top" aria-hidden="true" />
      <div className="s-sectors-bg s-sectors-bg--bottom" data-m-drift="bottom" aria-hidden="true" />

      <div className="s-sectors-head">
        <div>
          <Mask>
            <h2 id="sectors-title" className="s-h2">
              Industries we build software for
            </h2>
          </Mask>
          <Mask kind="text">
            <p className="s-p6">
              Different rules, the same discipline. If your sector isn&apos;t here, we&apos;d still like to hear about
              it — the way we work doesn&apos;t change.
            </p>
          </Mask>
          <Btn href="/contact">Tell us about yours</Btn>
        </div>
        <div className="s-arrows">
          <button type="button" className="s-round" onClick={() => scroll(-1)} aria-label="Scroll sectors back">
            <Arrow className="rotate-180" />
          </button>
          <button type="button" className="s-round" onClick={() => scroll(1)} aria-label="Scroll sectors forward">
            <Arrow />
          </button>
        </div>
      </div>

      <div ref={railRef} className="s-rail" tabIndex={0} aria-label="Sectors">
        {SECTORS
          .filter((sector) => caseExists(sector.evidence))
          .map(({ name, Icon, about, builds, evidence }) => (
            <article key={name} className="s-sector">
              <div className="s-sector-top">
                <h3 className="s-h4">{name}</h3>
                <Icon aria-hidden="true" />
              </div>
              <p className="s-sector-about">{about}</p>
              <ul className="s-sector-builds">
                {builds.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="s-sector-foot">
                <Btn href={`/projects/${evidence}`} tone="white">
                  See the work
                </Btn>
              </div>
            </article>
          ))}
      </div>
    </section>
  );
};
