import React from "react";
import { PROJECT_CASES } from "@/data/projectCases";
import { SECTORS } from "@/data/sectors";
import { SitePage } from "@/components/site/SitePage";
import { LightHero } from "@/components/site/sections/PageHero";
import { CardGrid } from "@/components/site/sections/CardGrid";
import { RowsSection } from "@/components/site/sections/Rows";
import { HomeTalk } from "@/components/site/home/HomeTalk";

/** Only sectors with a real case behind them are listed. */
const shipped = SECTORS.flatMap((sector) => {
  const proof = PROJECT_CASES.find((project) => project.slug === sector.evidence);
  return proof ? [{ ...sector, proof }] : [];
});

export default function SectorsContent() {
  return (
    <SitePage id="site-sectors" header="light">
      <LightHero
        title="Sectors we've shipped in"
        intro={
          <p>
            Every sector here has real work behind it — client systems and products of our own. The requirement decides
            the software, so the same team builds for retail, fitness, HR, security, fintech, marketing and gaming.
          </p>
        }
      >
        <CardGrid
          level={2}
          className="s-cards--three"
          items={shipped.map(({ name, Icon, about, proof }) => ({ title: name, href: `/projects/${proof.slug}`, Icon, note: about }))}
        />
      </LightHero>

      <RowsSection
        label="What we built there"
        heading="Systems, not templates"
        rows={shipped.map(({ name, builds, proof }) => ({
          title: name,
          meta: <span className="s-row-tag">{proof.confidential ? "Client under NDA" : proof.kind === "product" ? "Our own product" : "Client"}</span>,
          body: (
            <>
              <p>{builds.join(" · ")}</p>
              <p className="s-proof">
                <span>See it in:</span>
                <a href={`/projects/${proof.slug}`}>{proof.title}</a>
              </p>
            </>
          ),
        }))}
      />

      <HomeTalk intro="Building for a sector that isn't listed? The requirement matters more than the industry. Tell us what you need — we reply within three business days." />
    </SitePage>
  );
}
