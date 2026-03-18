"use client"

import Link from "next/link"

export function PreviewBar() {
  return (
    <div className="fixed bottom-4 right-4 z-[9999] rounded-full border border-accent/20 bg-card/95 backdrop-blur shadow-2xl p-2 px-4 flex items-center gap-4 animate-in slide-in-from-bottom-5">
      <div className="flex items-center gap-2">
        <div className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
        </div>
        <span className="text-sm font-semibold tracking-tight">Draft Mode Active</span>
      </div>
      
      <span className="h-4 w-px bg-border"></span>
      
      <a 
        href="/api/disable-draft" 
        className="text-sm text-muted-foreground hover:text-foreground hover:underline transition-all"
      >
        Exit Preview
      </a>
    </div>
  )
}
