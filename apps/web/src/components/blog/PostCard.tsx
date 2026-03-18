import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/Badge"
import { Calendar } from "lucide-react"
import type { Post } from "@/types"

export function PostCard({ post }: { post: Post }) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  })

  return (
    <Link href={`/blog/${post.slug}`} className="group flex flex-col h-full bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/40 transition-all hover:shadow-lg hover:-translate-y-1">
      <div className="relative h-48 sm:h-64 w-full overflow-hidden bg-muted">
        {post.mainImage ? (
          <Image
            src={post.mainImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <span className="text-muted-foreground">No image available</span>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-grow p-6">
        <div className="flex items-center gap-2 flex-wrap mb-4">
          {post.categories?.map((category) => (
            <Badge key={category.slug} variant="secondary" className="bg-primary/10 text-primary">
              {category.title}
            </Badge>
          ))}
          <div className="flex items-center text-xs text-muted-foreground ml-auto">
            <Calendar className="mr-1 h-3 w-3" />
            {formattedDate}
          </div>
        </div>

        <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
          {post.title}
        </h3>

        {post.excerpt && (
          <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow">
            {post.excerpt}
          </p>
        )}

        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-border">
          {post.author.image ? (
            <Image
              src={post.author.image}
              alt={post.author.name}
              width={32}
              height={32}
              className="rounded-full bg-muted object-cover h-8 w-8"
            />
          ) : (
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
              {post.author.name.charAt(0)}
            </div>
          )}
          <span className="text-sm font-medium">{post.author.name}</span>
        </div>
      </div>
    </Link>
  )
}
