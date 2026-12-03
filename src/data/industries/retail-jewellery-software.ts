import type { ServicePage } from "@/data/servicePages";

/**
 * Industry landing page (/sectors/retail-jewellery-software). About the
 * retail and jewellery business itself; the build work (storefronts,
 * payments) lives on /services/ecommerce-fintech-development, linked here.
 * Proof: jewellery-commerce-os, commerce-sidecar, retention-panel.
 */
export const page: ServicePage = {
  slug: "retail-jewellery-software",
  name: "Retail & jewellery",
  metaTitle: "Jewellery & Retail Management Software | Owlsey",
  metaDescription:
    "Custom software for jewellery and retail businesses: catalogues with many variants, stock kept accurate, back-office work in one panel and customers who return.",
  kicker: "Software for retail & jewellery",
  heading: { before: "Every piece, every variant, in one", accent: "place" },
  intro:
    "Jewellery and retail businesses carry many products in many variants, and the work behind them — stock, catalogue updates, daily admin, bringing customers back — tends to spread across spreadsheets and separate tools. We build software shaped around how your business actually runs, with the catalogue, the stock and the back office working from the same record.",
  statement: {
    label: "The record behind every product",
    text: "When the catalogue says one thing and the stock sheet says another, someone spends the day checking. We model each product and variant once, keep its stock alongside it, and run the admin work from one panel — so what customers see follows what the business actually holds.",
  },
  fits: [
    "Your products come in many variants and the catalogue struggles to show them properly",
    "Stock is tracked in a different place from the catalogue, and the two drift apart",
    "Daily admin — product updates, stock changes, routine checks — is spread across several tools",
    "Customers buy once, and every one of them gets the same message afterwards",
  ],
  offers: [
    {
      title: "Catalogue & variants",
      text: "Each piece and its variants set up once in an admin console, with its own stock information, so the catalogue starts from the record your team manages.",
      href: "/projects/jewellery-commerce-os",
    },
    {
      title: "Back office & admin panels",
      text: "Catalogue and operational tasks run through one purpose-built admin panel, with stock kept next to the product data instead of in a separate sheet.",
      href: "/services/web-application-development",
    },
    {
      title: "Tools for store operators",
      text: "Browser tools that sit beside the store or marketplace page your team already has open, capturing details and running common actions without tab switching.",
      href: "/services/integration-automation-services",
    },
    {
      title: "Storefront & keeping customers",
      text: "The customer-facing store, and campaigns that group customers by what they buy so loyal, new and slipping customers each get the right message.",
      href: "/services/ecommerce-fintech-development",
    },
  ],
  projects: ["jewellery-commerce-os", "commerce-sidecar", "retention-panel"],
  faqs: [
    {
      q: "Have you built software for a jewellery business before?",
      a: "Yes. Our jewellery commerce system (built under NDA) connects a jewellery catalogue, variant and inventory data, and a purpose-built admin panel into one system, so the storefront and the back office work from the same product record.",
    },
    {
      q: "Can it handle how our business prices and tracks pieces?",
      a: "That is what discovery is for. We ask how you price, how you identify and track each piece, which tools you already use and what has to connect to them, then write it into the scope before any build work begins.",
    },
    {
      q: "How much does it cost?",
      a: "It depends on scope, integrations and timeline. We start with a free discovery, then give you a written scope and a fixed estimate before any build work begins — no open-ended billing.",
    },
    {
      q: "Do you only work with retailers in Surat or India?",
      a: "No. Owlsey is based in Surat, Gujarat, India, and takes on projects from anywhere in the world. Discovery, weekly demos and reviews run online, so you do not need to be in the same city or country.",
    },
    {
      q: "Who owns the code?",
      a: "You do. The source code, designs and IP are handed over to you, and the repository can live in your own organisation from day one. We sign an NDA whenever you need one.",
    },
  ],
};
