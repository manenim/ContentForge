import type { Section } from "@/types"
import { HeroSection } from "./HeroSection"
import { FeaturesSection } from "./FeaturesSection"
import { PricingSection } from "./PricingSection"
import { TestimonialsSection } from "./TestimonialsSection"
import { CTASection } from "./CTASection"
import { LogoCloudSection } from "./LogoCloudSection"
import { FAQSection } from "./FAQSection"

interface SectionRendererProps {
  sections: Section[]
}

export function SectionRenderer({ sections }: SectionRendererProps) {
  if (!sections || sections.length === 0) {
    return null
  }

  return (
    <>
      {sections.map((section, index) => {
        switch (section._type) {
          case 'hero':
            return <HeroSection key={index} {...section} />
          case 'features':
            return <FeaturesSection key={index} {...section} />
          case 'pricing':
            return <PricingSection key={index} {...section} />
          case 'testimonial':
            return <TestimonialsSection key={index} {...section} />
          case 'cta':
            return <CTASection key={index} {...section} />
          case 'logoCloud':
            return <LogoCloudSection key={index} {...section} />
          case 'faq':
            return <FAQSection key={index} {...section} />
          default:
            console.warn(`Unknown section type: ${(section as any)._type}`)
            return null
        }
      })}
    </>
  )
}
