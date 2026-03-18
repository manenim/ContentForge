import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TestimonialSection as TestimonialSectionType } from "@/types";
import { Quote } from "lucide-react";

export function TestimonialsSection({ heading, testimonials }: TestimonialSectionType) {
  return (
    <section className="py-20 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title={heading}
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((item, idx) => (
            <article
              key={item._key ?? `${item.name}-${idx}`}
              className="flex h-full flex-col rounded-[1.75rem] border border-border/70 bg-card/80 p-8 shadow-[0_24px_70px_-55px_rgba(19,34,56,0.35)]"
            >
              <Quote className="mb-6 h-8 w-8 text-accent/60" />
              <p className="flex-grow font-display text-2xl font-medium leading-9 tracking-tight text-foreground">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-8 flex items-center gap-4">
                {item.avatar ? (
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full border border-border/70 bg-muted object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                    {item.name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.role} {item.company && `at ${item.company}`}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
