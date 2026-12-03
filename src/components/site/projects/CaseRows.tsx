import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Boxes, FileLock2, Globe } from "lucide-react";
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
export const CaseImage: React.FC<{ project: ProjectCase; sizes: string; priority?: boolean }> = ({ project, sizes, priority }) =>
  project.image && !project.confidential ? (
    <Image src={project.image} alt={`${project.title} — screenshot`} width={1440} height={900} sizes={sizes} priority={priority} />
  ) : (
    <ProjectIllustration visual={project.visual} title={project.title} />
  );

/** Small mark in the row's top-right corner, where the reference shows a client logo. */
export const CaseMark: React.FC<{ project: ProjectCase }> = ({ project }) => {
  if (project.confidential)
    return (
      <span className="p-mark" title="Built under NDA">
        <FileLock2 aria-hidden="true" />
        <span>NDA</span>
      </span>
    );
  if (project.kind === "product")
    return (
      <span className="p-mark">
        <Boxes aria-hidden="true" />
        <span>Own product</span>
      </span>
    );
  if (project.url)
    return (
      <span className="p-mark">
        <Globe aria-hidden="true" />
        <span>Live</span>
      </span>
    );
  return null;
};

/** Case-study rows: picture left; title, summary, facts and a round arrow right. */
export const CaseRows: React.FC<{ projects: ProjectCase[]; headingLevel?: "h2" | "h3" }> = ({ projects, headingLevel = "h2" }) => {
  const H = headingLevel;
  return (
    <div className="p-rows">
      {projects.map((project) => {
        const href = `/projects/${project.slug}`;
        return (
          <article key={project.slug} className="p-row">
            <Link href={href} className="p-row-visual" tabIndex={-1} aria-hidden="true">
              <CaseImage project={project} sizes="(min-width: 1024px) 32vw, 100vw" />
            </Link>
            <div className="p-row-body">
              <div className="p-row-top">
                <Mask>
                  <H className="p-row-title">
                    <Link href={href}>{project.title}</Link>
                  </H>
                </Mask>
                <CaseMark project={project} />
              </div>
              <div className="p-row-lead">
                <Mask kind="text">
                  <p>{project.summary}</p>
                </Mask>
                <Link href={href} className="s-round s-round--dark p-row-go" aria-label={`Open the ${project.title} case`}>
                  <Arrow />
                </Link>
              </div>
              <dl className="p-kv">
                <dt>Type of system:</dt>
                <dd>{project.label}</dd>
                <dt>Scope:</dt>
                <dd>{project.scope.join(", ")}</dd>
                <dt>Built for:</dt>
                <dd>{builtFor(project)}</dd>
              </dl>
            </div>
          </article>
        );
      })}
    </div>
  );
};
