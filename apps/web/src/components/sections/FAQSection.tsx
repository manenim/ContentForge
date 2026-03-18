import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FAQSection as FAQSectionType } from "@/types";

export function FAQSection({ heading, subtitle, items }: FAQSectionType) {
  return (
    <section id="faq" className="py-20 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="FAQ"
            align="left"
            title={heading}
            description={subtitle}
          />

          <div className="space-y-4">
            {items.map((item, idx) => (
              <article
                key={item._key ?? `${item.question}-${idx}`}
                className="rounded-[1.5rem] border border-border/70 bg-card/80 p-6 shadow-[0_24px_70px_-55px_rgba(19,34,56,0.35)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground">
                  {item.question}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
