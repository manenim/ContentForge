import { PortableText } from "@portabletext/react";
import { draftMode } from "next/headers";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { portableTextComponents } from "@/components/blog/PortableTextComponents";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getAllPostSlugs, getPostBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, Calendar } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();

  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.slug);

  if (!post) {
    return buildMetadata({
      title: "Post not found",
      pathname: `/blog/${resolvedParams.slug}`,
    });
  }

  return buildMetadata({
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
    image: post.seo?.ogImage || post.mainImage,
    pathname: `/blog/${resolvedParams.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const resolvedParams = await params;
  const { isEnabled } = await draftMode();
  const post = await getPostBySlug(resolvedParams.slug, isEnabled);

  if (!post) {
    notFound();
  }

  const formattedDate = formatDate(post.publishedAt);

  return (
    <article className="relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(circle_at_top,_rgba(199,79,43,0.12),_transparent_52%)]" />
      <Container className="max-w-4xl">
        <Button variant="ghost" size="sm" className="mb-8 -ml-2" asChild>
          <Link href="/blog">
            <ArrowLeft className="mr-2" />
            Back to the journal
          </Link>
        </Button>

        <header className="mb-12 rounded-[2rem] border border-border/70 bg-card/80 p-8 shadow-[0_30px_90px_-60px_rgba(19,34,56,0.35)] backdrop-blur md:mb-16 md:p-10">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            {post.categories?.map((category) => (
              <Badge key={category.slug} variant="accent">
                {category.title}
              </Badge>
            ))}
            <div className="ml-auto flex items-center text-sm text-muted-foreground">
              <Calendar className="mr-2 h-4 w-4" />
              {formattedDate}
            </div>
          </div>

          <h1 className="max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance text-foreground md:text-6xl">
            {post.title}
          </h1>

          {post.excerpt ? (
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              {post.excerpt}
            </p>
          ) : null}

          <div className="mt-8 flex items-center gap-4">
            {post.author.image ? (
              <Image
                src={post.author.image}
                alt={post.author.name}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full border border-border/70 bg-muted object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                {post.author.name.charAt(0)}
              </div>
            )}
            <div>
              <p className="font-semibold text-lg">{post.author.name}</p>
              <p className="text-sm text-muted-foreground">Author</p>
            </div>
          </div>
        </header>

        {post.mainImage && (
          <div className="relative mb-12 h-[320px] w-full overflow-hidden rounded-[2rem] border border-border/70 shadow-[0_35px_90px_-55px_rgba(19,34,56,0.45)] md:mb-16 md:h-[520px]">
            <Image
              src={post.mainImage}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="article-body">
          {post.body ? (
            <PortableText value={post.body} components={portableTextComponents} />
          ) : (
            <p className="text-muted-foreground italic">This post does not have body content yet.</p>
          )}
        </div>

        {post.author.bio && (
          <div className="mt-20 flex flex-col items-start gap-6 rounded-[2rem] border border-border/70 bg-card/80 p-8 shadow-[0_25px_70px_-55px_rgba(19,34,56,0.35)] sm:flex-row sm:items-center">
            {post.author.image ? (
              <Image
                src={post.author.image}
                alt={post.author.name}
                width={80}
                height={80}
                className="h-20 w-20 shrink-0 rounded-full border border-border/70 bg-muted object-cover"
              />
            ) : (
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                {post.author.name.charAt(0)}
              </div>
            )}
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                About {post.author.name}
              </h3>
              <div className="article-body article-body-sm mt-3">
                <PortableText value={post.author.bio} components={portableTextComponents} />
              </div>
            </div>
          </div>
        )}
      </Container>
    </article>
  );
}
