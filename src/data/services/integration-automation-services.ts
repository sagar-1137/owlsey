import type { ServicePage } from "@/data/servicePages";

export const page: ServicePage = {
  slug: "integration-automation-services",
  name: "Integrations & automation",
  metaTitle: "Software Integration & API Automation Services | Owlsey",
  metaDescription:
    "API integrations and business process automation by Owlsey: we connect your CRM, ERP, payments, accounting and devices so data moves without copy-paste.",
  kicker: "Software integrations & automation",
  heading: { before: "Your tools, working as one", accent: "system" },
  intro:
    "APIs, webhooks and sync jobs that connect the CRM, ERP, payments, accounting, devices and messaging you already use, so data moves on its own instead of being re-typed. We build the connections, handle what happens when a step fails, and keep them working.",
  statement: {
    label: "No more copy-paste",
    text: "Every time someone copies an order, a payment or an attendance record from one screen into another, the business pays twice: once in hours, once in mistakes. A good integration moves that data once, the same way every time, and tells you when something did not go through.",
  },
  fits: [
    "Someone re-types the same data between two or more tools every day",
    "Your tools each work on their own, but nothing connects them",
    "Devices, payments or messages need to reach your own system",
    "Scripts or manual steps break quietly and nobody notices",
  ],
  offers: [
    {
      title: "API integrations",
      text: "Your CRM, ERP, payment, accounting and other systems connected through their APIs, with clear rules for which side owns which data.",
      href: "/services/custom-software-development",
    },
    {
      title: "Webhooks & sync jobs",
      text: "Events and scheduled syncs that move records between systems, with retries and failure routes so nothing is lost silently.",
    },
    {
      title: "Workflow automation",
      text: "Repeated multi-tool tasks turned into visible workflows — follow-ups, alerts and messages on WhatsApp, email or chat — instead of manual handoffs.",
      href: "/services/internal-tools-development",
    },
    {
      title: "Devices & product integrations",
      text: "Attendance devices, billing and other services built into your product, as in our own SaaS with eSSL and ZKTeco biometric check-ins.",
      href: "/services/saas-development",
    },
  ],
  projects: ["flowforge", "gymnexora", "barrierflow", "telegram-ops"],
  faqs: [
    {
      q: "Can you connect the tools we already use?",
      a: "Usually, yes. If a system offers an API, webhooks or a data export, we can connect it. During the free discovery we check what each tool allows and tell you plainly if a connection is not possible or not worth building.",
    },
    {
      q: "Should we replace our tools or connect them?",
      a: "Often connecting is enough. If the tools work for your team and only the handoffs between them hurt, an integration costs less and ships sooner than a new system. We will tell you which one fits during discovery.",
    },
    {
      q: "What happens when the other system changes or goes down?",
      a: "We build failure routes from the start: retries, logs and alerts, so a failed step is visible instead of silently lost. After launch we keep the connections working on a monthly support plan — the first months are included at no cost, as set in your agreement.",
    },
    {
      q: "How much does it cost?",
      a: "It depends on how many systems are involved, what each one allows and how much data has to move. We start with a free discovery, then give you a written scope and a fixed estimate before any build work begins — no open-ended billing.",
    },
    {
      q: "Who owns the code?",
      a: "You do. The source code, workflows and IP are handed over to you, and the repository can live in your own organisation from day one. We sign an NDA whenever you need one.",
    },
  ],
};
