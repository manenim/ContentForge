import { draftMode } from "next/headers"
import { redirect } from "next/navigation"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get("secret")
  const slug = searchParams.get("slug")

  // Check the secret and next parameters
  // This secret should only be known to this Next.js app and the Sanity Studio
  if (secret !== process.env.SANITY_PREVIEW_SECRET) {
    return new Response("Invalid token", { status: 401 })
  }

  if (!slug) {
    return new Response("Missing slug", { status: 400 })
  }

  // Enable Draft Mode by setting the cookie
  const draft = await draftMode()
  draft.enable()

  // Redirect to the path from the fetched post
  // We don't redirect to searchParams.slug as that might lead to open redirect vulnerabilities
  let redirectUrl = slug === "home" ? "/" : `/${slug}`
  
  // Basic redirect rule for posts
  if (slug.startsWith('post-')) {
    redirectUrl = `/blog/${slug.replace('post-', '')}`
  }

  redirect(redirectUrl)
}
