import path from "node:path";
import { config as loadEnv } from "dotenv";

const envPaths = [
  path.resolve(process.cwd(), ".env.local"),
  path.resolve(process.cwd(), ".env"),
  path.resolve(process.cwd(), "../web/.env.local"),
  path.resolve(process.cwd(), "../web/.env"),
];

for (const envPath of envPaths) {
  loadEnv({ path: envPath, override: false, quiet: true });
}

function readEnv(
  names: string[],
  options: {
    fallback?: string;
    required?: boolean;
  } = {},
) {
  for (const name of names) {
    const value = process.env[name];

    if (value) {
      return value;
    }
  }

  if (options.fallback !== undefined) {
    return options.fallback;
  }

  if (options.required) {
    throw new Error(
      `Missing required environment variable. Set one of: ${names.join(", ")}`,
    );
  }

  return undefined;
}

function normalizeUrl(url: string) {
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

export const studioEnv = {
  projectId: readEnv(
    ["SANITY_STUDIO_PROJECT_ID", "NEXT_PUBLIC_SANITY_PROJECT_ID"],
    { required: true },
  ) as string,
  dataset: readEnv(
    ["SANITY_STUDIO_DATASET", "NEXT_PUBLIC_SANITY_DATASET"],
    { required: true },
  ) as string,
  apiVersion: readEnv(
    ["SANITY_STUDIO_API_VERSION", "NEXT_PUBLIC_SANITY_API_VERSION"],
    { fallback: "2025-01-01" },
  ) as string,
  previewOrigin: normalizeUrl(
    readEnv(["SANITY_STUDIO_PREVIEW_ORIGIN", "NEXT_PUBLIC_SITE_URL"], {
      fallback: "http://localhost:3000",
    }) as string,
  ),
  projectTitle: readEnv(["SANITY_STUDIO_PROJECT_TITLE"], {
    fallback: "ContentForge CMS",
  }) as string,
  seedToken: readEnv(["SANITY_STUDIO_SEED_TOKEN", "SANITY_API_TOKEN"]),
} as const;
