import TestimonialsContent from "@/components/page/TestimonialsContent";
import type { Metadata } from "next";

const TITLE = "Client Testimonials — Owlsey";
const DESCRIPTION = "What clients say about working with Owlsey, a custom software studio in Surat, India.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://owlsey.com/testimonials" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://owlsey.com/testimonials",
    siteName: "Owlsey",
    images: [{ url: "https://owlsey.com/opengraph-image", width: 1200, height: 630, alt: TITLE }],
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["https://owlsey.com/twitter-image"] },
};

export default function TestimonialsPage() {
  return <TestimonialsContent />;
}
