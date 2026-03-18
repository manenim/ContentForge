import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PortableText } from '@portabletext/react'
import { getClient } from "@/lib/sanity.client"
import { postBySlugQuery, allPostSlugsQuery } from "@/lib/sanity.queries"
import { Container } from "@/components/ui/Container"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { portableTextComponents } from "@/components/blog/PortableTextComponents"
import { Calendar, ArrowLeft } from "lucide-react"
import type { Post } from "@/types"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const client = getClient()
  const slugs: string[] = await client.fetch(allPostSlugsQuery)
  
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params
  const client = getClient()
  const post: Post = await client.fetch(postBySlugQuery, { slug: resolvedParams.slug })

  if (!post) {
    return {}
  }

  return {
    title: post.seo?.metaTitle || `${post.title} | ContentForge Blog`,
    description: post.seo?.metaDescription || post.excerpt,
    openGraph: {
      images: post.seo?.ogImage 
        ? [{ url: post.seo.ogImage }] 
        : post.mainImage 
          ? [{ url: post.mainImage }]
          : [],
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const resolvedParams = await params
  const client = getClient()
  const post: Post = await client.fetch(postBySlugQuery, { slug: resolvedParams.slug })

  if (!post) {
    notFound()
  }

  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  })

  return (
    <article className="py-16 md:py-24">
      <Container className="max-w-4xl">
        <Button variant="ghost" size="sm" className="mb-8 -ml-4" asChild>
          <Link href="/blog">
            <ArrowLeft className="mr-2" />
            Back to Blog
          </Link>
        </Button>
      
        <header className="mb-12 md:mb-16">
          <div className="flex items-center gap-3 flex-wrap mb-6">
            {post.categories?.map((category) => (
              <Badge key={category.slug} variant="accent" className="bg-accent/20 text-accent">
                {category.title}
              </Badge>
            ))}
            <div className="flex items-center text-sm text-muted-foreground ml-auto">
              <Calendar className="mr-2 h-4 w-4" />
              {formattedDate}
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8">
            {post.title}
          </h1>
          
          <div className="flex items-center gap-4">
            {post.author.image ? (
              <Image
                src={post.author.image}
                alt={post.author.name}
                width={48}
                height={48}
                className="rounded-full bg-muted object-cover h-12 w-12"
              />
            ) : (
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-lg font-bold text-primary">
                {post.author.name.charAt(0)}
              </div>
            )}
            <div>
              <p className="font-semibold text-lg">{post.author.name}</p>
              {post.author.slug && (
                <p className="text-sm text-muted-foreground">Author</p>
              )}
            </div>
          </div>
        </header>

        {post.mainImage && (
          <div className="relative w-full h-[300px] md:h-[500px] mb-12 md:mb-16 rounded-3xl overflow-hidden border border-border shadow-xl">
            <Image
              src={post.mainImage}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-a:text-accent">
          {post.body ? (
            <PortableText value={post.body} components={portableTextComponents} />
          ) : (
            <p className="text-muted-foreground italic">This post has no content.</p>
          )}
        </div>
        
        {/* Author Bio Section */}
        {post.author.bio && (
          <div className="mt-24 p-8 rounded-2xl bg-muted/30 border border-white/5 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
             {post.author.image ? (
              <Image
                src={post.author.image}
                alt={post.author.name}
                width={80}
                height={80}
                className="rounded-full bg-muted object-cover h-20 w-20 shrink-0"
              />
            ) : (
              <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary shrink-0">
                {post.author.name.charAt(0)}
              </div>
            )}
            <div>
              <h3 className="text-xl font-bold mb-2">About {post.author.name}</h3>
              <div className="text-muted-foreground prose-sm max-w-none prose-p:mb-0">
                 <PortableText value={post.author.bio} />
              </div>
            </div>
          </div>
        )}
      </Container>
    </article>
  )
}
