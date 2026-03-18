import type { PortableTextComponents } from "@portabletext/react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

interface PortableImageValue {
  alt?: string;
  asset?: {
    url?: string;
    metadata?: {
      dimensions?: {
        width?: number;
        height?: number;
        aspectRatio?: number;
      };
    };
  };
}

export const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }: { value: PortableImageValue }) => {
      if (!value?.asset?.url) {
        return null;
      }

      const aspectRatio = value.asset.metadata?.dimensions?.aspectRatio ?? 16 / 9;

      return (
        <div className="relative my-10 overflow-hidden rounded-[1.75rem] border border-border/70 shadow-[0_25px_70px_-50px_rgba(19,34,56,0.35)]">
          <div style={{ paddingBottom: `${100 / aspectRatio}%` }} />
          <Image
            src={value.asset.url}
            alt={value.alt || "Blog post image"}
            fill
            className="object-cover"
          />
        </div>
      );
    },
  },
  block: {
    h1: ({ children }) => <h1>{children}</h1>,
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    h4: ({ children }) => <h4>{children}</h4>,
    normal: ({ children }) => <p>{children}</p>,
    blockquote: ({ children }) => (
      <blockquote>
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
    number: ({ children }) => <ol>{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex gap-3">
        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-accent" />
        <span>{children}</span>
      </li>
    ),
  },
  marks: {
    strong: ({ children }) => <strong>{children}</strong>,
    code: ({ children }) => (
      <code>
        {children}
      </code>
    ),
    link: ({ children, value }) => {
      const rel = !value.href.startsWith("/") ? "noreferrer noopener" : undefined;

      return (
        <a href={value.href} rel={rel}>
          {children}
        </a>
      );
    },
  },
};
