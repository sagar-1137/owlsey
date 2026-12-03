import FaqContent from "@/components/page/FaqContent";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";


export const metadata: Metadata = pageMeta({
  title: "Custom Software FAQ: Cost, Timeline & Ownership | Owlsey",
  description:
    "Straight answers on what custom software costs, how long it takes, who owns the code, NDAs, technologies and support after launch — from Owlsey.",
  path: "/faq",
  keywords: ["custom software development cost", "how long does custom software take", "who owns the code", "software development FAQ"],
});

export default function FaqPage() {
  return <FaqContent />;
}
