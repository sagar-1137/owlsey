import React from "react";
import { BrainCircuit, Compass, ShoppingBag, Smartphone, Workflow } from "lucide-react";
import { SitePage } from "@/components/site/SitePage";
import { LightHero } from "@/components/site/sections/PageHero";
import { CardGrid } from "@/components/site/sections/CardGrid";
import { RowsSection } from "@/components/site/sections/Rows";
import { SERVICE_CARDS } from "@/components/site/home/HomeServices";
import { HomeTalk } from "@/components/site/home/HomeTalk";
import { ServiceRange, type RangeItem } from "@/components/site/services/ServiceRange";

/* Every service card opens its own page; the rows below summarise the
   specialist services and link to their pages too. */

const RANGE: RangeItem[] = [
  {
    id: "mobile-apps",
    href: "/services/mobile-app-development",
    title: "Mobile apps",
    body: "Apps for your customers or your team in the field, built together with the web system and data they depend on — so both stay in step.",
    tag: "Customer apps / Field teams",
    proof: [],
    Icon: Smartphone,
  },
  {
    id: "integrations",
    href: "/services/integration-automation-services",
    title: "Integrations & automation",
    body: "APIs, automations and data flows that make the tools you already use work as one system — without copy-paste between them.",
    tag: "APIs / Data flows / Automation",
    proof: ["flowforge", "telegram-ops", "mailproof"],
    Icon: Workflow,
  },
  {
    id: "ai-data",
    href: "/services/ai-integration-services",
    title: "AI & data features",
    body: "AI-assisted search, data-quality checks and reporting, added where they save real time for the people using the system.",
    tag: "Search / Data quality / Reporting",
    proof: ["gaming-operator-guide", "retention-panel"],
    Icon: BrainCircuit,
  },
  {
    id: "commerce-fintech",
    href: "/services/ecommerce-fintech-development",
    title: "E-commerce & fintech",
    body: "Commerce back offices, store tooling and payment-product portals, shaped around how orders, stock and customers actually move.",
    tag: "Commerce / Payments / Back office",
    proof: ["jewellery-commerce-os", "commerce-sidecar", "crypto-gateway-docs"],
    Icon: ShoppingBag,
  },
  {
    id: "architecture",
    title: "Architecture & support",
    body: "Technical direction, stack selection, releases and support planned around long-term ownership — including the first months after launch, as agreed.",
    tag: "Stack / Releases / Support",
    proof: ["veilguard", "sentinel-monitor"],
    Icon: Compass,
  },
];

const DECISIONS = [
  { title: "Requirement", body: <p>Business fit before technical commitment. Discovery is free.</p> },
  { title: "Recommendation", body: <p>Preferred technology tested against cost, scale and ownership — and a fixed estimate in writing.</p> },
  { title: "Delivery", body: <p>Useful releases shipped in a route that can evolve, with a demo every week.</p> },
];

export default function ServicesContent() {
  return (
    <SitePage id="site-services" header="light">
      <LightHero
        title="Software development services"
        intro={
          <p>
            Custom software, web applications, SaaS platforms, internal tools, mobile apps and integrations — for teams
            that need a system, not another workaround. Every project starts with a free discovery and a written scope
            with a fixed estimate, and the code is yours after launch.
          </p>
        }
      >
        <CardGrid
          level={2}
          className="s-svc-cards"
          items={SERVICE_CARDS.map(({ title, text, href, Icon }) => ({ title, note: text, href, Icon }))}
        />
      </LightHero>

      <ServiceRange label="Also in our range" heading="More of what we build" items={RANGE} />

      <RowsSection tone="ink" label="How we decide" heading="No forced stack. No fixed package." rows={DECISIONS} numbered />

      <HomeTalk intro="Not sure which of these fits? Tell us what you need to build or fix. We reply within three business days — and sign an NDA first if you need one." />
    </SitePage>
  );
}
