import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import ServicesContent from "@/components/page/ServicesContent";

export const metadata: Metadata = pageMeta({
  title: "Software Development Services: Web, SaaS & Mobile | Owlsey",
  description:
    "Custom software, web applications, SaaS platforms, mobile apps, internal tools and integrations — scoped in writing with a fixed estimate before we build.",
  path: "/services",
  keywords: ["software development services", "custom software development services", "web application development", "SaaS development", "mobile app development", "internal tools development", "software integrations"],
});

const SERVICE_OFFERINGS = [
  {
    name: "Custom software development",
    description:
      "Bespoke platforms and systems engineered around your requirement, not a reused template.",
  },
  {
    name: "Web application development",
    description:
      "Production-grade web applications built with React and Next.js, engineered for scale and reliability.",
  },
  {
    name: "Mobile app development",
    description:
      "Native-feeling iOS and Android apps delivered with Flutter from a single codebase.",
  },
  {
    name: "SaaS product development",
    description:
      "Subscription products with accounts, roles, billing and multi-tenancy — built by a team that runs its own SaaS.",
  },
  {
    name: "Internal tools development",
    description:
      "Operations software, admin systems, and workflow automation that replace scattered manual work.",
  },
  {
    name: "Software integrations & automation",
    description:
      "APIs and automations that connect the tools a business already runs on and remove manual steps.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://owlsey.com/services#service",
      name: "Owlsey — Custom Software Engineering",
      url: "https://owlsey.com/services",
      description:
        "Custom software development studio in Surat, India: web applications, SaaS platforms, mobile apps, internal tools and integrations, scoped in writing with a fixed estimate.",
      provider: { "@id": "https://owlsey.com/#organization" },
      areaServed: { "@type": "Place", name: "Worldwide" },
      serviceType: SERVICE_OFFERINGS.map((s) => s.name),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Software engineering services",
        itemListElement: SERVICE_OFFERINGS.map((offering) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: offering.name,
            description: offering.description,
            provider: { "@id": "https://owlsey.com/#organization" },
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://owlsey.com/services#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://owlsey.com" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://owlsey.com/services",
        },
      ],
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <ServicesContent />
    </>
  );
}
