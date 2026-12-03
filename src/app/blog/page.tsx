import type { Metadata } from "next";
import BlogContent from "@/components/page/BlogContent";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Custom Software Blog: Cost, Planning & SaaS | Owlsey",
  description:
    "Practical articles from Owlsey on custom software cost, build vs buy, SaaS after launch, replacing spreadsheets and writing a software brief.",
  path: "/blog",
  keywords: ["custom software blog", "software development articles", "custom software cost", "SaaS development guide"],
});

export default function BlogPage() {
  return <BlogContent />;
}
