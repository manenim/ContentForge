import { Container } from "@/components/ui/Container"
import type { FeaturesSection as FeaturesSectionType } from "@/types"
import * as LucideIcons from "lucide-react"

export function FeaturesSection({ heading, subtitle, featureList }: FeaturesSectionType) {
  return (
    <section id="features" className="py-24 bg-muted/20 relative">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">{heading}</h2>
          {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureList.map((feature, idx) => {
            // Dynamically load lucide icon
            const IconComponent = feature.icon ? (LucideIcons as any)[feature.icon] : null

            return (
              <div 
                key={idx} 
                className="bg-card border border-border rounded-2xl p-8 hover:border-accent/40 transition-colors shadow-sm"
              >
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-6 text-accent">
                  {IconComponent ? <IconComponent className="h-6 w-6" /> : <LucideIcons.Check className="h-6 w-6"/>}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
