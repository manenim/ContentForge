"use client"

import Link from "next/link";

export function PreviewBar() {
  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex items-center gap-4 rounded-full border border-accent/15 bg-card/95 px-4 py-3 shadow-[0_24px_60px_-34px_rgba(19,34,56,0.45)] backdrop-blur">
      <div className="flex items-center gap-2">
        <div className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
          <span className="relative inline-flex h-3 w-3 rounded-full bg-accent"></span>
        </div>
        <span className="text-sm font-semibold tracking-tight text-foreground">
          Draft mode active
        </span>
      </div>

      <span className="h-4 w-px bg-border" />

      <Link
        href="/api/disable-draft"
        className="text-sm text-muted-foreground hover:text-foreground hover:underline"
      >
        Exit preview
      </Link>
    </div>
  );
}
