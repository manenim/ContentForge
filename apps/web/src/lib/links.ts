import { publicEnv } from "@/lib/env.public";

const studioDestination = publicEnv.sanityStudioUrl ?? "/blog";

const legacyLinkMap = new Map<string, string>([
  ["/signup", studioDestination],
  ["/login", studioDestination],
  ["/docs", "/blog"],
  ["#", publicEnv.sanityStudioUrl ?? "/#pricing"],
]);

export function resolveHref(href?: string | null) {
  if (!href) {
    return "/";
  }

  const trimmedHref = href.trim();

  if (!trimmedHref) {
    return "/";
  }

  return legacyLinkMap.get(trimmedHref) ?? trimmedHref;
}

export function isExternalHref(href: string) {
  return (
    /^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(href) ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  );
}
