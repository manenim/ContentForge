import type { Section } from "@/types";
import { CTASection } from "./CTASection";
import { FAQSection } from "./FAQSection";
import { FeaturesSection } from "./FeaturesSection";
import { HeroSection } from "./HeroSection";
import { LogoCloudSection } from "./LogoCloudSection";
import { PricingSection } from "./PricingSection";
import { TestimonialsSection } from "./TestimonialsSection";

interface SectionRendererProps {
  sections: Section[];
}

export function SectionRenderer({ sections }: SectionRendererProps) {
  if (!sections || sections.length === 0) {
    return null;
  }

  return (
    <>
      {sections.map((section, index) => {
        switch (section._type) {
          case "hero":
            return <HeroSection key={section._key ?? `hero-${index}`} {...section} />;
          case "features":
            return <FeaturesSection key={section._key ?? `features-${index}`} {...section} />;
          case "pricing":
            return <PricingSection key={section._key ?? `pricing-${index}`} {...section} />;
          case "testimonial":
            return (
              <TestimonialsSection
                key={section._key ?? `testimonial-${index}`}
                {...section}
              />
            );
          case "cta":
            return <CTASection key={section._key ?? `cta-${index}`} {...section} />;
          case "logoCloud":
            return <LogoCloudSection key={section._key ?? `logos-${index}`} {...section} />;
          case "faq":
            return <FAQSection key={section._key ?? `faq-${index}`} {...section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
