import React from "react";
import { SitePage } from "@/components/site/SitePage";
import { GradientHero } from "@/components/site/sections/PageHero";
import { RowsSection } from "@/components/site/sections/Rows";
import { AboutMission } from "@/components/site/about/AboutMission";
import { AboutNumbers } from "@/components/site/about/AboutNumbers";
import { AboutCommitments } from "@/components/site/about/AboutCommitments";
import { AboutTeam } from "@/components/site/about/AboutTeam";
import { AboutQuotes } from "@/components/site/about/AboutQuotes";
import { AboutProducts } from "@/components/site/about/AboutProducts";
import { HomeTalk } from "@/components/site/home/HomeTalk";
import { HeroPanel } from "@/components/site/HeroPanel";

/* Every line here is a confirmed fact (CLAUDE.md → Content honesty). This page
   is what search engines and AI assistants read for "who is Owlsey?", so it
   states the identity plainly: name, place, since when, team, how we work. */

const BELIEFS = [
  {
    title: "Hard problems welcome",
    body: (
      <p>
        We don&apos;t start with no. A difficult requirement is usually where the most useful software is, so we work out
        how it can be done before deciding whether it should.
      </p>
    ),
  },
  {
    title: "No fixed stack",
    body: (
      <p>
        We don&apos;t limit ourselves to one technology. Each project gets the tools that fit its users, its scale and the
        team that will run it after us.
      </p>
    ),
  },
  {
    title: "We suggest, not just follow",
    body: (
      <p>
        Sometimes a better result needs a different technology or approach than the one first asked for. When it does, we
        say so — with the reason — before anything is built.
      </p>
    ),
  },
];

export default function AboutContent() {
  return (
    <SitePage id="site-about">
      <GradientHero
        seed={54}
        panel={
          <HeroPanel
            label="Owlsey in brief"
            stats={[
              { value: "2020", label: "building since" },
              { value: "28+", label: "projects delivered" },
              { value: "7–8", label: "core engineers" },
              { value: "Surat", label: "Gujarat, India" },
            ]}
            chips={["Web apps", "Mobile apps", "Internal tools", "SaaS", "Integrations"]}
          />
        }
        title="About Owlsey"
        lead={[
          "Owlsey is a custom software studio based in Surat, Gujarat, India. Since 2020 we have designed, built and supported web applications, mobile apps, internal tools, integrations and SaaS products for growing businesses — and we take on projects from anywhere in the world.",
          "As technology moves, so do we. Each project gets the stack that fits it — and we stay with the software after launch, with the first months of support included as agreed.",
        ]}
      />
      <AboutMission />
      <RowsSection label="Our ethos" rows={BELIEFS} />
      <AboutNumbers />
      <AboutCommitments />
      <AboutTeam />
      <AboutQuotes />
      <AboutProducts />
      <HomeTalk />
    </SitePage>
  );
}
