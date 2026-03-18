import { getClient } from "@/lib/sanity.client"
import { allPostsQuery } from "@/lib/sanity.queries"
import { Container } from "@/components/ui/Container"
import { PostCard } from "@/components/blog/PostCard"
import type { Post } from "@/types"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog - ContentForge CMS",
  description: "Read the latest news, updates, and tutorials from the ContentForge team.",
}

export default async function BlogListingPage() {
  const client = getClient()
  const posts: Post[] = await client.fetch(allPostsQuery)
  
  return (
    <div className="py-24">
      <Container>
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Latest Updates
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            News, tutorials, and insights from the ContentForge team on building modern web experiences.
          </p>
        </div>
        
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center border rounded-2xl border-white/5 bg-card">
            <h3 className="text-2xl font-semibold mb-2">No posts found</h3>
            <p className="text-muted-foreground">Check back later for new articles.</p>
          </div>
        )}
      </Container>
    </div>
  )
}
