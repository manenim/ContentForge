import "server-only";
import { createClient } from "next-sanity";
import type { QueryParams } from "sanity";
import { publicEnv } from "@/lib/env.public";
import { serverEnv } from "@/lib/env.server";

const baseConfig = {
  projectId: publicEnv.sanityProjectId,
  dataset: publicEnv.sanityDataset,
  apiVersion: publicEnv.sanityApiVersion,
};

export const client = createClient({
  ...baseConfig,
  useCdn: true,
  perspective: "published",
});

function createPreviewClient() {
  if (!serverEnv.sanityApiToken) {
    throw new Error(
      "Draft mode requires SANITY_API_TOKEN so the app can fetch draft content.",
    );
  }

  return createClient({
    ...baseConfig,
    useCdn: false,
    perspective: "drafts",
    token: serverEnv.sanityApiToken,
  });
}

export function getClient({ preview = false }: { preview?: boolean } = {}) {
  return preview ? createPreviewClient() : client;
}

interface SanityFetchOptions {
  query: string;
  params?: QueryParams;
  preview?: boolean;
  tags?: string[];
}

export async function sanityFetch<QueryResponse>({
  query,
  params = {},
  preview = false,
  tags = [],
}: SanityFetchOptions): Promise<QueryResponse> {
  return getClient({ preview }).fetch<QueryResponse>(
    query,
    params,
    preview
      ? { cache: "no-store" }
      : {
          next: {
            revalidate: 120,
            tags,
          },
        },
  );
}
