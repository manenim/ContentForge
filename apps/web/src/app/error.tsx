"use client"

import { useEffect } from "react"
import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service in production
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] py-24">
      <Container className="text-center">
        <h2 className="text-3xl font-bold mb-4">Something went wrong!</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          An unexpected error occurred while loading this page. Our team has been notified.
        </p>
        <div className="flex gap-4 justify-center">
          <Button variant="outline" onClick={() => window.location.href = '/'}>
            Go Home
          </Button>
          <Button variant="accent" onClick={() => reset()}>
            Try again
          </Button>
        </div>
      </Container>
    </div>
  )
}
