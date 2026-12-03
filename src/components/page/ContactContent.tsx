import React from "react";
import { SitePage } from "@/components/site/SitePage";
import { Arrow, Mask } from "@/components/site/ui";
import { RowsSection } from "@/components/site/sections/Rows";
import { HomeFaq } from "@/components/site/home/HomeFaq";
import { ContactForm, CONTACT_EMAIL } from "@/components/site/contact/ContactForm";
import { StudioMap } from "@/components/site/contact/StudioMap";
import { CONTACT_FAQS } from "@/data/faqs";

/* What actually happens after "send", in order. Every promise is a confirmed one. */
const NEXT_STEPS = [
  { title: "Send a brief", body: <p>Today — a few lines about the goal, the context and any constraints is enough.</p> },
  { title: "Considered reply", body: <p>Within three business days, from the people who would build it.</p> },
  { title: "Discovery call", body: <p>Free. We learn how the business runs and what success looks like.</p> },
  { title: "Scope + estimate", body: <p>Written and fixed, before any build work begins. NDA first if you need one.</p> },
];

/* Contact-specific questions; answers use confirmed facts only. */


const ContactLink: React.FC<{ label: string; children: React.ReactNode; href?: string }> = ({ label, children, href }) => (
  <li>
    <span className="c-hero-key">{label}:</span>
    {href ? (
      <a href={href}>
        {children} <Arrow className="-rotate-45" />
      </a>
    ) : (
      <span>{children}</span>
    )}
  </li>
);

export default function ContactContent() {
  return (
    <SitePage id="site-contact" header="light">
      <section className="c-hero" aria-labelledby="page-title">
        <div className="c-hero-glow" aria-hidden="true" />
        <div className="c-hero-left">
          <span className="s-plus c-hero-plus" aria-hidden="true" />
          <div className="s-mask">
            <h1 id="page-title" className="c-hero-title" data-m-hero>
              Contact us
            </h1>
          </div>
          <div className="s-mask">
            <div data-m-hero>
              <p className="c-hero-intro">
                Whether you need a new system, want to fix or extend an existing one, or just want a second opinion, send us a
                short brief and you&apos;ll get a considered reply within three business days.
              </p>
              <ul className="c-hero-links">
                <ContactLink label="Project enquiries" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </ContactLink>
                <ContactLink label="Studio">Surat, Gujarat, India</ContactLink>
                <ContactLink label="NDA">Signed first, on request</ContactLink>
              </ul>
            </div>
          </div>
        </div>
        <div className="c-hero-form">
          <div className="s-mask">
            <div data-m-hero>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="s-band s-band--paper s-section c-offices" aria-labelledby="studio-title" data-m-section>
        <Mask>
          <h2 id="studio-title" className="s-h2">
            Our studio
          </h2>
        </Mask>
        <article className="c-office">
          <div className="c-office-visual">
            <StudioMap />
          </div>
          <Mask className="c-office-name">
            <h3 className="s-h4">Owlsey Studio — Surat</h3>
          </Mask>
          <div className="c-office-reach">
            <Mask kind="text">
              <p>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            </Mask>
            <Mask kind="text">
              <p>Replies within three business days</p>
            </Mask>
          </div>
          <div className="c-office-address">
            <Mask kind="text">
              <p>
                Surat, Gujarat
                <br />
                India
              </p>
            </Mask>
            <Mask kind="text">
              <p>Building custom software since 2020</p>
            </Mask>
          </div>
        </article>
      </section>

      <RowsSection label="What happens next" heading="From brief to fixed estimate" rows={NEXT_STEPS} numbered />

      <HomeFaq faqs={CONTACT_FAQS} id="contact-faq" />
    </SitePage>
  );
}
