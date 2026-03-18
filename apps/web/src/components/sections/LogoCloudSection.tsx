import Image from "next/image"
import Link from "next/link"
import { Container } from "@/components/ui/Container"
import type { LogoCloudSection as LogoCloudSectionType } from "@/types"

export function LogoCloudSection({ heading, logos }: LogoCloudSectionType) {
  return (
    <section className="py-16 border-y border-white/5">
      <Container>
        {heading && (
          <p className="text-center text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">
            {heading}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo, idx) => {
            const content = (
              <div className="relative h-10 w-32 filter transition-all hover:opacity-100 flex items-center justify-center">
                <Image 
                  src={logo.image} 
                  alt={logo.name} 
                  fill
                  className="object-contain"
                />
              </div>
            )

            if (logo.url) {
              return <Link key={idx} href={logo.url} target="_blank" rel="noopener noreferrer">{content}</Link>
            }
            
            return <div key={idx}>{content}</div>
          })}
        </div>
      </Container>
    </section>
  )
}
