import { Dumbbell, Gamepad2, Megaphone, ShieldCheck, ShoppingBag, Users, Wallet, type LucideIcon } from "lucide-react";

export type Sector = { name: string; Icon: LucideIcon; about: string; builds: string[]; evidence: string };

/** Sectors we have shipped in; `evidence` is the case that proves it. */
export const SECTORS: Sector[] = [
  {
    name: "E-commerce & retail",
    Icon: ShoppingBag,
    about: "The storefront and the back office behind it, working as one system.",
    builds: ["Catalogues & variants", "Inventory control", "Admin workflows", "Browser tools for ops"],
    evidence: "jewellery-commerce-os",
  },
  {
    name: "Fitness & wellness",
    Icon: Dumbbell,
    about: "Front-desk software for gyms and studios, from sign-up to renewal.",
    builds: ["Member management", "Renewal follow-ups", "Biometric attendance", "GST billing"],
    evidence: "gymnexora",
  },
  {
    name: "HR & workforce",
    Icon: Users,
    about: "People, attendance and project work in one place instead of five.",
    builds: ["Employee records", "Attendance rules", "Leave & corrections", "Projects & task boards"],
    evidence: "hr-project-workspace",
  },
  {
    name: "Security & access",
    Icon: ShieldCheck,
    about: "Signals and APIs that help teams make safer access decisions.",
    builds: ["Network-risk detection", "Risk classification", "Decision APIs"],
    evidence: "netdrill",
  },
  {
    name: "Fintech & payments",
    Icon: Wallet,
    about: "Developer-facing surfaces that let merchants integrate on their own.",
    builds: ["Integration guides", "API reference", "Searchable docs"],
    evidence: "crypto-gateway-docs",
  },
  {
    name: "Marketing & data",
    Icon: Megaphone,
    about: "Customer data turned into campaigns — and checked before it is used.",
    builds: ["Customer segments", "Lifecycle campaigns", "Data-quality checks"],
    evidence: "retention-panel",
  },
  {
    name: "Gaming platforms",
    Icon: Gamepad2,
    about: "Operator-facing guidance for complex B2B platform tooling.",
    builds: ["Per-product docs", "Back-office guides", "AI-assisted search"],
    evidence: "gaming-operator-guide",
  },
];
