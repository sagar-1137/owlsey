import React from "react";
import type { ProjectVisual } from "@/data/projectCases";
import { ProjectIllustration } from "@/components/common/ProjectIllustration";
import { Mask } from "../ui";

/* Illustrations of the kinds of systems we build (the site shows no
   product screenshots): commerce, an operations dashboard, monitoring. */
const SHOTS: Array<{ visual: ProjectVisual; title: string; speed: number }> = [
  { visual: "commerce", title: "Commerce back office", speed: 0.6 },
  { visual: "dashboard", title: "Operations dashboard", speed: -0.4 },
  { visual: "monitor", title: "Monitoring console", speed: 0.9 },
];

export const AboutMission: React.FC = () => (
  <section className="s-band s-band--paper s-section s-mission" aria-label="Our mission" data-m-section>
    <div className="s-mission-text">
      <Mask>
        <p className="s-mission-statement">
          Our mission is to turn difficult requirements into software that fits how a business actually runs — and keeps
          working long after launch.
        </p>
      </Mask>
    </div>
    <div className="s-collage">
      {SHOTS.map((shot, index) => (
        <figure key={shot.visual} className={`s-collage-item s-collage-item--ill s-collage-item--${index + 1}`} data-m-speed={shot.speed}>
          <ProjectIllustration visual={shot.visual} title={shot.title} />
        </figure>
      ))}
    </div>
  </section>
);
