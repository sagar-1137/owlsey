import TestimonialsContent from "@/components/page/TestimonialsContent";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";


export const metadata: Metadata = pageMeta({
  title: "Client Testimonials & Reviews | Owlsey",
  description:
    "What clients say about working with Owlsey, a custom software development studio in Surat, India — in their own words.",
  path: "/testimonials",
  keywords: ["Owlsey reviews", "software development company reviews", "client testimonials"],
});

export default function TestimonialsPage() {
  return <TestimonialsContent />;
}
