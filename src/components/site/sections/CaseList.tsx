import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProjectCase } from "@/data/projectCases";
import { ProjectIllustration } from "@/components/common/ProjectIllustration";
import { Arrow, Mask } from "../ui";

/** Who the work was for. NDA work never names the client (CLAUDE.md). */
export const builtFor = (project: ProjectCase) => {
  if (project.kind === "product") return "Our own product";
  if (project.confidential) return "Client under NDA";
  return "Client";
};

/** A case's picture: the real screenshot when shareable, never for NDA work. */
export const CaseVisual: React.FC<{ project: ProjectCase; sizes: string; priority?: boolean }> = ({ project, sizes, priority }) =>
  project.image && !project.confidential ? (
    <Image src={project.image} alt={`${project.title} — screenshot`} width={1440} height={900} sizes={sizes} priority={priority} />
  ) : (
    <ProjectIllustration visual={project.visual} title={project.title} />
  );

/** Case-study rows: picture left; title, summary and facts right; round arrow. */
export const CaseList: React.FC<{ projects: ProjectCase[] }> = ({ projects }) => (
  <div className="s-cases">
    {projects.map((project) => (
      <article key={project.slug} className="s-case">
        <Link href={`/projects/${project.slug}`} className="s-case-visual" tabIndex={-1} aria-hidden="true">
          <CaseVisual project={project} sizes="(min-width: 1024px) 30vw, 100vw" />
        </Link>
        <div className="s-case-body">
          <div className="s-case-head">
            <Mask>
              <h3 className="s-h4">
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h3>
            </Mask>
            <Link href={`/projects/${project.slug}`} className="s-round s-round--dark" aria-label={`Open the ${project.title} case`}>
              <Arrow />
            </Link>
          </div>
          <p className="s-case-summary">{project.summary}</p>
          <dl className="s-kv">
            <dt>Type of system:</dt>
            <dd>{project.label}</dd>
            <dt>Scope:</dt>
            <dd>{project.scope.slice(0, 3).join(", ")}</dd>
            <dt>Built for:</dt>
            <dd>{builtFor(project)}</dd>
          </dl>
        </div>
      </article>
    ))}
  </div>
);
