import type { ServicePage } from "@/data/servicePages";

/**
 * Industry landing page (/sectors/gym-fitness-software). Same shape as a
 * service page. Facts come only from the GymNexora and BarrierFlow case data.
 */
export const page: ServicePage = {
  slug: "gym-fitness-software",
  name: "Gyms & fitness",
  metaTitle: "Custom Gym Management Software Development | Owlsey",
  metaDescription:
    "Gym management software by Owlsey: members, renewals, biometric check-ins and GST billing — our own GymNexora, or custom software built around how your gym runs.",
  kicker: "Software for gyms & fitness studios",
  heading: { before: "Gym software that keeps the front desk", accent: "moving" },
  intro:
    "Members, renewals, biometric check-ins and GST billing in one workspace, instead of paper registers, spreadsheets and chat groups. We build and run GymNexora, our own gym management product, and we build custom software for gyms and studios whose process needs something different.",
  statement: {
    label: "Why gyms lose renewals",
    text: "When members, attendance and payments live in a register, a spreadsheet and a WhatsApp group, renewals slip and branch numbers never match. Gym software earns its place by putting all of it in one record: the device logs the check-in, the expiry becomes a follow-up, the invoice is raised once, and the owner sees every branch from the same data the front desk works in.",
  },
  fits: [
    "Members and memberships are tracked in registers and spreadsheets",
    "Renewals slip because expiries live in chat groups or memory",
    "Biometric check-ins have to be copied across by hand",
    "Each branch keeps its own numbers and none of them match",
  ],
  offers: [
    {
      title: "Gym management workspace",
      text: "Member and membership records, renewal follow-ups and an owner dashboard with active members, today's check-ins, collections and upcoming expiries.",
      href: "/projects/gymnexora",
    },
    {
      title: "Biometric attendance",
      text: "eSSL and ZKTeco devices feeding check-ins straight into the member record, using the hardware the gym already has.",
      href: "/services/integration-automation-services",
    },
    {
      title: "Billing & multi-branch reporting",
      text: "GST invoices for cash, UPI and card payments, with every branch in one data set and reported branch by branch.",
      href: "/services/saas-development",
    },
    {
      title: "Custom software for your process",
      text: "When your gym or studio runs differently from a ready-made product, software shaped around your own memberships, rules and workflow.",
      href: "/services/custom-software-development",
    },
  ],
  projects: ["gymnexora"],
  faqs: [
    {
      q: "Can we use GymNexora or do we need custom software?",
      a: "GymNexora (gymnexora.com) is our own gym management product, covering members and renewals, eSSL and ZKTeco fingerprint or QR check-ins, GST billing, WhatsApp reminders, enquiries and multi-branch reporting, with a 7-day free trial. If that matches how your gym runs, it may be enough. Custom software fits when your process differs — your own membership rules, workflows or systems to connect. During the free discovery we will tell you plainly which one suits you.",
    },
    {
      q: "Can it work with the attendance devices we already have?",
      a: "GymNexora works with eSSL and ZKTeco fingerprint devices and QR check-in from the member's phone, so check-ins land in the member record without changing hardware. For other devices, we check during discovery what each one allows and tell you if a connection is not possible.",
    },
    {
      q: "Do you only build gym software for businesses in India?",
      a: "No. Owlsey is based in Surat, Gujarat, India, and takes on projects from anywhere in the world. Discovery, weekly demos and reviews run online.",
    },
    {
      q: "How much does custom gym software cost?",
      a: "It depends on scope, integrations and timeline. We start with a free discovery, then give you a written scope and a fixed estimate before any build work begins — no open-ended billing.",
    },
    {
      q: "Who owns the code if you build it for us?",
      a: "For custom work, you do. The source code, designs and IP are handed over to you, and the repository can live in your own organisation from day one. We sign an NDA whenever you need one.",
    },
  ],
};
