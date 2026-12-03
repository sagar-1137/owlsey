import React from "react";
import { PROJECT_CASES } from "@/data/projectCases";
import { SitePage } from "@/components/site/SitePage";
import { CaseRows } from "@/components/site/projects/CaseRows";
import { ProjectsHero } from "@/components/site/projects/ProjectsHero";
import { ProjectsQuotes } from "@/components/site/projects/ProjectsQuotes";
import { HomeFaq } from "@/components/site/home/HomeFaq";
import { HomeTalk } from "@/components/site/home/HomeTalk";
import { PROJECT_FAQS } from "@/data/faqs";
import { SECTORS } from "@/data/sectors";
import { HeroPanel } from "@/components/site/HeroPanel";

/* Counted from the case data, so the hero never states a number we can't show. */
const total = PROJECT_CASES.length;
const own = PROJECT_CASES.filter((project) => project.kind === "product").length;
const nda = PROJECT_CASES.filter((project) => project.confidential).length;
const named = total - own - nda;

/* Answers use confirmed facts only (CLAUDE.md → Content honesty). */


export default function ProjectsContent() {
  return (
    <SitePage id="site-projects" accent="orange">
      <ProjectsHero
        panel={
          <HeroPanel
            label="On this page"
            stats={[
              { value: String(total), label: "case studies" },
              { value: String(SECTORS.length), label: "sectors" },
              { value: "28+", label: "projects since 2020" },
            ]}
            rowsLabel="Who the work was for"
            rows={[
              { label: "Client work", value: String(named), share: named / total },
              { label: "Client work under NDA", value: String(nda), share: nda / total },
              { label: "Our own products", value: String(own), share: own / total },
            ]}
          />
        }
        title="Custom software projects and case studies"
        lead={[
          "Selected systems shaped around real requirements — client work, and SaaS products we build and run ourselves.",
          "Each one is judged by whether it fits the operation, can be maintained, and keeps improving after launch. Where a client asked for confidentiality, we describe the system without naming them.",
        ]}
      />

      <section className="s-band s-band--paper p-list" aria-label="All projects" data-m-section>
        <CaseRows projects={PROJECT_CASES} />
      </section>

      <ProjectsQuotes />

      <HomeFaq faqs={PROJECT_FAQS} title="Questions about our work" id="projects-faq" />

      <HomeTalk intro="Need something similar? Tell us what you want to build or fix. We reply within three business days — and sign an NDA first if you need one." />
    </SitePage>
  );
}
