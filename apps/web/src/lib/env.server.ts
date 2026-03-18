import "server-only";

function readServerEnv(name: string) {
  return process.env[name];
}

export const serverEnv = Object.freeze({
  sanityApiToken: readServerEnv("SANITY_API_TOKEN"),
  sanityPreviewSecret: readServerEnv("SANITY_PREVIEW_SECRET"),
});
