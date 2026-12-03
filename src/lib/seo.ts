import type { Metadata } from "next";

const SITE = "https://owlsey.com";

/**
 * One source for a page's search and share text, so the <title>, meta
 * description, Open Graph and Twitter cards never drift apart. Keep titles
 * ≤ 60 characters and descriptions ~140–160, written from confirmed facts.
 */
export const pageMeta = ({
  title,
  description,
  path,
  keywords,
  imageAlt,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  imageAlt?: string;
}): Metadata => {
  const url = path === "/" ? SITE : `${SITE}${path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    keywords,
    openGraph: {
      title,
      description,
      url,
      siteName: "Owlsey",
      images: [{ url: `${SITE}/opengraph-image`, width: 1200, height: 630, alt: imageAlt ?? title }],
      locale: "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE}/twitter-image`] },
  };
};
