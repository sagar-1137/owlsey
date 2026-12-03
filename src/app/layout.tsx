import type { Metadata, Viewport } from "next";
import { Geist, Host_Grotesk } from "next/font/google";
import "./globals.css";
// Loaded after the legacy base stylesheet because this file intentionally
// contains the final shared rail/node overrides for every structural grid.
// The new site design (home first; other pages move over one by one).
import "../styles/site.css";
import "../styles/pages/services.css";
import "../styles/pages/service-detail.css";
import "../styles/pages/projects.css";
import "../styles/pages/experience.css";
import "../styles/pages/contact.css";
import "../styles/pages/blog.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { SmoothScroll } from "@/components/common/SmoothScroll";
import { CookieConsent } from "@/components/common/CookieConsent";
import { AgentationDevTools } from "@/components/common/AgentationDevTools";
import { PageTransition } from "@/components/common/PageTransition";
import { Analytics } from "@/components/common/Analytics";

// Body / UI sans. Headings (EB Garamond), labels (Geist Mono) and the brand
// display (Bebas Neue) are self-hosted via @font-face in globals.css.
const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

// Sans for the new site design: one neutral grotesk for headings and body.
const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-host",
});

const SITE_URL = "https://owlsey.com";
const SITE_NAME = "Owlsey";
const TITLE = "Owlsey | Custom Software Development Company in India";
const DESCRIPTION =
  "Owlsey builds custom web apps, mobile apps and internal tools for growing businesses. Free discovery, a fixed estimate, and code you own.";

/* ── Structured data (JSON-LD) ─────────────────────────────
   Organization + WebSite entities surface Owlsey as a knowledge
   graph entity and strengthen AI/LLM citation. */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: "Owlsey Software",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}/icons/icon-512.png`,
        contentUrl: `${SITE_URL}/icons/icon-512.png`,
        width: 512,
        height: 512,
        caption: SITE_NAME,
      },
      image: { "@id": `${SITE_URL}/#logo` },
      description: DESCRIPTION,
      slogan: "Software that fits.",
      foundingDate: "2020",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Surat",
        addressRegion: "Gujarat",
        postalCode: "394107",
        addressCountry: "IN",
      },
      hasMap: "https://maps.app.goo.gl/XAz3TWfjWeo8sXBB6",
      geo: { "@type": "GeoCoordinates", latitude: 21.2509983, longitude: 72.8567593 },
      numberOfEmployees: { "@type": "QuantitativeValue", minValue: 7, maxValue: 8 },
      email: "hello@owlsey.com",
      areaServed: { "@type": "Place", name: "Worldwide" },
      knowsAbout: [
        "Custom software development",
        "Web application development",
        "Mobile app development",
        "Internal tools development",
        "Software integrations",
        "Product engineering",
        "React",
        "Next.js",
        "Flutter",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "hello@owlsey.com",
        availableLanguage: ["English"],
        areaServed: "Worldwide",
      },
      // sameAs: add real profile URLs (LinkedIn, GitHub, X) once confirmed —
      // pointing it at an account that isn't Owlsey's misleads search engines.
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      // Spellings people type, so "owlsey" alone resolves to this site.
      alternateName: ["Owlsey Software", "owlsey.com", "Owlsey Surat"],
      description: DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  /* ── Core ─────────────────────────────────────────────── */
  title: {
    default: TITLE,
    template: "%s | Owlsey",
  },
  description: DESCRIPTION,
  keywords: [
    "custom software development",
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
    "owlsey",
  ],
  authors: [{ name: "Owlsey", url: SITE_URL }],
  creator: "Owlsey",
  publisher: "Owlsey",
  category: "Technology",

  /* ── Canonical & Robots ────────────────────────────────── */
  alternates: {
    canonical: "/",
  },
  // Search-engine ownership checks (Google is verified at the DNS level).
  verification: {
    other: { "msvalidate.01": "329794E06364FECC426E0C32C4352A7F" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  /* ── Icons ─────────────────────────────────────────────── */
  icons: {
    icon: [
      { url: "/icons/favicon.svg", type: "image/svg+xml" },
      { url: "/icons/favicon.png", type: "image/png", sizes: "32x32" },
    ],
    // iOS ignores SVG touch icons; it needs a full-bleed 180px PNG.
    apple: [
      { url: "/icons/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
    shortcut: "/icons/favicon.svg",
  },

  /* ── Open Graph ────────────────────────────────────────── */
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Owlsey — custom software development company in Surat, India",
        type: "image/png",
      },
    ],
  },

  /* ── Twitter / X Card ──────────────────────────────────── */
  twitter: {
    card: "summary_large_image",
    site: "@owlsey",
    creator: "@owlsey",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/twitter-image",
        alt: "Owlsey — custom software development company in Surat, India",
      },
    ],
  },

  /* ── App / Browser Theming ─────────────────────────────── */
  applicationName: SITE_NAME,
  referrer: "origin-when-cross-origin",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
    { media: "(prefers-color-scheme: light)", color: "#050505" },
  ],
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`js ${geist.variable} ${hostGrotesk.variable} bg-background scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("owlsey:intro-seen")&&!location.search.includes("intro=1"))document.documentElement.classList.add("owlsey-intro-seen")}catch(e){}`,
          }}
        />
        {/* JS-disabled fallback: strip the `js` class so GSAP intro hides
            never lock the content out. */}
        <noscript>
          <style>{`html.js [data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body
        suppressHydrationWarning
        className="bg-background text-foreground min-h-screen relative font-sans antialiased"
      >
        <ThemeProvider>
          <SmoothScroll />
          {children}
          <PageTransition />
          <CookieConsent />
          <Analytics />
          <AgentationDevTools />
        </ThemeProvider>
      </body>
    </html>
  );
}
