import { verticalLandingPages as sharedPages } from "./verticalLandingPages.shared.js";
import { siteConfig } from "@/lib/seo";

export type VerticalLandingKey =
  | "imprese-edili"
  | "infissi"
  | "finestre"
  | "idraulici"
  | "coperture";

export interface VerticalLandingPageData {
  slug: VerticalLandingKey;
  title: string;
  description: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  lead: string;
  proof: string;
  painPoints: string[];
  systemSteps: Array<{ title: string; text: string }>;
  brief: { title: string; intro: string; inputs: string[]; metrics: string[]; example: string };
  faq: Array<{ question: string; answer: string }>;
  related: Array<{ label: string; href: string }>;
}

export const verticalLandingPages = sharedPages as Record<VerticalLandingKey, VerticalLandingPageData>;

export const getVerticalLandingUrl = (slug: VerticalLandingKey) =>
  `${siteConfig.url}/settori/${slug}`;
