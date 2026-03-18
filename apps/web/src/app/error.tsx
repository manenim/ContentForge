"use client"

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center py-24">
      <Container className="text-center">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-border/70 bg-card/85 px-8 py-14 shadow-[0_30px_90px_-60px_rgba(19,34,56,0.35)] backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Error</p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground">
            Something interrupted the render.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
            The page hit an unexpected issue while loading. You can retry the request or head back to the homepage.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button variant="outline" asChild>
              <Link href="/">Go home</Link>
            </Button>
            <Button variant="accent" onClick={() => reset()}>
              Try again
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
