import React from "react";
import Image from "next/image";
import { Mask } from "../ui";

/* Real, shareable screens of software we built (no NDA work). They stand where
   the reference shows team photos: the work is what we can honestly show. */
const SHOTS = [
  { src: "/images/projects/lakshita.webp", alt: "Lakshita Jewels — jewellery commerce system built by Owlsey", speed: 0.6 },
  { src: "/images/projects/gympro.webp", alt: "GymPro — gym management SaaS built and run by Owlsey", speed: -0.4 },
  { src: "/images/projects/cms.webp", alt: "Owlsey Console — multi-product sales back office", speed: 0.9 },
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
        <figure key={shot.src} className={`s-collage-item s-collage-item--${index + 1}`} data-m-speed={shot.speed}>
          <Image src={shot.src} alt={shot.alt} width={1440} height={900} sizes="(min-width: 1024px) 40vw, 90vw" />
        </figure>
      ))}
    </div>
  </section>
);
