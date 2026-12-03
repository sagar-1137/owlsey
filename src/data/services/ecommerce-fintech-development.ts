import type { ServicePage } from "@/data/servicePages";

export const page: ServicePage = {
  slug: "ecommerce-fintech-development",
  name: "E-commerce & fintech",
  metaTitle: "Ecommerce & Fintech Software Development Company | Owlsey",
  metaDescription:
    "Storefronts, catalogues, inventory, admin back offices and payment flows — ecommerce and fintech software designed, built and supported by Owlsey, worldwide.",
  kicker: "E-commerce & fintech development",
  heading: { before: "Storefront, stock and payments in one", accent: "system" },
  intro:
    "Storefronts, catalogues with variants, inventory and the admin back office behind them, plus the payment flows that tie orders to money. We shape it around how your orders, stock and customers actually move, so the numbers match from checkout to the books.",
  statement: {
    label: "One record of every order",
    text: "When the store, the stock sheet and the payment dashboard each tell a different story, people spend their days reconciling. We connect them into one system, so every order, stock change and payment can be traced back to where it came from.",
  },
  fits: [
    "Your catalogue has variants and stock that keep falling out of sync",
    "Orders, stock and payments are matched by hand at the end of the day",
    "A ready-made store platform cannot handle how you sell or bill",
    "Your payment product needs a portal, admin controls or clear docs for merchants",
  ],
  offers: [
    {
      title: "Storefronts & catalogues",
      text: "Product catalogues with variants, pricing and stock, built as fast web apps your customers can browse and order from.",
      href: "/services/web-application-development",
    },
    {
      title: "Inventory & admin back office",
      text: "Stock, orders, customers and catalogue data managed from one admin panel, with roles so each person sees what they should.",
      href: "/services/custom-software-development",
    },
    {
      title: "Payments & billing",
      text: "Checkout, invoicing and payment-provider integrations with reconciliation, admin controls and audit trails — security designed in from the start.",
      href: "/services/saas-development",
    },
    {
      title: "Merchant portals, docs & retention",
      text: "Developer docs and portals for payment products, store tooling for operators, and campaigns that bring existing customers back.",
    },
  ],
  projects: ["jewellery-commerce-os", "crypto-gateway-docs", "commerce-sidecar", "retention-panel"],
  faqs: [
    {
      q: "Why not use a ready-made store platform?",
      a: "Often you should, and we will tell you when. Custom makes sense when your catalogue, pricing or back office does not fit the platform, or when the store has to work as one system with stock, billing and operations.",
    },
    {
      q: "Which payment methods and gateways can you integrate?",
      a: "We connect the payment provider you choose through its API, and design the flow around how you take money — for example cash, UPI and card with GST invoicing, as in GymNexora, our own SaaS. Discovery confirms the provider and its requirements before any build work begins.",
    },
    {
      q: "How do you handle security for payment software?",
      a: "Security is designed in from the first scope: roles and access control, audit trails for money-related actions, and reconciliation so every payment can be matched to its order. Where we can, we design the flow so card details are handled by the payment provider rather than stored in your own system.",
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
