import { draftMode } from "next/headers";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { getAllPageSlugs, getPageBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export async function generateStaticParams() {
  const slugs = await getAllPageSlugs();

  return slugs.map((slug) => ({
    slug: slug === "home" ? [] : slug.split("/"),
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug?.join("/") || "home";
  const page = await getPageBySlug(slug);

  if (!page) {
    return buildMetadata({
      title: "Page not found",
      pathname: slug === "home" ? "/" : `/${slug}`,
    });
  }

  return buildMetadata({
    title: page.seo?.metaTitle || page.title,
    description: page.seo?.metaDescription,
    image: page.seo?.ogImage,
    pathname: slug === "home" ? "/" : `/${slug}`,
  });
}

export default async function DynamicPage({ params }: PageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug?.join("/") || "home";
  const { isEnabled } = await draftMode();
  const page = await getPageBySlug(slug, isEnabled);

  if (!page) {
    notFound();
  }

  return (
    <div className="pb-12">
      <SectionRenderer sections={page.sections || []} />
    </div>
  );
}
