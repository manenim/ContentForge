import { getClient } from "@/lib/sanity.client"
import { pageBySlugQuery, allPagesQuery } from "@/lib/sanity.queries"
import { SectionRenderer } from "@/components/sections/SectionRenderer"
import { notFound } from "next/navigation"
import type { Page } from "@/types"

// Optional: Enable Next.js Draft Mode later
// import { draftMode } from "next/headers"

interface PageProps {
  params: Promise<{ slug?: string[] }>
}

export async function generateStaticParams() {
  const client = getClient()
  const slugs: string[] = await client.fetch(allPagesQuery)
  
  return slugs.map((slug) => ({
    slug: slug === 'home' ? [] : slug.split('/'),
  }))
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params
  const slug = resolvedParams.slug?.join('/') || 'home'
  const client = getClient()
  const page: Page = await client.fetch(pageBySlugQuery, { slug })

  if (!page) {
    return {}
  }

  return {
    title: page.seo?.metaTitle || page.title,
    description: page.seo?.metaDescription,
    openGraph: page.seo?.ogImage ? {
      images: [{ url: page.seo.ogImage }],
    } : undefined,
  }
}

export default async function DynamicPage({ params }: PageProps) {
  const resolvedParams = await params
  const slug = resolvedParams.slug?.join('/') || 'home'
  
  // TODO: Add draft mode support
  // const { isEnabled } = draftMode()
  const client = getClient()
  
  const page: Page = await client.fetch(pageBySlugQuery, { slug })

  if (!page) {
    notFound()
  }

  return (
    <div>
      <SectionRenderer sections={page.sections || []} />
    </div>
  )
}
