import type { Metadata } from "next";
import { publicEnv } from "@/lib/env.public";
import { siteConfig } from "@/lib/site";

export const metadataBase = new URL(publicEnv.siteUrl);

function resolveCanonicalUrl(pathname: string) {
  return new URL(pathname, metadataBase).toString();
}

interface BuildMetadataInput {
  title?: string;
  description?: string;
  image?: string;
  pathname?: string;
  type?: "website" | "article";
  publishedTime?: string;
}

export function buildMetadata({
  title,
  description,
  image,
  pathname = "/",
  type = "website",
  publishedTime,
}: BuildMetadataInput = {}): Metadata {
  const resolvedTitle = title ?? siteConfig.defaultTitle;
  const resolvedDescription = description ?? siteConfig.description;
  const canonicalUrl = resolveCanonicalUrl(pathname);

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      title: resolvedTitle,
      description: resolvedDescription,
      url: canonicalUrl,
      siteName: siteConfig.name,
      images: image ? [{ url: image }] : undefined,
      publishedTime,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: resolvedTitle,
      description: resolvedDescription,
      images: image ? [image] : undefined,
    },
  };
}
