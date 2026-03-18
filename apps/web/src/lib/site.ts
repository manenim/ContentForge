import { publicEnv } from "@/lib/env.public";

export const siteConfig = {
  name: "ContentForge",
  shortName: "ContentForge",
  description:
    "A polished Sanity and Next.js marketing stack for teams that want fast previews, clean publishing workflows, and predictable Vercel deployments.",
  defaultTitle: "ContentForge | Content systems built for launch speed",
  nav: [
    { label: "Home", href: "/" },
    { label: "Features", href: "/#features" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Blog", href: "/blog" },
  ],
  footerGroups: [
    {
      title: "Explore",
      links: [
        { label: "Home", href: "/" },
        { label: "Features", href: "/#features" },
        { label: "Pricing", href: "/#pricing" },
        { label: "Blog", href: "/blog" },
      ],
    },
    {
      title: "Platform",
      links: [
        { label: "Draft Preview", href: "/#faq" },
        { label: "Vercel Deploy", href: "/#pricing" },
        { label: "Content Studio", href: publicEnv.sanityStudioUrl ?? "/blog" },
      ],
    },
  ],
  heroHighlights: [
    "Draft mode wired end to end",
    "Typed content queries and metadata",
    "Monorepo setup tuned for Vercel",
  ],
  heroMetrics: [
    { label: "Preview mode", value: "Ready" },
    { label: "Publishing stack", value: "Sanity" },
    { label: "Frontend runtime", value: "Next.js" },
  ],
  studioUrl: publicEnv.sanityStudioUrl,
} as const;
