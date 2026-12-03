import React from "react";
import { Boxes } from "lucide-react";
import { PROJECT_CASES } from "@/data/projectCases";
import { SERVICE_PAGES, type ServicePage } from "@/data/servicePages";
import { SitePage } from "@/components/site/SitePage";
import { ServiceHero } from "@/components/site/service-detail/ServiceHero";
import { ServiceFit } from "@/components/site/service-detail/ServiceFit";
import { ServiceOffers } from "@/components/site/service-detail/ServiceOffers";
import { ServiceApproach } from "@/components/site/service-detail/ServiceApproach";
import { ServiceWork } from "@/components/site/service-detail/ServiceWork";
import { ServiceWords } from "@/components/site/service-detail/ServiceWords";
import { ServiceOthers } from "@/components/site/service-detail/ServiceOthers";
import { SERVICE_ICONS } from "@/components/site/service-detail/icons";
import { HomeFaq } from "@/components/site/home/HomeFaq";
import { HomeTalk } from "@/components/site/home/HomeTalk";

/**
 * One template for every service page, in the reference's sector-page order:
 * hero → statement → what we build → approach → shipped work → client words
 * → FAQ → other services → let's talk. Content comes from servicePages.ts.
 */
export default function ServiceDetailContent({ page }: { page: ServicePage }) {
  // FAQ structured data is emitted by the route itself (with the Service schema).
  const projects = page.projects.flatMap((slug) => PROJECT_CASES.filter((project) => project.slug === slug));
  const parent = page.parent ? SERVICE_PAGES.find((item) => item.slug === page.parent) : undefined;
  const others = SERVICE_PAGES.filter((item) => item.slug !== page.slug && !item.parent);
  const title = `${page.heading.before} ${page.heading.accent}${page.heading.after ?? ""}`;

  return (
    <SitePage id="site-service">
      <ServiceHero
        crumbs={[
          { label: "Services", href: "/services" },
          ...(parent ? [{ label: parent.name, href: `/services/${parent.slug}` }] : []),
          { label: page.name },
        ]}
        title={title}
        Icon={SERVICE_ICONS[page.slug] ?? Boxes}
        lead={[page.intro, "Free discovery, then a written scope and a fixed estimate before any build work begins. The code and IP are yours, and we sign an NDA on request."]}
      />
      <ServiceFit fits={page.fits} />
      <ServiceOffers name={page.name} offers={page.offers} />
      <ServiceApproach />
      <ServiceWork name={page.name} projects={projects} />
      <ServiceWords />
      <HomeFaq faqs={page.faqs} title={`${page.name}: FAQs`} id="service-faq" schema={false} />
      <ServiceOthers others={others} />
      <HomeTalk />
    </SitePage>
  );
}
