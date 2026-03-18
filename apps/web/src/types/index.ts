import type { PortableTextBlock } from "@portabletext/types";

interface BaseItem {
  _key?: string;
}

interface BaseSection {
  _key?: string;
}

export interface SEO {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
}

export interface CTA {
  heading: string;
  subtitle?: string;
  buttonLabel: string;
  buttonUrl: string;
}

export interface HeroSection extends BaseSection {
  _type: "hero";
  heading: string;
  subtitle: string;
  image?: string;
  cta?: CTA;
  secondaryCta?: CTA;
}

export interface FeatureItem extends BaseItem {
  title: string;
  description: string;
  icon?: string;
}

export interface FeaturesSection extends BaseSection {
  _type: "features";
  heading: string;
  subtitle?: string;
  featureList: FeatureItem[];
}

export interface PricingPlan extends BaseItem {
  name: string;
  price: string;
  interval?: string;
  description?: string;
  features?: string[];
  highlighted?: boolean;
  cta?: CTA;
}

export interface PricingSection extends BaseSection {
  _type: "pricing";
  heading: string;
  subtitle?: string;
  plans: PricingPlan[];
}

export interface TestimonialItem extends BaseItem {
  quote: string;
  name: string;
  role?: string;
  company?: string;
  avatar?: string;
}

export interface TestimonialSection extends BaseSection {
  _type: "testimonial";
  heading: string;
  testimonials: TestimonialItem[];
}

export interface CTASection extends BaseSection {
  _type: "cta";
  heading: string;
  subtitle?: string;
  buttonLabel: string;
  buttonUrl: string;
}

export interface LogoItem extends BaseItem {
  name: string;
  image?: string;
  url?: string;
}

export interface LogoCloudSection extends BaseSection {
  _type: "logoCloud";
  heading?: string;
  logos: LogoItem[];
}

export interface FAQItem extends BaseItem {
  question: string;
  answer: string;
}

export interface FAQSection extends BaseSection {
  _type: "faq";
  heading: string;
  subtitle?: string;
  items: FAQItem[];
}

export type Section =
  | HeroSection
  | FeaturesSection
  | PricingSection
  | TestimonialSection
  | CTASection
  | LogoCloudSection
  | FAQSection;

export interface Page {
  title: string;
  slug: string;
  seo?: SEO;
  sections?: Section[];
}

export interface Author {
  name: string;
  slug?: string;
  image?: string;
  bio?: PortableTextBlock[];
}

export interface Category {
  title: string;
  slug: string;
}

export interface Post {
  title: string;
  slug: string;
  excerpt?: string;
  mainImage?: string;
  publishedAt: string;
  author: Author;
  categories?: Category[];
  body?: PortableTextBlock[];
  seo?: SEO;
}
