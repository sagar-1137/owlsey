"use client";

import React from "react";
import type { ProjectCase } from "@/data/projectCases";
import { Arrow, Btn, Mask } from "../ui";
import { useSlider } from "../useSlider";
import { CaseVisual, builtFor } from "../sections/CaseList";

/**
 * Dark slider of the shipped projects behind this service: intro left; the
 * case right (visual, title, summary, facts, "Explore case"); dots + arrows.
 * NDA work shows an illustration and no client name (CaseVisual / builtFor).
 */
export const ServiceWork: React.FC<{ name: string; projects: ProjectCase[] }> = ({ name, projects }) => {
  const count = projects.length;
  const { index, goTo, next, prev, bind } = useSlider(Math.max(count, 1));
  if (!count) return null;

  return (
    <section className="s-band s-band--ink s-section s-svwork" aria-labelledby="svwork-title" data-m-section data-dark>
      <div className="s-svwork-glow" aria-hidden="true" />
      <div className="s-svwork-grid">
        <div className="s-svwork-intro">
          <Mask>
            <h2 id="svwork-title" className="s-h4 s-svwork-title">
              {name}: shipped work
            </h2>
          </Mask>
          <Mask kind="text">
            <p>
              Real systems behind this service — client work and products of our own. Where a client asked for
              confidentiality, we describe the system without naming them.
            </p>
          </Mask>
        </div>

        <div className="s-svwork-right">
          <div className="s-slider" {...bind} aria-roledescription="carousel" aria-live="polite">
            <div className="s-track" style={{ transform: `translateX(calc(-${index} * (100% + 100px)))` }}>
              {projects.map((project, i) => (
                <article key={project.slug} className="s-svwork-case" aria-hidden={i !== index}>
                  <div className="s-svwork-visual">
                    <CaseVisual project={project} sizes="(min-width: 1024px) 45vw, 100vw" />
                  </div>
                  <div className="s-svwork-head">
                    <h3 className="s-svwork-name">{project.title}</h3>
                    <p>{project.body}</p>
                  </div>
                  <dl className="s-kv s-svwork-kv">
                    <dt>Type of system:</dt>
                    <dd>{project.label}</dd>
                    <dt>Scope:</dt>
                    <dd>{project.scope.slice(0, 3).join(", ")}</dd>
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
          {count > 1 ? (
            <div className="s-svwork-nav">
              <div className="s-dots" role="tablist" aria-label="Choose a project">
                {projects.map((project, i) => (
                  <button
                    key={project.slug}
                    type="button"
                    role="tab"
                    aria-label={`${project.title} (${i + 1} of ${count})`}
                    aria-selected={i === index}
                    aria-current={i === index}
                    onClick={() => goTo(i)}
                  />
                ))}
              </div>
              <div className="s-arrows">
                <button type="button" className="s-round s-svwork-round" onClick={prev} aria-label="Previous project">
                  <Arrow className="rotate-180" />
                </button>
                <button type="button" className="s-round s-svwork-round" onClick={next} aria-label="Next project">
                  <Arrow />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};
