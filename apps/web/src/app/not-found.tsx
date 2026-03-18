import Link from "next/link"
import { Button } from "@/components/ui/Button"
import { Container } from "@/components/ui/Container"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <Container className="text-center">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-muted-foreground mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">Page not found</h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-10">
          The page you are looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <Button size="lg" variant="accent" asChild>
          <Link href="/">Return to Home</Link>
        </Button>
      </Container>
    </div>
  )
}
