import React from "react";
import { HOME_FAQS } from "@/data/faqs";
import { SitePage } from "@/components/site/SitePage";
import { Mask } from "@/components/site/ui";
import { GradientHero } from "@/components/site/sections/PageHero";
import { StatementSection } from "@/components/site/sections/Statement";
import { ProcessBand } from "@/components/site/sections/ProcessBand";
import { CardGrid } from "@/components/site/sections/CardGrid";
import { SERVICE_CARDS } from "@/components/site/home/HomeServices";
import { HomeFaq } from "@/components/site/home/HomeFaq";
import { HomeTalk } from "@/components/site/home/HomeTalk";
import { HeroPanel } from "@/components/site/HeroPanel";
import { PROCESS_STEPS } from "@/components/site/sections/ProcessBand";
import { ExpStages, type Stage } from "@/components/site/experience/ExpStages";
import { ExpVoices } from "@/components/site/experience/ExpVoices";
import { ExpApproach } from "@/components/site/experience/ExpApproach";
import { ExpOwnership } from "@/components/site/experience/ExpOwnership";
import { ExpPrinciples } from "@/components/site/experience/ExpPrinciples";
import { ExpCases } from "@/components/site/experience/ExpCases";

/* "How we work" — laid out like the reference's client-services page. Every
   promise here is a confirmed fact (CLAUDE.md → Content honesty): free
   discovery, written scope + fixed estimate, weekly demos, first months of
   support per agreement, code & IP to the client, NDA on request, replies
   within three business days. */
const STAGES: Stage[] = [
  {
    title: "Free discovery",
    paras: [
      "We start by learning how your business runs, who will use the software and what success looks like. Discovery is free, and there is no obligation to go further.",
      "If you need an NDA, we sign it first — before you share any details about the product or your business.",
    ],
    cta: { href: "/contact", label: "Book a discovery call" },
  },
  {
    title: "Written scope & fixed estimate",
    paras: [
      "Discovery ends in a written scope: what will be built, in what order, and when. With it comes a fixed estimate, so the cost is agreed before any build work begins — no open-ended billing.",
      "If a different technology or approach would serve you better than the one first asked for, this is where we say so, with the reason.",
    ],
  },
  {
    title: "Design & build",
    paras: [
      "A small, senior team designs and builds in steps. Each project gets the stack that fits its users, its scale and the team that will run it — we don't force one technology.",
      "When a project needs a specialist, they join from our network under the same scope.",
    ],
  },
  {
    title: "Weekly demos",
    paras: [
      "Every week you see working software, not a status report. Each finished part is tested and handed to you for review as it is built, so changes surface early.",
      "Bigger changes come with a walkthrough and documentation.",
    ],
  },
  {
    title: "Launch & support",
    paras: [
      "After launch we stay on for monitoring, fixes, updates and new features. The first months of support are included at no cost, as set in your agreement.",
      "Or we hand everything over to your team with documentation. Your choice.",
    ],
    cta: { href: "/projects", label: "See shipped work" },
  },
];

export default function ExperienceContent() {
  return (
    <SitePage id="site-experience" accent="cyan">
      <GradientHero
        seed={77}
        panel={
          <HeroPanel
            label="How a project runs"
            steps={PROCESS_STEPS.map((step) => step.title)}
            chips={["Code & IP yours", "NDA on request", "Reply in 3 business days"]}
          />
        }
        title="Our software development process"
        lead={[
          "Every engagement follows the same route: a free discovery, a written scope with a fixed estimate, a build you see every week, and support after launch.",
          "You talk to the engineers who build your software from the first call to handover — and the code, designs and IP are yours at the end.",
        ]}
      />

      <StatementSection>
        You know what you get, when, and for how much — before any build work starts.
      </StatementSection>

      <ExpStages label="The engagement" stages={STAGES} />

      <ExpVoices />

      <ExpApproach />

      <ProcessBand />

      <StatementSection>
        Technology changes from project to project. What stays the same is the requirement at the centre of every
        decision — and the people you talk to are the people who build.
      </StatementSection>

      <ExpOwnership />

      <ExpPrinciples />

      <ExpCases />

      <section className="s-band s-band--paper s-section x-services" aria-labelledby="x-services-title" data-m-section>
        <div className="x-services-head">
          <p className="s-label x-services-label">Our services</p>
          <Mask>
            <h2 id="x-services-title" className="s-h2">
              What we build with this process
            </h2>
          </Mask>
        </div>
        <CardGrid items={SERVICE_CARDS.map(({ title, href, Icon }) => ({ title, href, Icon }))} />
      </section>

      <HomeFaq faqs={HOME_FAQS} title="Questions about working with us" id="experience-faq" schema={false} />

      <HomeTalk />
    </SitePage>
  );
}
