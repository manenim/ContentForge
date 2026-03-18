import Image from "next/image"
import { Container } from "@/components/ui/Container"
import type { TestimonialSection as TestimonialSectionType } from "@/types"
import { Quote } from "lucide-react"

export function TestimonialsSection({ heading, testimonials }: TestimonialSectionType) {
  return (
    <section className="py-24 bg-muted/20">
      <Container>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-16 text-center">{heading}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <div key={idx} className="bg-card border border-border rounded-2xl p-8 flex flex-col h-full shadow-sm">
              <Quote className="h-8 w-8 text-accent/50 mb-6" />
              <p className="text-lg mb-8 flex-grow leading-relaxed">"{item.quote}"</p>
              <div className="flex items-center gap-4 mt-auto">
                {item.avatar ? (
                  <Image 
                    src={item.avatar} 
                    alt={item.name} 
                    width={48} 
                    height={48} 
                    className="rounded-full bg-muted object-cover h-12 w-12"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground font-bold">
                    {item.name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.role} {item.company && `at ${item.company}`}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
