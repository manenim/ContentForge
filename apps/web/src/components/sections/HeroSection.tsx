import Link from "next/link"
import Image from "next/image"
import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import type { HeroSection as HeroSectionType } from "@/types"

export function HeroSection({ heading, subtitle, image, cta, secondaryCta }: HeroSectionType) {
  return (
    <section className="relative overflow-hidden pt-24 lg:pt-32 pb-16">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-accent/20 blur-[120px] -z-10 rounded-full pointer-events-none" />
      
      <Container>
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            {heading}
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto">
            {cta && (
              <Button size="lg" variant="accent" asChild className="w-full sm:w-auto">
                <Link href={cta.buttonUrl}>{cta.buttonLabel}</Link>
              </Button>
            )}
            
            {secondaryCta && (
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
                <Link href={secondaryCta.buttonUrl}>{secondaryCta.buttonLabel}</Link>
              </Button>
            )}
          </div>
          
          {image && (
            <div className="w-full relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-card">
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent z-10" />
              <Image 
                src={image} 
                alt={heading} 
                width={1200}
                height={675}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
