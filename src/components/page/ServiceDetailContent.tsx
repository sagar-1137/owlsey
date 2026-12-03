import React from "react";
import { Boxes } from "lucide-react";
import { PROJECT_CASES } from "@/data/projectCases";
import { SERVICE_PAGES, type ServicePage } from "@/data/servicePages";
import { SitePage, type PageAccent } from "@/components/site/SitePage";
import { ServiceHero } from "@/components/site/service-detail/ServiceHero";
import { ServiceFit } from "@/components/site/service-detail/ServiceFit";
import { ServiceOffers } from "@/components/site/service-detail/ServiceOffers";
import { ServiceApproach } from "@/components/site/service-detail/ServiceApproach";
import { ServiceStatement } from "@/components/site/service-detail/ServiceStatement";
import { ServiceWork } from "@/components/site/service-detail/ServiceWork";
import { ServiceWords } from "@/components/site/service-detail/ServiceWords";
import { ServiceOthers } from "@/components/site/service-detail/ServiceOthers";
import { SERVICE_ICONS } from "@/components/site/service-detail/icons";
import { HomeFaq } from "@/components/site/home/HomeFaq";
import { HomeTalk } from "@/components/site/home/HomeTalk";
import { HeroPanel } from "@/components/site/HeroPanel";
import { INDUSTRY_PAGES } from "@/data/industryPages";

/**
 * One template for every service page, in the reference's sector-page order:
 * hero → statement → what we build → approach → shipped work → client words
 * → FAQ → other services → let's talk. Content comes from servicePages.ts.
 */
/** Each service page wears one logo colour; the umbrella service stays brand blue. */
const SERVICE_ACCENTS: Record<string, PageAccent> = {
  "web-application-development": "cyan",
  "saas-development": "magenta",
  "internal-tools-development": "green",
  "mobile-app-development": "cyan",
  "integration-automation-services": "green",
  "ai-integration-services": "magenta",
  "ecommerce-fintech-development": "orange",
};

export default function ServiceDetailContent({ page, industry = false }: { page: ServicePage; industry?: boolean }) {
  // FAQ structured data is emitted by the route itself (with the Service schema).
  const projects = page.projects.flatMap((slug) => PROJECT_CASES.filter((project) => project.slug === slug));
  const parent = page.parent ? SERVICE_PAGES.find((item) => item.slug === page.parent) : undefined;
  const others = (industry ? INDUSTRY_PAGES : SERVICE_PAGES).filter((item) => item.slug !== page.slug && !item.parent);
  const title = `${page.heading.before} ${page.heading.accent}${page.heading.after ?? ""}`;

  return (
    <SitePage id="site-service" accent={industry ? "green" : (SERVICE_ACCENTS[page.slug] ?? "blue")}>
      <ServiceHero
        crumbs={[
          industry ? { label: "Industries", href: "/sectors" } : { label: "Services", href: "/services" },
          ...(parent ? [{ label: parent.name, href: `/services/${parent.slug}` }] : []),
          { label: page.name },
        ]}
        title={title}
        Icon={SERVICE_ICONS[page.slug] ?? Boxes}
        seed={industry ? 120 + INDUSTRY_PAGES.indexOf(page) * 23 : 14 + SERVICE_PAGES.indexOf(page) * 17}
        panel={
          <HeroPanel
            label={`${page.name} at a glance`}
            stats={[
              // No count until real case studies exist for this service.
              ...(projects.length ? [{ value: String(projects.length), label: "case studies shipped" }] : [{ value: "28+", label: "projects since 2020" }]),
              { value: String(page.offers.length), label: "kinds of system we build" },
            ]}
            rowsLabel="Shipped work"
            rows={projects.map((project) => ({
              label: project.title,
              value: project.kind === "product" ? "Our product" : project.confidential ? "NDA" : project.label,
              href: `/projects/${project.slug}`,
            }))}
          />
        }
        lead={[page.intro, "Free discovery, then a written scope and a fixed estimate before any build work begins. The code and IP are yours, and we sign an NDA on request."]}
      />
      <ServiceFit fits={page.fits} />
      <ServiceOffers name={page.name} offers={page.offers} industry={industry} />
      <ServiceStatement label={page.statement.label} text={page.statement.text} />
      <ServiceApproach />
      <ServiceWork name={page.name} projects={projects} />
      <ServiceWords />
      <HomeFaq faqs={page.faqs} title={`${page.name}: FAQs`} id="service-faq" schema={false} />
      {industry ? (
        <ServiceOthers others={others} label="Other industries" base="/sectors" all={{ title: "All industries", href: "/sectors" }} />
      ) : (
        <ServiceOthers others={others} />
      )}
      <HomeTalk />
    </SitePage>
  );
}
