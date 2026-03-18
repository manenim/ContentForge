import type { Page } from "@/types";

export const fallbackHomePage: Page = {
  title: "ContentForge",
  slug: "home",
  seo: {
    metaTitle: "ContentForge | Content systems built for launch speed",
    metaDescription:
      "A polished Sanity and Next.js starter for teams that need clean preview flows, editorial confidence, and Vercel-ready deployment.",
  },
  sections: [
    {
      _key: "hero-fallback",
      _type: "hero",
      heading: "Ship polished marketing pages without fighting your CMS.",
      subtitle:
        "This fallback homepage keeps the site deployable while you finish wiring the live Sanity dataset. Once content is published, the CMS version takes over automatically.",
      cta: {
        heading: "Explore the journal",
        buttonLabel: "Explore the journal",
        buttonUrl: "/blog",
      },
      secondaryCta: {
        heading: "View pricing",
        buttonLabel: "View pricing",
        buttonUrl: "/#pricing",
      },
    },
    {
      _key: "features-fallback",
      _type: "features",
      heading: "A safer default while content infrastructure is still taking shape",
      subtitle:
        "The app can render a polished landing page even when the dataset is empty or misconfigured, which keeps deployment work moving.",
      featureList: [
        {
          _key: "feature-fallback-1",
          title: "Draft-ready architecture",
          description:
            "Preview mode, metadata, and content fetch boundaries are already in place for when your real content arrives.",
          icon: "Eye",
        },
        {
          _key: "feature-fallback-2",
          title: "Senior-level config boundaries",
          description:
            "Environment values are centralized so secrets and deployment-specific URLs are no longer scattered around the repo.",
          icon: "ShieldCheck",
        },
        {
          _key: "feature-fallback-3",
          title: "Vercel-friendly monorepo setup",
          description:
            "Build scripts, env examples, and workspace config are aligned so the frontend can be deployed cleanly.",
          icon: "Rocket",
        },
      ],
    },
    {
      _key: "pricing-fallback",
      _type: "pricing",
      heading: "Content-managed pricing stays available even before the CMS is live",
      subtitle: "Use these as starter tiers or replace them with your product pricing once the dataset is ready.",
      plans: [
        {
          _key: "plan-fallback-1",
          name: "Starter",
          price: "$29",
          interval: "/mo",
          description: "A clean baseline for a single marketing site and editorial workflow.",
          features: ["Single workspace", "Preview flow", "Core landing pages"],
          cta: {
            heading: "Read more",
            buttonLabel: "Read the blog",
            buttonUrl: "/blog",
          },
        },
        {
          _key: "plan-fallback-2",
          name: "Pro",
          price: "$79",
          interval: "/mo",
          description: "A better fit for teams with multiple stakeholders and faster release cycles.",
          highlighted: true,
          features: ["Multiple contributors", "Draft review loop", "Reusable page sections"],
          cta: {
            heading: "Explore content",
            buttonLabel: "Explore content",
            buttonUrl: "/blog",
          },
        },
      ],
    },
    {
      _key: "testimonial-fallback",
      _type: "testimonial",
      heading: "Designed for teams that still need momentum while the CMS catches up",
      testimonials: [
        {
          _key: "testimonial-fallback-1",
          quote:
            "The codebase feels production-aware now. We can deploy safely first and iterate on content once the dataset is ready.",
          name: "Launch Lead",
          role: "Engineering Manager",
          company: "Internal Platform Team",
        },
        {
          _key: "testimonial-fallback-2",
          quote:
            "This kind of fallback is exactly what keeps rollout work from getting blocked by upstream CMS setup.",
          name: "Content Ops",
          role: "Program Manager",
          company: "Growth Team",
        },
      ],
    },
    {
      _key: "faq-fallback",
      _type: "faq",
      heading: "Frequently asked questions",
      subtitle: "A few practical notes while the live Sanity dataset is being configured.",
      items: [
        {
          _key: "faq-fallback-1",
          question: "Why is the homepage still rendering if Sanity is unavailable?",
          answer:
            "The frontend now includes a fallback landing page so Vercel builds do not fail just because the dataset is empty or temporarily misconfigured.",
        },
        {
          _key: "faq-fallback-2",
          question: "What happens after the real dataset is ready?",
          answer:
            "As soon as the configured Sanity dataset starts returning content, the CMS-driven pages replace this fallback content automatically.",
        },
      ],
    },
    {
      _key: "cta-fallback",
      _type: "cta",
      heading: "Publish real content when you are ready, not before you can deploy.",
      subtitle:
        "You can move forward with Vercel deployment, then finish seeding or reconnecting the Sanity dataset without breaking the site.",
      buttonLabel: "Explore the journal",
      buttonUrl: "/blog",
    },
  ],
};
