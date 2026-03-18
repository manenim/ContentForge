import Image from "next/image"
import type { PortableTextComponents } from '@portabletext/react'
import { CheckCircle2 } from "lucide-react"

export const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      // In a real app we'd use Sanity's image builder, but here we assume the URL is already resolved
      if (!value?.asset?.url) {
        return null
      }
      return (
        <div className="relative w-full h-96 my-8 rounded-2xl overflow-hidden border border-border">
          <Image
            src={value.asset.url}
            alt={value.alt || 'Blog post image'}
            fill
            className="object-cover"
          />
        </div>
      )
    },
  },
  block: {
    h1: ({ children }) => <h1 className="text-4xl font-bold mt-12 mb-6">{children}</h1>,
    h2: ({ children }) => <h2 className="text-3xl font-bold mt-10 mb-4">{children}</h2>,
    h3: ({ children }) => <h3 className="text-2xl font-semibold mt-8 mb-4">{children}</h3>,
    h4: ({ children }) => <h4 className="text-xl font-semibold mt-6 mb-4">{children}</h4>,
    normal: ({ children }) => <p className="text-lg leading-relaxed mb-6 text-muted-foreground">{children}</p>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-accent pl-6 py-2 my-8 italic text-xl font-medium bg-muted/20 rounded-r-lg">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="space-y-3 mb-8 ml-2">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal pl-6 space-y-3 mb-8 marker:text-muted-foreground">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex gap-3 text-lg text-muted-foreground">
        <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-0.5" />
        <span>{children}</span>
      </li>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold text-foreground">{children}</strong>,
    code: ({ children }) => (
      <code className="bg-muted px-1.5 py-0.5 rounded-md text-sm font-mono text-accent">
        {children}
      </code>
    ),
    link: ({ children, value }) => {
      const rel = !value.href.startsWith('/') ? 'noreferrer noopener' : undefined
      return (
        <a 
          href={value.href} 
          rel={rel} 
          className="text-accent hover:text-accent/80 underline underline-offset-4 decoration-accent/30 hover:decoration-accent transition-colors"
        >
          {children}
        </a>
      )
    },
  },
}
