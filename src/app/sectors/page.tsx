import SectorsContent from "@/components/page/SectorsContent";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";


export const metadata: Metadata = pageMeta({
  title: "Industries We Build Software For | Owlsey",
  description:
    "Custom software for e-commerce, fitness, HR, security, fintech, marketing and gaming — every industry here has real Owlsey work behind it.",
  path: "/sectors",
  keywords: ["industry software development", "e-commerce software development", "HR software development", "fintech software development", "gym management software"],
});

export default function SectorsPage() {
  return <SectorsContent />;
}
