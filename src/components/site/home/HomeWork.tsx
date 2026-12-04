"use client";

import React from "react";
import Image from "next/image";
import { PROJECT_CASES } from "@/data/projectCases";
import { ProjectIllustration } from "@/components/common/ProjectIllustration";
import { Arrow, Btn, Mask, Subtitle } from "../ui";
import { useSlider } from "../useSlider";

const projects = PROJECT_CASES.slice(0, 6);

/** Who the work was for. NDA work never names the client (CLAUDE.md). */
const builtFor = (project: (typeof projects)[number]) => {
  if (project.kind === "product") return "Our own product";
  if (project.confidential) return "Client under NDA";
  return "Client";
};

export const HomeWork: React.FC = () => {
  const { index, goTo, next, prev, bind } = useSlider(projects.length);

  return (
    <section id="work" className="s-band s-band--ink s-section" aria-labelledby="work-title" data-m-section data-dark>
      <div className="s-work">
        <div className="s-work-left">
          <Subtitle>Selected work</Subtitle>
          <div className="s-work-copy">
            <Mask>
              <h2 id="work-title" className="s-h4">
                Recent projects
              </h2>
            </Mask>
            <Mask kind="text">
              <p className="s-p6">
                Client systems and products of our own, from first scope to production. Where a client asked for
                confidentiality, we describe the system without naming them.
              </p>
            </Mask>
            <Btn href="/projects">View all projects</Btn>
          </div>
        </div>

        <div className="s-work-right">
          <div className="s-slider" {...bind} aria-roledescription="carousel" aria-live="polite">
            <div className="s-track" style={{ transform: `translateX(calc(-${index} * (100% + 100px)))` }}>
              {projects.map((project, i) => {
                // NDA work shows an illustration, never a screenshot.
                const screenshot = project.confidential ? undefined : project.image;
                return (
                  <article key={project.slug} aria-hidden={i !== index}>
                    <div className="s-work-visual">
                      {screenshot ? (
                        <Image src={screenshot} alt={`${project.title} — screenshot`} width={1440} height={900} sizes="(min-width: 1024px) 44vw, 100vw" draggable={false} />
                      ) : (
                        <ProjectIllustration visual={project.visual} title={project.title} />
                      )}
                    </div>
                    <div className="s-work-head">
                      <h3 className="s-h4">{project.title}</h3>
                      <p>{project.summary}</p>
                    </div>
                    <dl className="s-kv">
                      <dt>Type of system:</dt>
                      <dd>{project.label}</dd>
                      <dt>Scope:</dt>
                      <dd>{project.scope.slice(0, 3).join(", ")}</dd>
                      <dt>Built for:</dt>
                      <dd>{builtFor(project)}</dd>
                    </dl>
                    <div style={{ marginTop: 32 }}>
                      <Btn href={`/projects/${project.slug}`} tone="blue" tabIndex={i === index ? 0 : -1}>
                        Explore case
                      </Btn>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="s-work-nav">
            <p className="s-work-count" aria-live="polite">
              <strong>{String(index + 1).padStart(2, "0")}</strong> / {String(projects.length).padStart(2, "0")}
            </p>
            <div className="s-dots" role="tablist" aria-label="Choose a project">
              {projects.map((p, i) => (
                <button key={p.slug} type="button" role="tab" aria-label={p.title} aria-selected={i === index} aria-current={i === index} onClick={() => goTo(i)} />
              ))}
            </div>
            <div className="s-arrows">
              <button type="button" className="s-round" onClick={prev} aria-label="Previous project">
                <Arrow className="rotate-180" />
              </button>
              <button type="button" className="s-round" onClick={next} aria-label="Next project">
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
