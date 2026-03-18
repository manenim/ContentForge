import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_top,_rgba(15,118,110,0.15),_transparent_55%)]" />
      <Container className="text-center">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-border/70 bg-card/80 px-8 py-14 shadow-[0_30px_90px_-60px_rgba(19,34,56,0.35)] backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">404</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
            This page slipped out of the publishing queue.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
            The link may be stale, the slug may have changed, or the page has not been published yet.
          </p>
          <Button size="lg" variant="accent" asChild className="mt-10">
            <Link href="/">Return home</Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
