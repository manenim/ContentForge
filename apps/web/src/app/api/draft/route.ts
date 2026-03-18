import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { serverEnv } from "@/lib/env.server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const slug = searchParams.get("slug");
  const path = searchParams.get("path");
  const documentType = searchParams.get("type");

  if (!serverEnv.sanityPreviewSecret) {
    return new Response("Missing SANITY_PREVIEW_SECRET configuration", {
      status: 500,
    });
  }

  if (secret !== serverEnv.sanityPreviewSecret) {
    return new Response("Invalid preview secret", { status: 401 });
  }

  const rawDestination = (path ?? slug ?? "").trim();

  if (!rawDestination) {
    return new Response("Missing preview path", { status: 400 });
  }

  if (rawDestination.startsWith("http://") || rawDestination.startsWith("https://")) {
    return new Response("Preview path must be relative", { status: 400 });
  }

  const draft = await draftMode();
  draft.enable();

  const normalizedPath = rawDestination.replace(/^\/+/, "");

  if (normalizedPath === "home") {
    redirect("/");
  }

  if (documentType === "post" && !normalizedPath.startsWith("blog/")) {
    redirect(`/blog/${normalizedPath.replace(/^post-/, "")}`);
  }

  redirect(`/${normalizedPath}`);
}
