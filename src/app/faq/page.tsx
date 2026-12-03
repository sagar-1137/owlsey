import FaqContent from "@/components/page/FaqContent";
import type { Metadata } from "next";

const TITLE = "FAQ — Working with Owlsey";
const DESCRIPTION = "Answers on cost, process, ownership, NDAs and support when you build custom software with Owlsey.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://owlsey.com/faq" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://owlsey.com/faq",
    siteName: "Owlsey",
    images: [{ url: "https://owlsey.com/opengraph-image", width: 1200, height: 630, alt: TITLE }],
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["https://owlsey.com/twitter-image"] },
};

export default function FaqPage() {
  return <FaqContent />;
}
