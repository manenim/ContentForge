import { Container } from "@/components/ui/Container";
import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center py-24">
      <Container className="flex flex-col items-center text-center">
        <div className="rounded-full border border-border/70 bg-card/80 p-5 shadow-[0_18px_50px_-32px_rgba(19,34,56,0.35)]">
          <Loader2 className="h-10 w-10 animate-spin text-accent" />
        </div>
        <p className="mt-4 text-sm font-medium text-muted-foreground">
          Loading content...
        </p>
      </Container>
    </div>
  );
}
