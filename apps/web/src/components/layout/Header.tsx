import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ResolvedLink } from "@/components/ui/ResolvedLink";
import { siteConfig } from "@/lib/site";
import { ArrowUpRight, Zap } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/70 backdrop-blur-xl">
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3 transition-transform hover:translate-y-[-1px]">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/15 bg-accent/10 text-accent shadow-[0_16px_40px_-26px_rgba(15,118,110,0.65)]">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-base font-semibold tracking-tight text-foreground">
                {siteConfig.name}
              </span>
              <span className="block text-xs uppercase tracking-[0.24em] text-muted-foreground">
                Sanity + Next.js
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-border/70 bg-white/55 p-1.5 shadow-[0_18px_40px_-28px_rgba(19,34,56,0.22)] backdrop-blur lg:flex">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-white hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/blog"
              className="hidden text-sm font-medium text-muted-foreground hover:text-foreground md:inline-flex"
            >
              Read the journal
            </Link>
            <Button variant="accent" size="sm" asChild>
              <ResolvedLink href={siteConfig.studioUrl ?? "/blog"}>
                {siteConfig.studioUrl ? "Open Studio" : "Explore Content"}
                <ArrowUpRight className="h-4 w-4" />
              </ResolvedLink>
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
}
