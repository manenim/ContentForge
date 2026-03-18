import type { Metadata } from "next";
import { PostCard } from "@/components/blog/PostCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAllPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Editorial Notes",
  description:
    "Guides, launch notes, and operating lessons for teams running a modern content stack.",
  pathname: "/blog",
});

export default async function BlogListingPage() {
  const posts = await getAllPosts();

  return (
    <div className="relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(circle_at_top,_rgba(15,118,110,0.18),_transparent_58%)]" />
      <Container>
        <div className="rounded-[2rem] border border-border/70 bg-card/75 p-8 shadow-[0_30px_90px_-55px_rgba(19,34,56,0.35)] backdrop-blur md:p-12">
          <SectionHeading
            eyebrow="Journal"
            align="left"
            title="Editorial Notes for teams shipping from a headless stack."
            description="Use this space for product launches, content operations playbooks, migration notes, and the behind-the-scenes details your team actually refers back to."
          />
        </div>

        {posts.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-[2rem] border border-border/70 bg-card/80 px-8 py-20 text-center shadow-[0_25px_80px_-55px_rgba(19,34,56,0.35)]">
            <h3 className="text-2xl font-semibold text-foreground">No posts yet</h3>
            <p className="mt-3 text-muted-foreground">
              Publish a post in Sanity and it will show up here automatically.
            </p>
          </div>
        )}
      </Container>
    </div>
  );
}
