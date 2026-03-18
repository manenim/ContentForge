import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ResolvedLink } from "@/components/ui/ResolvedLink";
import type { LogoCloudSection as LogoCloudSectionType } from "@/types";

export function LogoCloudSection({ heading, logos }: LogoCloudSectionType) {
  if (!logos.length) {
    return null;
  }

  return (
    <section className="border-y border-border/70 py-14">
      <Container>
        {heading && (
          <p className="mb-8 text-center text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            {heading}
          </p>
        )}

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {logos.map((logo, idx) => {
            if (!logo.image) {
              return null;
            }

            const content = (
              <div className="relative flex h-24 items-center justify-center rounded-[1.35rem] border border-border/70 bg-white/65 p-6 shadow-[0_18px_45px_-38px_rgba(19,34,56,0.22)] transition-transform duration-300 hover:-translate-y-1">
                <Image
                  src={logo.image}
                  alt={logo.name}
                  fill
                  className="object-contain p-6"
                />
              </div>
            );

            if (logo.url) {
              return (
                <ResolvedLink key={logo._key ?? `${logo.name}-${idx}`} href={logo.url}>
                  {content}
                </ResolvedLink>
              );
            }

            return <div key={logo._key ?? `${logo.name}-${idx}`}>{content}</div>;
          })}
        </div>
      </Container>
    </section>
  );
}
