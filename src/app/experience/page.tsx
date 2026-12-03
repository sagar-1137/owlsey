import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import ExperienceContent from "@/components/page/ExperienceContent";

export const metadata: Metadata = pageMeta({
  title: "Our Software Development Process | Owlsey",
  description:
    "How a custom software project runs at Owlsey: free discovery, a written scope with a fixed estimate, weekly demos, launch and support. The code is yours.",
  path: "/experience",
  keywords: ["software development process", "custom software development process", "fixed price software development", "agile software development company"],
});

export default function ExperiencePage() {
  return <ExperienceContent />;
}
