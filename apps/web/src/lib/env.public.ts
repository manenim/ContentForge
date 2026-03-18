const DEFAULT_SANITY_API_VERSION = "2025-01-01";

function readPublicEnv(name: string, fallback?: string) {
  const value = process.env[name] ?? fallback;

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function normalizeUrl(url: string) {
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

export const publicEnv = Object.freeze({
  siteUrl: normalizeUrl(readPublicEnv("NEXT_PUBLIC_SITE_URL")),
  sanityProjectId: readPublicEnv("NEXT_PUBLIC_SANITY_PROJECT_ID"),
  sanityDataset: readPublicEnv("NEXT_PUBLIC_SANITY_DATASET"),
  sanityApiVersion: readPublicEnv(
    "NEXT_PUBLIC_SANITY_API_VERSION",
    DEFAULT_SANITY_API_VERSION,
  ),
  sanityStudioUrl: process.env.NEXT_PUBLIC_SANITY_STUDIO_URL
    ? normalizeUrl(process.env.NEXT_PUBLIC_SANITY_STUDIO_URL)
    : undefined,
});
