import React from "react";
import Link from "next/link";
import { PROJECT_CASES, type ProjectCase } from "@/data/projectCases";
import { TESTIMONIALS } from "@/data/testimonials";
import { SitePage } from "@/components/site/SitePage";
import { Arrow, Btn, Mask, Subtitle } from "@/components/site/ui";
import { CaseImage, CaseMark, CaseRows, builtFor } from "@/components/site/projects/CaseRows";
import { HomeTalk } from "@/components/site/home/HomeTalk";
import { getCaseDetail } from "@/data/case-details";
import { SERVICE_PAGES } from "@/data/servicePages";
import { BLOG_POSTS } from "@/data/blogPosts";

/**
 * One case-study template every project fits, laid out like the reference
 * story page. NDA work (`confidential`) never shows the client's name, screens
 * or live URL (CLAUDE.md).
 */
export default function ProjectDetailContent({ project }: { project: ProjectCase }) {
  const index = PROJECT_CASES.findIndex((item) => item.slug === project.slug);
  const next = PROJECT_CASES[(index + 1) % PROJECT_CASES.length];
  const liveUrl = project.confidential ? undefined : project.url;
  // A quote shows here only when the data ties it to this case — never for NDA work.
  const quote = project.confidential ? undefined : TESTIMONIALS.find((item) => item.project === project.slug);

  const detail = getCaseDetail(project.slug);
  // Links back to the services and articles that cite this case, so every
  // case study sits inside the site's topic clusters (and vice versa).
  const services = SERVICE_PAGES.filter((page) => page.projects.includes(project.slug));
  const reading = BLOG_POSTS.filter((post) => post.projects.includes(project.slug));

  const facts: Array<{ label: string; value: React.ReactNode }> = [
    { label: "Type of system", value: project.label },
    { label: "Focus", value: project.eyebrow },
    { label: "Built for", value: builtFor(project) },
    { label: "Scope", value: project.scope.join(", ") },
    { label: "Stack", value: project.stack.join(", ") },
    ...project.proof.map((item) => ({ label: item.label, value: item.value })),
    ...(liveUrl
      ? [
          {
            label: "Live product",
            value: (
              <a href={liveUrl} target="_blank" rel="noopener" className="p-link">
                {liveUrl.replace(/^https?:\/\//, "")}
              </a>
            ),
          },
        ]
      : []),
  ];

  return (
    <SitePage id="site-case" accent="orange" header="light">
      <section className="p-dhero" aria-labelledby="page-title">
        <div className="s-lhero-glow" aria-hidden="true" />
        <div className="p-dhero-head">
          <nav aria-label="Breadcrumb" className="s-crumbs">
            <Link href="/projects">Projects</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{project.label}</span>
          </nav>
          <span className="s-plus" aria-hidden="true" />
          <div className="s-mask">
            <h1 id="page-title" className="s-h2" data-m-hero>
              {project.title}
            </h1>
          </div>
          <div className="s-mask">
            <p className="p-dhero-summary" data-m-hero>
              {project.summary}
            </p>
          </div>
          <div className="p-dhero-mark">
            <CaseMark project={project} />
          </div>
        </div>

        <figure className="p-dhero-visual">
          <CaseImage project={project} sizes="(min-width: 1024px) 75vw, 100vw" priority />
          {project.metric ? (
            <figcaption className="p-metric">
              <strong>{project.metric.value}</strong>
              <span>{project.metric.label}</span>
            </figcaption>
          ) : null}
        </figure>
        {project.confidential ? (
          <p className="p-nda-note">Built under NDA — the client&apos;s name and screens are withheld; the visual is illustrative.</p>
        ) : null}

        <dl className="p-facts">
          {facts.map((fact) => (
            <React.Fragment key={fact.label}>
              <dt>{fact.label}:</dt>
              <dd>{fact.value}</dd>
            </React.Fragment>
          ))}
        </dl>
      </section>

      <section className="s-band s-band--blue s-section p-story" aria-labelledby="case-story" data-m-section data-dark>
        <hr className="s-rule" />
        <Subtitle>{project.result}</Subtitle>
        <Mask>
          <h2 id="case-story" className="s-statement p-story-statement">
            {project.body}
          </h2>
        </Mask>
        <div className="p-story-cols">
          {[
            { title: "The challenge", text: project.challenge },
            { title: "What we built", text: project.system },
            { title: "The outcome", text: project.outcome },
          ].map((beat) => (
            <div key={beat.title} className="p-story-col">
              <Mask kind="text">
                <h3>{beat.title}</h3>
              </Mask>
              <Mask kind="text">
                <p>{beat.text}</p>
              </Mask>
            </div>
          ))}
        </div>
      </section>

      {detail ? (
        <section className="s-band s-band--paper p-how" aria-labelledby="case-how" data-m-section>
          <div className="p-how-head">
            <p className="p-how-label">How it works</p>
            <h2 id="case-how" className="s-h3">
              Inside {project.title}
            </h2>
          </div>
          <ol className="p-how-steps">
            {detail.approach.map((step, index) => (
              <li key={step.title}>
                <span className="p-how-num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="p-how-decisions">
            <h2 className="p-how-label">Choices that mattered</h2>
            <ul>
              {detail.decisions.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {services.length || reading.length ? (
        <section className="s-band s-band--paper p-related" aria-labelledby="case-related">
          <h2 id="case-related" className="sr-only">
            Related services and articles
          </h2>
          {services.length ? (
            <div>
              <p className="p-how-label">Services behind this work</p>
              <ul>
                {services.map((page) => (
                  <li key={page.slug}>
                    <Link href={`/services/${page.slug}`}>
                      {page.name} <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {reading.length ? (
            <div>
              <p className="p-how-label">Related reading</p>
              <ul>
                {reading.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`}>
                      {post.title} <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}

      <section className="s-band s-band--paper s-section p-cta" aria-label="Start a similar project" data-m-section>
        <div className="p-cta-inner">
          <span className="s-plus" data-m-plus aria-hidden="true" />
          <Mask>
            <p className="s-statement p-cta-text">
              Need a system like this for your business? Tell us what it should do — we reply within three business days,
              and the discovery call is free.
            </p>
          </Mask>
          <div className="p-cta-actions">
            <Btn href="/contact" tone="blue">
              Start a project
            </Btn>
            {liveUrl ? (
              <Btn href={liveUrl} tone="black" external>
                Visit live product
              </Btn>
            ) : null}
          </div>
        </div>
      </section>

      {quote ? (
        <section className="s-band s-band--paper s-section p-testi" aria-labelledby="case-quote" data-m-section>
          <hr className="s-rule" />
          <Subtitle right>Client testimonial</Subtitle>
          <div className="p-testi-grid">
            <Mask>
              <h2 id="case-quote" className="s-h2">
                In the client&apos;s words
              </h2>
            </Mask>
            <figure className="p-testi-quote">
              <Mask kind="text">
                <blockquote>&ldquo;{quote.quote}&rdquo;</blockquote>
              </Mask>
              <figcaption>
                {quote.name ? <strong>{quote.name}</strong> : null}
                <span>{quote.role}</span>
              </figcaption>
            </figure>
          </div>
        </section>
      ) : null}

      <section className="s-band s-band--paper s-section p-next" aria-label="Next case" data-m-section>
        <hr className="s-rule" />
        <Subtitle right>Next case</Subtitle>
        <CaseRows projects={[next]} />
        <div className="p-next-all">
          <Btn href="/projects" tone="black">
            All projects
          </Btn>
        </div>
      </section>

      <HomeTalk intro="Need something similar? Tell us what you want to build or fix. We reply within three business days — and sign an NDA first if you need one." />
    </SitePage>
  );
}
