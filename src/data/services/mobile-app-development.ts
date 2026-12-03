import type { ServicePage } from "@/data/servicePages";

/**
 * /services/mobile-app-development. No case study in projectCases.ts is a
 * mobile app yet, so `projects` stays empty (the page then hides "shipped
 * work") and the copy makes no claim about shipped store apps. Add real
 * mobile cases here once they exist.
 */
export const page: ServicePage = {
  slug: "mobile-app-development",
  name: "Mobile app development",
  metaTitle: "Mobile App Development Company in India | Owlsey",
  metaDescription:
    "iOS and Android apps for your customers or your team in the field, built with Flutter alongside the web system they rely on. Free discovery, fixed estimate.",
  kicker: "Mobile app development · iOS & Android",
  heading: { before: "Mobile apps that stay in", accent: "step" },
  intro:
    "Apps for your customers or your team in the field, built for iOS and Android together with the web system and data they depend on. Designed, built and supported by Owlsey from Surat, for clients wherever they are.",
  statement: {
    label: "One system, not two",
    text: "A mobile app is only as good as the system behind it. We build the app, the API and the admin side as one piece of work, so what someone changes on a phone shows up on the web straight away — and the two never drift apart.",
  },
  fits: [
    "Customers need to order, book or track something from their phone",
    "Your team works on the move and reports back by call or chat",
    "You already have a web system and need an app on top of it",
    "An existing app is unreliable, out of date or hard to change",
  ],
  offers: [
    {
      title: "Customer apps",
      text: "Accounts, orders, bookings and notifications for iOS and Android, from one Flutter codebase.",
    },
    {
      title: "Field & team apps",
      text: "Simple apps for staff away from a desk — check-ins, tasks, updates and photos sent straight to the office system.",
      href: "/services/internal-tools-development",
    },
    {
      title: "The web system behind it",
      text: "The API, admin panel and data the app depends on, built in the same project so both stay in step.",
      href: "/services/web-application-development",
    },
    {
      title: "Taking over an existing app",
      text: "We review the code and architecture, keep what works, and stabilise, extend or rebuild in stages.",
    },
  ],
  projects: [],
  faqs: [
    {
      q: "Do I need a native app, or will a web app do?",
      a: "Often a web app is enough — it works on phones, tablets and desktops without an app store. An installable app makes sense when people use it every day, need notifications, work offline or use the camera and other device features. We will tell you which fits during discovery.",
    },
    {
      q: "Which technology do you build mobile apps with?",
      a: "Mostly Flutter, which gives one codebase for iOS and Android, with Node.js or NestJS for the API and PostgreSQL for data. We choose per project, and explain the choice in the written scope.",
    },
    {
      q: "Can you build the app and the web system together?",
      a: "Yes, and we usually recommend it. The app, the API and the admin side are planned in one scope and shown in the same weekly demos, so they are built to work together from the start.",
    },
    {
      q: "How much does it cost?",
      a: "It depends on scope, integrations and timeline. We start with a free discovery, then give you a written scope and a fixed estimate before any build work begins — no open-ended billing.",
    },
    {
      q: "Who owns the code?",
      a: "You do. The source code, designs and IP are handed over to you, and the repository can live in your own organisation from day one. We sign an NDA whenever you need one.",
    },
  ],
};
