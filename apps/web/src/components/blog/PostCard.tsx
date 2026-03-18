import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { ResolvedLink } from "@/components/ui/ResolvedLink";
import { formatDate } from "@/lib/utils";
import type { Post } from "@/types";
import { ArrowUpRight, Calendar } from "lucide-react";

export function PostCard({ post }: { post: Post }) {
  const formattedDate = formatDate(post.publishedAt);

  return (
    <ResolvedLink
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/80 shadow-[0_24px_70px_-55px_rgba(19,34,56,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_35px_90px_-55px_rgba(19,34,56,0.45)]"
    >
      <div className="relative h-52 w-full overflow-hidden bg-muted sm:h-64">
        {post.mainImage ? (
          <Image
            src={post.mainImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(135deg,rgba(15,118,110,0.12),rgba(199,79,43,0.08))]">
            <span className="text-sm font-medium text-muted-foreground">
              Waiting for a featured image
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-grow flex-col p-6">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {post.categories?.map((category) => (
            <Badge key={category.slug} variant="secondary">
              {category.title}
            </Badge>
          ))}
          <div className="ml-auto flex items-center text-xs text-muted-foreground">
            <Calendar className="mr-1 h-3 w-3" />
            {formattedDate}
          </div>
        </div>

        <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
          {post.title}
        </h3>

        {post.excerpt && (
          <p className="mb-6 mt-3 flex-grow text-sm leading-7 text-muted-foreground line-clamp-3">
            {post.excerpt}
          </p>
        )}

        <div className="mt-auto flex items-center gap-3 border-t border-border/70 pt-4">
          {post.author.image ? (
            <Image
              src={post.author.image}
              alt={post.author.name}
              width={32}
              height={32}
              className="h-8 w-8 rounded-full border border-border/70 bg-muted object-cover"
            />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
              {post.author.name.charAt(0)}
            </div>
          )}
          <span className="text-sm font-medium text-foreground">{post.author.name}</span>
          <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
        </div>
      </div>
    </ResolvedLink>
  );
}
