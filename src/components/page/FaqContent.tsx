import React from "react";
import { CONTACT_FAQS, HOME_FAQS, PROJECT_FAQS } from "@/data/faqs";
import { SitePage } from "@/components/site/SitePage";
import { Btn } from "@/components/site/ui";
import { LightHero } from "@/components/site/sections/PageHero";
import { HomeFaq } from "@/components/site/home/HomeFaq";
import { HomeTalk } from "@/components/site/home/HomeTalk";

/* One page with every question we answer elsewhere, grouped, without repeats. */
const seen = new Set<string>();
const topic = (q: string) => (/owns the code/i.test(q) ? "code" : /nda/i.test(q) ? "nda" : q);
const unique = (list: Array<{ q: string; a: string }>) =>
  list.filter(({ q }) => {
    const key = topic(q);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

const GROUPS = [
  { id: "faq-start", title: "Getting started", faqs: unique(CONTACT_FAQS) },
  { id: "faq-build", title: "Cost, progress & ownership", faqs: unique(HOME_FAQS) },
  { id: "faq-work", title: "Our work", faqs: unique(PROJECT_FAQS) },
].filter((group) => group.faqs.length);

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GROUPS.flatMap((group) => group.faqs).map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function FaqContent() {
  return (
    <SitePage id="site-faq" header="light">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LightHero
        title="Custom software development FAQ"
        intro={
          <>
            <p>
              Straight answers on what custom software costs, how long it takes, who owns the code, and what happens after
              launch. If your question isn&apos;t here, ask us — we reply within three business days.
            </p>
            <div className="s-statement-actions">
              {GROUPS.map((group) => (
                <Btn key={group.id} href={`#${group.id}`} tone="black">
                  {group.title}
                </Btn>
              ))}
            </div>
          </>
        }
      />
      {GROUPS.map((group) => (
        <HomeFaq key={group.id} id={group.id} title={group.title} faqs={group.faqs} schema={false} />
      ))}
      <HomeTalk intro="Didn't find your answer? Ask us directly — we reply within three business days, and sign an NDA first if you need one." />
    </SitePage>
  );
}
