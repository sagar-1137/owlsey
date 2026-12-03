/**
 * Questions buyers ask before they write in. Every answer uses confirmed
 * facts only (see CLAUDE.md → Content honesty).
 */
export const HOME_FAQS: Array<{ q: string; a: string }> = [
  {
    q: "How much does a custom software project cost?",
    a: "It depends on scope, integrations, and timeline. We start with a free discovery, then give you a written scope and a fixed estimate before any build work begins — no open-ended billing.",
  },
  {
    q: "How will we see progress?",
    a: "A demo every week — sometimes sooner. Each finished part is tested and handed to you for review as it is built, so changes surface early, and bigger changes come with a walkthrough and documentation. The full timeline is agreed in the written scope.",
  },
  {
    q: "Who owns the code and the product?",
    a: "You do. The source code, designs, and accounts are handed over to you, and the repository can live in your own organisation from day one.",
  },
  {
    q: "Will you sign an NDA?",
    a: "Yes. We sign an NDA whenever you need one, before you share any details about the product or your business.",
  },
  {
    q: "Can you take over or fix an existing product?",
    a: "Yes. We begin with a code and architecture review, tell you plainly what is worth keeping, and then stabilise, extend, or rebuild in stages — without stopping the business.",
  },
  {
    q: "What happens after launch?",
    a: "We stay on for monitoring, fixes, updates, and new features on a monthly support plan — the first months after launch are included at no cost, as set in your agreement. Or we hand everything over to your team with documentation. Your choice.",
  },
];

/** Questions people ask before writing in (Contact page). */
export const CONTACT_FAQS: Array<{ q: string; a: string }> = [
  {
    q: "What happens after I send a brief?",
    a: "You get a considered reply within three business days, from the people who would build it. If it looks like a fit, the next step is a free discovery call.",
  },
  {
    q: "Do I need a full specification first?",
    a: "No. A few lines about the goal, the context and any constraints is enough to start. Discovery is where we work out the detail together.",
  },
  {
    q: "Is the discovery call free?",
    a: "Yes. Discovery is free, and it comes before any commitment from you.",
  },
  {
    q: "How is the price decided?",
    a: "After discovery we write the scope down and give you a fixed estimate — what you get, when, and for how much — before any build work begins.",
  },
  {
    q: "Will you sign an NDA before we talk details?",
    a: "Yes. We sign an NDA on request, before you share anything sensitive.",
  },
  {
    q: "Who owns the code?",
    a: "You do. The code, designs and IP belong to you.",
  },
  {
    q: "Where is Owlsey based?",
    a: "Our studio is in Surat, Gujarat, India, and our clients are businesses in India.",
  },
];

/** Questions about the work we show (Projects page). */
export const PROJECT_FAQS: Array<{ q: string; a: string }> = [
  {
    q: "What kind of projects have you delivered?",
    a: "Since 2020 we have delivered 28+ projects — web applications, internal tools, integrations, mobile apps and SaaS products. This page shows a selection of them.",
  },
  {
    q: "Why are some client names not shown?",
    a: "Where a client asked for confidentiality we sign an NDA, and we describe the system without naming the client or showing its screens. The visuals on those cases are illustrations.",
  },
  {
    q: "Do you build products of your own?",
    a: "Yes. Alongside client work we build and run SaaS products of our own, so we know what it takes to keep software working after launch.",
  },
  {
    q: "Who owns the code on client projects?",
    a: "The client does. Code, designs and IP belong to you, and an NDA is signed on request.",
  },
  {
    q: "Can you build something similar for us?",
    a: "Start with a free discovery call. You then get a written scope and a fixed estimate before any build work begins, and a demo every week while we build.",
  },
];
