'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, RotateCcw } from 'lucide-react'
import { StatusPage } from '@/components/shared/StatusPage'
import { Button } from '@/components/ui/button'

interface ErrorFallbackProps {
  error: unknown
  retry: () => void
  fullReloadHome?: boolean
  className?: string
}

function getErrorDigest(error: unknown): string | undefined {
  if (typeof error === 'object' && error !== null && 'digest' in error) {
    const digest = (error as { digest?: unknown }).digest
    return typeof digest === 'string' ? digest : undefined
  }
  return undefined
}

/**
 * Shared client fallback UI for Next.js App Router error boundaries.
 */
export function ErrorFallback({
  error,
  retry,
  fullReloadHome = false,
  className,
}: ErrorFallbackProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  const digest = getErrorDigest(error)

  return (
    <StatusPage
      className={className}
      code="500"
      command="exec /runtime --recover"
      badgeLabel="runtime_error"
      title="Something went wrong"
      description="An unexpected error occurred while rendering this page. You can retry the request or return home."
      variant="error"
      digest={digest}
      actions={
        <>
          <Button type="button" onClick={() => retry()}>
            <RotateCcw />
            Try again
          </Button>
          {fullReloadHome ? (
            <Button asChild variant="outline">
              <a href="/">
                <ArrowLeft />
                Return home
              </a>
            </Button>
          ) : (
            <Button asChild variant="outline">
              <Link href="/">
                <ArrowLeft />
                Return home
              </Link>
            </Button>
          )}
        </>
      }
    />
  )
}
