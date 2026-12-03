import SectorsContent from "@/components/page/SectorsContent";
import type { Metadata } from "next";

const TITLE = "Sectors We Build Software For — Owlsey";
const DESCRIPTION = "E-commerce, fitness, HR, security, fintech, marketing and gaming: sectors where Owlsey has shipped custom software.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://owlsey.com/sectors" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://owlsey.com/sectors",
    siteName: "Owlsey",
    images: [{ url: "https://owlsey.com/opengraph-image", width: 1200, height: 630, alt: TITLE }],
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["https://owlsey.com/twitter-image"] },
};

export default function SectorsPage() {
  return <SectorsContent />;
}
