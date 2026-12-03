import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import ContactContent from "@/components/page/ContactContent";

export const metadata: Metadata = pageMeta({
  title: "Start a Custom Software Project | Owlsey",
  description:
    "Tell us what you want to build or fix. Owlsey replies within three business days; discovery is free, and you get a written scope and fixed estimate.",
  path: "/contact",
  keywords: ["hire software developers India", "hire a software development team", "custom software quote", "software development company contact", "app development quote"],
});

export default function ContactPage() {
  return <ContactContent />;
}
