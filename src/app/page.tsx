import type { Metadata } from "next";
import HomeContent from "@/components/page/HomeContent";

export const metadata: Metadata = {
  title: { absolute: "Custom Software Development Company in India | Owlsey" },
  description:
    "Owlsey builds custom web apps, SaaS platforms, mobile apps and internal tools for growing businesses. Free discovery, a fixed estimate, and code you own.",
  alternates: { canonical: "https://owlsey.com" },
  keywords: [
    "custom software development",
    "custom software development company India",
    "software development company Surat",
    "web application development",
    "mobile app development",
    "full stack development",
    "React Next.js development",
    "Flutter app development",
    "scalable software solutions",
    "internal tools development",
    "SaaS development agency",
    "product engineering",
    "UI UX design",
    "software consulting",
  ],
  openGraph: {
    title: "Custom Software Development Company in India | Owlsey",
    description:
      "Owlsey builds custom web apps, SaaS platforms, mobile apps and internal tools for growing businesses. Free discovery, a fixed estimate, and code you own.",
    url: "https://owlsey.com",
    siteName: "Owlsey",
    images: [
      {
        url: "https://owlsey.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Owlsey — custom software development company in Surat, India",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Software Development Company in India | Owlsey",
    description:
      "Owlsey builds custom web apps, SaaS platforms, mobile apps and internal tools for growing businesses. Free discovery, a fixed estimate, and code you own.",
    images: ["https://owlsey.com/twitter-image"],
  },
};

export default function Home() {
  return <HomeContent />;
}
