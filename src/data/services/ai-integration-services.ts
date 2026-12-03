import type { ServicePage } from "@/data/servicePages";

/**
 * AI & data features. Honesty notes (CLAUDE.md → Content honesty):
 * - The only shipped case whose data mentions AI is the Operator Guide
 *   ("AI-assisted search"). Retention Panel and MailDrill are data work
 *   (segmentation, reports, data-quality checks), not AI — keep them framed so.
 * - No accuracy, cost or time-saved figures; no promises about provider
 *   data handling beyond choosing providers and settings carefully.
 */
export const page: ServicePage = {
  slug: "ai-integration-services",
  name: "AI & data features",
  metaTitle: "AI Integration Services for Business Software | Owlsey",
  metaDescription:
    "Owlsey adds AI and data features to your software — search, summaries, document extraction and reporting with Claude or OpenAI, with a human check built in.",
  kicker: "AI & data features",
  heading: { before: "AI features that earn their", accent: "place" },
  intro:
    "Search, summaries, assistants, document extraction and reporting on your own data — added to the software your team already uses, with Claude or OpenAI where they genuinely save time. We start with one useful feature, keep a person in the loop, and tell you plainly where AI will not help.",
  statement: {
    label: "Useful, not decorative",
    text: "An AI feature is worth building when it removes real work — reading, sorting, searching, re-typing — and a person can still check the result. Where a rule, a report or a better form does the job more reliably, we will suggest that instead.",
  },
  fits: [
    "Your team spends hours reading, sorting or re-typing documents",
    "People cannot find answers buried in guides, tickets or records",
    "The data is there, but nobody can get a clear report from it",
    "You want to try AI on one real task before committing further",
  ],
  offers: [
    {
      title: "Search & assistants",
      text: "Ask-style search and assistants over your own guides, records and help content, pointing back to the source they used.",
    },
    {
      title: "Summaries & document extraction",
      text: "Long documents, emails and forms turned into summaries and structured fields, with a review step before anything is saved.",
      href: "/services/internal-tools-development",
    },
    {
      title: "Reporting on your own data",
      text: "Dashboards, segments and data-quality checks built on the data you already hold, so the numbers can be trusted.",
      href: "/services/web-application-development",
    },
    {
      title: "AI inside your product",
      text: "AI features added to a SaaS product or customer portal, with usage limits, fallbacks and costs planned in from the start.",
      href: "/services/saas-development",
    },
  ],
  projects: ["gaming-operator-guide", "retention-panel", "maildrill"],
  faqs: [
    {
      q: "Which AI models do you use?",
      a: "Mostly Claude or OpenAI, chosen for the task — we don't tie a project to one provider. The feature is built so the model can be changed later without rebuilding the rest of your software.",
    },
    {
      q: "What happens to our data?",
      a: "We choose providers and settings so your data stays yours, send only what a feature needs, and explain in the written scope where data goes and why. If some data should not leave your systems at all, we design around that.",
    },
    {
      q: "Can AI get things wrong?",
      a: "Yes, which is why we keep a human check wherever a mistake would matter — results are shown for review, linked to their source, or limited to suggestions. For work that must be exact every time, ordinary code and rules are often the better choice, and we will say so.",
    },
    {
      q: "Where should we start?",
      a: "With one task that takes your team real time today. A free discovery helps pick it, and the written scope and fixed estimate cover that first feature; more can follow once it has proved useful.",
    },
    {
      q: "Do you only work with businesses in India?",
      a: "No. Owlsey is based in Surat, Gujarat, India, and takes on projects from anywhere in the world. Discovery, weekly demos and reviews all run online.",
    },
  ],
};
