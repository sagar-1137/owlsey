import type { ServicePage } from "./servicePages";
import { page as fitness } from "./industries/gym-fitness-software";
import { page as hr } from "./industries/hr-attendance-software";
import { page as retail } from "./industries/retail-jewellery-software";

/**
 * Industry landing pages (/sectors/[slug]): the service template, framed for
 * one industry. Only industries with substantial real work get a page; the
 * rest stay as rows on /sectors.
 */
export const INDUSTRY_PAGES: ServicePage[] = [fitness, hr, retail];

/** Sector name on /sectors → its industry page. */
export const INDUSTRY_FOR_SECTOR: Record<string, string> = {
  "Fitness & wellness": fitness.slug,
  "HR & workforce": hr.slug,
  "E-commerce & retail": retail.slug,
};

export const getIndustryPage = (slug: string) => INDUSTRY_PAGES.find((page) => page.slug === slug);
