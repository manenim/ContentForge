import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconRegistry = LucideIcons as unknown as Record<string, LucideIcon>;

export function getLucideIcon(name?: string): LucideIcon {
  if (!name) {
    return LucideIcons.Sparkles;
  }

  return iconRegistry[name] ?? LucideIcons.Sparkles;
}
