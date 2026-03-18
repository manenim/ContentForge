import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { publicEnv } from "@/lib/env.public";

const builder = imageUrlBuilder({
  projectId: publicEnv.sanityProjectId,
  dataset: publicEnv.sanityDataset,
});

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
