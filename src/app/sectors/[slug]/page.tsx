import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailContent from "@/components/page/ServiceDetailContent";
import { getIndustryPage, INDUSTRY_PAGES } from "@/data/industryPages";
import { pageMeta } from "@/lib/seo";

const SITE_URL = "https://owlsey.com";

type IndustryPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return INDUSTRY_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getIndustryPage(slug);
  if (!page) return { title: { absolute: "Industry not found | Owlsey" } };
  return pageMeta({ title: page.metaTitle, description: page.metaDescription, path: `/sectors/${page.slug}`, imageAlt: page.name });
}

export default async function IndustryPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const page = getIndustryPage(slug);
  if (!page) notFound();

  const url = `${SITE_URL}/sectors/${page.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `Custom software for ${page.name.toLowerCase()}`,
        serviceType: "Custom software development",
        description: page.metaDescription,
        url,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Place", name: "Worldwide" },
        audience: { "@type": "BusinessAudience", name: page.name },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Industries", item: `${SITE_URL}/sectors` },
          { "@type": "ListItem", position: 2, name: page.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ServiceDetailContent page={page} industry />
    </>
  );
}
