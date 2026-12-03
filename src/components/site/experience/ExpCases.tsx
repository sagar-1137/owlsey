"use client";

import React from "react";
import { PROJECT_CASES } from "@/data/projectCases";
import { builtFor } from "../sections/CaseList";
import { Arrow, Btn, Mask } from "../ui";
import { useSlider } from "../useSlider";

/* Different cases from the ones the home page slider shows first. */
const cases = PROJECT_CASES.slice(6, 12);

/** Dark slider: intro left, one case's key facts right (as reference "Success stories"). */
export const ExpCases: React.FC = () => {
  const { index, goTo, next, prev, bind } = useSlider(cases.length);
  if (!cases.length) return null;

  return (
    <section className="s-band s-band--ink s-section x-cases s-glow-tl" aria-labelledby="x-cases-title" data-m-section data-dark>
      <div className="x-cases-grid">
        <div className="x-cases-left">
          <Mask>
            <h2 id="x-cases-title" className="s-h4">
              Shipped work
            </h2>
          </Mask>
          <Mask kind="text">
            <p>
              Every project here ran the same route — free discovery, a written scope, weekly demos and support after
              launch. Where a client asked for confidentiality, we describe the system without naming them.
            </p>
          </Mask>
          <Btn href="/projects">View all projects</Btn>
        </div>
        <div className="x-cases-right">
          <div className="s-slider" {...bind} aria-roledescription="carousel" aria-live="polite">
            <div className="s-track" style={{ transform: `translateX(calc(-${index} * (100% + 100px)))` }}>
              {cases.map((project, i) => (
                <article key={project.slug} className="x-case" aria-hidden={i !== index}>
                  <h3 className="s-h4">{project.title}</h3>
                  <dl className="s-kv x-case-kv">
                    <dt>Type of system:</dt>
                    <dd>{project.label}</dd>
                    <dt>Scope:</dt>
                    <dd>{project.scope.join(", ")}</dd>
                    <dt>Built for:</dt>
                    <dd>{builtFor(project)}</dd>
                  </dl>
                  <Btn href={`/projects/${project.slug}`} tone="blue" tabIndex={i === index ? 0 : -1}>
                    Explore case
                  </Btn>
                </article>
              ))}
            </div>
          </div>
          <div className="x-cases-nav">
            <div className="s-dots" role="tablist" aria-label="Choose a case">
              {cases.map((project, i) => (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-label={`${project.title} (${i + 1} of ${cases.length})`}
                  aria-selected={i === index}
                  aria-current={i === index}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <div className="s-arrows">
              <button type="button" className="s-round x-round-light" onClick={prev} aria-label="Previous case">
                <Arrow className="rotate-180" />
              </button>
              <button type="button" className="s-round x-round-light" onClick={next} aria-label="Next case">
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
