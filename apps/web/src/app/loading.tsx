import { Container } from "@/components/ui/Container"
import { Loader2 } from "lucide-react"

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[50vh] py-24">
      <Container className="text-center flex flex-col items-center">
        <Loader2 className="h-10 w-10 text-accent animate-spin mb-4" />
        <p className="text-muted-foreground text-sm font-medium animate-pulse">Loading content...</p>
      </Container>
    </div>
  )
}
