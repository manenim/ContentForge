import { Container } from "@/components/ui/Container";
import { ResolvedLink } from "@/components/ui/ResolvedLink";
import { siteConfig } from "@/lib/site";
import { ArrowUpRight, Sparkles, Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-[linear-gradient(180deg,rgba(255,251,246,0.4),rgba(255,248,241,0.95))]">
      <Container className="py-14">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_repeat(2,minmax(0,1fr))]">
          <div className="rounded-[2rem] border border-border/70 bg-card/80 p-7 shadow-[0_25px_70px_-55px_rgba(19,34,56,0.35)] backdrop-blur">
            <ResolvedLink href="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/15 bg-accent/10 text-accent">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-base font-semibold tracking-tight text-foreground">
                  {siteConfig.name}
                </span>
                <span className="block text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  Publishing system
                </span>
              </div>
            </ResolvedLink>

            <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
              Senior-level project structure, cleaner deployment boundaries, and a marketing UI that feels intentional instead of template-generated.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {siteConfig.heroHighlights.map((highlight) => (
                <span
                  key={highlight}
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/70 px-3 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  <Sparkles className="h-3.5 w-3.5 text-accent" />
                  {highlight}
                </span>
              ))}
            </div>
          </div>

          {siteConfig.footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-foreground">
                {group.title}
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                {group.links.map((link) => {
                  return (
                    <li key={`${group.title}-${link.href}`}>
                      <ResolvedLink
                        href={link.href}
                        className="inline-flex items-center gap-2 hover:text-foreground"
                      >
                        {link.label}
                        {link.href.startsWith("http") ? (
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        ) : null}
                      </ResolvedLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/70 pt-8 md:flex-row md:items-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}. Built for Sanity-driven teams shipping on Vercel.
          </p>
          <p className="text-sm text-muted-foreground">
            Drafts, metadata, content routes, and deployment ergonomics have all been tightened up.
          </p>
        </div>
      </Container>
    </footer>
  );
}
