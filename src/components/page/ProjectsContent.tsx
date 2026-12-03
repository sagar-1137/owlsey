import React from "react";
import { PROJECT_CASES } from "@/data/projectCases";
import { SitePage } from "@/components/site/SitePage";
import { CaseRows } from "@/components/site/projects/CaseRows";
import { ProjectsHero } from "@/components/site/projects/ProjectsHero";
import { ProjectsQuotes } from "@/components/site/projects/ProjectsQuotes";
import { HomeFaq } from "@/components/site/home/HomeFaq";
import { HomeTalk } from "@/components/site/home/HomeTalk";
import { PROJECT_FAQS } from "@/data/faqs";

/* Answers use confirmed facts only (CLAUDE.md → Content honesty). */


export default function ProjectsContent() {
  return (
    <SitePage id="site-projects">
      <ProjectsHero
        title="Projects and case studies"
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
