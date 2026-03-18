import { fallbackHomePage } from "@/lib/fallback-content";
import { sanityFetch } from "@/lib/sanity.client";
import {
  allPagesQuery,
  allPostsQuery,
  allPostSlugsQuery,
  pageBySlugQuery,
  postBySlugQuery,
} from "@/lib/sanity.queries";
import type { Page, Post } from "@/types";

function logSanityError(scope: string, error: unknown) {
  const message = error instanceof Error ? error.message : "Unknown error";
  console.warn(`[sanity:${scope}] ${message}`);
}

export async function getAllPageSlugs() {
  try {
    const slugs = await sanityFetch<string[]>({
      query: allPagesQuery,
      tags: ["pages"],
    });

    return slugs.length > 0 ? slugs : ["home"];
  } catch (error) {
    logSanityError("pages", error);
    return ["home"];
  }
}

export async function getPageBySlug(slug: string, preview = false): Promise<Page | null> {
  try {
    const page = await sanityFetch<Page | null>({
      query: pageBySlugQuery,
      params: { slug },
      preview,
      tags: [`page:${slug}`, "pages"],
    });

    if (page) {
      return page;
    }
  } catch (error) {
    logSanityError(`page:${slug}`, error);
  }

  return slug === "home" ? fallbackHomePage : null;
}

export async function getAllPosts() {
  try {
    return await sanityFetch<Post[]>({
      query: allPostsQuery,
      tags: ["posts"],
    });
  } catch (error) {
    logSanityError("posts", error);
    return [];
  }
}

export async function getAllPostSlugs() {
  try {
    return await sanityFetch<string[]>({
      query: allPostSlugsQuery,
      tags: ["posts"],
    });
  } catch (error) {
    logSanityError("post-slugs", error);
    return [];
  }
}

export async function getPostBySlug(slug: string, preview = false): Promise<Post | null> {
  try {
    return await sanityFetch<Post | null>({
      query: postBySlugQuery,
      params: { slug },
      preview,
      tags: [`post:${slug}`, "posts"],
    });
  } catch (error) {
    logSanityError(`post:${slug}`, error);
    return null;
  }
}
