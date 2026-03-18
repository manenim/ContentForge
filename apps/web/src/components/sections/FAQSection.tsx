import { Container } from "@/components/ui/Container"
import type { FAQSection as FAQSectionType } from "@/types"

export function FAQSection({ heading, subtitle, items }: FAQSectionType) {
  return (
    <section className="py-24">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">{heading}</h2>
          {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {items.map((item, idx) => (
            <div key={idx} className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-3">{item.question}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
