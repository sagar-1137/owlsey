import React from "react";
import { PROJECT_CASES } from "@/data/projectCases";
import { SECTORS } from "@/data/sectors";
import { SitePage } from "@/components/site/SitePage";
import { LightHero } from "@/components/site/sections/PageHero";
import { CardGrid } from "@/components/site/sections/CardGrid";
import { RowsSection } from "@/components/site/sections/Rows";
import { HomeTalk } from "@/components/site/home/HomeTalk";
import { INDUSTRY_FOR_SECTOR } from "@/data/industryPages";

/** Only sectors with a real case behind them are listed. */
const shipped = SECTORS.flatMap((sector) => {
  const proof = PROJECT_CASES.find((project) => project.slug === sector.evidence);
  return proof ? [{ ...sector, proof }] : [];
});

export default function SectorsContent() {
  return (
    <SitePage id="site-sectors" accent="green" header="light">
      <LightHero
        title="Industries we build software for"
        intro={
          <p>
            Every industry here has real work behind it — client systems and products of our own. The requirement
            decides the software, so the same team builds for e-commerce, fitness, HR, security, fintech, marketing and
            gaming.
          </p>
        }
      >
        <CardGrid
          level={2}
          className="s-cards--three"
          items={shipped.map(({ name, Icon, about, proof }) => ({ title: name, href: INDUSTRY_FOR_SECTOR[name] ? `/sectors/${INDUSTRY_FOR_SECTOR[name]}` : `/projects/${proof.slug}`, Icon, note: about }))}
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
              {INDUSTRY_FOR_SECTOR[name] ? (
                <p>
                  <a className="s-textlink" href={`/sectors/${INDUSTRY_FOR_SECTOR[name]}`}>
                    Software for {name.toLowerCase()}
                  </a>
                </p>
              ) : null}
            </>
          ),
        }))}
      />

      <HomeTalk intro="Building for a sector that isn't listed? The requirement matters more than the industry. Tell us what you need — we reply within three business days." />
    </SitePage>
  );
}
