import React from "react";
import { SitePage } from "@/components/site/SitePage";
import { Arrow, Mask } from "@/components/site/ui";
import { HomeFaq } from "@/components/site/home/HomeFaq";
import { ContactForm, CONTACT_EMAIL } from "@/components/site/contact/ContactForm";
import { MAP_LINKS, StudioMap } from "@/components/site/contact/StudioMap";
import { CONTACT_FAQS } from "@/data/faqs";

/* What actually happens after "send", in order. Every promise is a confirmed one. */
const NEXT_STEPS = [
  { title: "Send a brief", when: "Today", body: "A few lines about the goal, the context and any constraints is enough." },
  { title: "Considered reply", when: "Within 3 business days", body: "From the people who would build it, not a sales desk." },
  { title: "Discovery call", when: "Free", body: "We learn how the business runs and what success looks like." },
  { title: "Scope + estimate", when: "Before any build", body: "Written and fixed. NDA first if you need one." },
];

/* The questions people ask right before writing in; the rest live on /faq. */
const BRIEF_FAQS = CONTACT_FAQS.filter(({ q }) =>
  /after I send|put in my brief|discovery call free|price decided|NDA/i.test(q),
);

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
              Start your software project
            </h1>
          </div>
          <div className="s-mask">
            <div data-m-hero>
              <p className="c-hero-intro">
                Need a new system, want to fix or extend an existing one, or just want a second opinion? Send the custom software
                team at Owlsey a short brief — you&apos;ll get a considered reply within three business days.
              </p>
              <ul className="c-hero-links">
                <ContactLink label="Project enquiries" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </ContactLink>
                <ContactLink label="Studio">Surat, Gujarat, India</ContactLink>
                <ContactLink label="NDA">Signed first, on request</ContactLink>
              </ul>
              <div className="c-brief">
                <p className="c-brief-title">A good brief covers</p>
                <ul>
                  <li>What you want to build, fix or replace</li>
                  <li>Who will use it, and how many people</li>
                  <li>Tools or data it has to work with</li>
                  <li>Any date you&apos;re working towards</li>
                </ul>
                <p className="c-brief-note">A few lines is enough — discovery fills in the rest.</p>
              </div>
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
        <div className="c-office-head">
          <Mask>
            <h2 id="studio-title" className="s-h2">
              Our studio in Surat
            </h2>
          </Mask>
          <Mask kind="text">
            <p className="c-office-intro">
              Owlsey&apos;s studio is in Surat, Gujarat, India. The people who read your brief are the engineers who
              would build it — not a sales desk.
            </p>
          </Mask>
        </div>
        <article className="c-office">
          <div className="c-office-visual">
            <StudioMap />
          </div>
          <div className="c-office-info">
            <h3 className="s-h4">Owlsey Studio</h3>
            <dl className="c-office-list">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </dd>
              </div>
              <div>
                <dt>Reply</dt>
                <dd>Within three business days</dd>
              </div>
              <div>
                <dt>Studio</dt>
                <dd>Amroli, Surat, Gujarat 394107, India</dd>
              </div>
              <div>
                <dt>Building since</dt>
                <dd>2020 · 28+ projects delivered</dd>
              </div>
              <div>
                <dt>NDA</dt>
                <dd>Signed first, on request</dd>
              </div>
            </dl>
            <div className="c-office-maps">
              <a href={MAP_LINKS.google} target="_blank" rel="noopener noreferrer">
                Open in Google Maps <Arrow className="-rotate-45" />
              </a>
              <a href={MAP_LINKS.osm} target="_blank" rel="noopener noreferrer">
                Open in OpenStreetMap <Arrow className="-rotate-45" />
              </a>
            </div>
          </div>
        </article>
      </section>

      <section className="s-band s-band--paper c-steps-sec" aria-labelledby="steps-title" data-m-section>
        <div className="c-steps-head">
          <p className="s-label">What happens next</p>
          <h2 id="steps-title" className="s-h3">
            From brief to fixed estimate
          </h2>
        </div>
        <ol className="c-steps">
          {NEXT_STEPS.map((step, index) => (
            <li key={step.title}>
              <span className="c-step-num">{String(index + 1).padStart(2, "0")}</span>
              <p className="c-step-when">{step.when}</p>
              <h3 className="c-step-title">{step.title}</h3>
              <p className="c-step-body">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <HomeFaq
        faqs={BRIEF_FAQS}
        id="contact-faq"
        title="Before you send a brief"
        layout="split"
        more={{ href: "/faq", label: "All questions" }}
      />
    </SitePage>
  );
}
