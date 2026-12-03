import React from "react";
import Link from "next/link";
import { PROJECT_CASES } from "@/data/projectCases";
import { TESTIMONIALS } from "@/data/testimonials";
import { SitePage } from "@/components/site/SitePage";
import { Arrow, Btn, Mask, Subtitle } from "@/components/site/ui";
import { LightHero } from "@/components/site/sections/PageHero";
import { HomeTalk } from "@/components/site/home/HomeTalk";

const QuoteMark = () => (
  <svg viewBox="0 0 44 40" className="s-quote-mark" fill="currentColor" aria-hidden="true">
    <path d="M0 40V24.6C0 10.9 6 2.7 18 0l2.1 5.4C13.5 7.6 10.1 12 9.6 18.4H18V40H0Zm24.3 0V24.6C24.3 10.9 30.3 2.7 42.3 0L44 5.4c-6.6 2.2-10 6.6-10.5 13H42V40H24.3Z" />
  </svg>
);

/** A quote links to its case only when the case is public (never NDA work). */
const caseFor = (slug?: string) => {
  const project = slug ? PROJECT_CASES.find((item) => item.slug === slug) : undefined;
  return project && !project.confidential ? project : undefined;
};

export default function TestimonialsContent() {
  return (
    <SitePage id="site-testimonials" accent="magenta" header="light">
      <LightHero
        title="Client testimonials: what working with Owlsey is like"
        intro={
          <p>
            Words from the people we build for — in their own words. Where a client works under NDA, we leave
            out anything that could identify the project.
          </p>
        }
      />

      <section className="s-band s-band--paper s-section s-section--tight" aria-label="Client testimonials" data-m-section>
        <hr className="s-rule" />
        <Subtitle right>Client testimonials</Subtitle>
        {TESTIMONIALS.length ? (
          <div className="s-tlist">
            {TESTIMONIALS.map((item) => {
              const project = caseFor(item.project);
              return (
                <figure key={item.role + item.quote.slice(0, 20)} className="s-titem">
                  <div className="s-titem-who">
                    <QuoteMark />
                    <figcaption>
                      {item.name ? <strong>{item.name}</strong> : null}
                      <span>{item.role}</span>
                      {project ? (
                        <Link href={`/projects/${project.slug}`} className="s-textlink">
                          {project.title} case <Arrow />
                        </Link>
                      ) : null}
                    </figcaption>
                  </div>
                  <Mask kind="text">
                    <blockquote>{item.quote}</blockquote>
                  </Mask>
                </figure>
              );
            })}
          </div>
        ) : (
          <p className="s-row-body">Testimonials will appear here as clients share them.</p>
        )}
      </section>

      <section className="s-band s-band--blue s-section" aria-label="See the work" data-m-section data-dark>
        <div className="s-statement-wrap">
          <Mask>
            <p className="s-statement">The work behind these words is on our projects page — client systems and products of our own.</p>
          </Mask>
          <div className="s-statement-actions">
            <Btn href="/projects">See our work</Btn>
          </div>
        </div>
      </section>

      <HomeTalk />
    </SitePage>
  );
}
