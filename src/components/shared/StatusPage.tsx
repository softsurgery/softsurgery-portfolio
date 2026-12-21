import React from 'react'
import { cn } from '@/lib/utils'

interface StatusPageProps {
  code: string
  command: string
  badgeLabel: string
  title: string
  description: string
  variant?: 'not-found' | 'error'
  digest?: string
  actions?: React.ReactNode
  className?: string
}

/**
 * Terminal-styled status card shared by 404 and error boundary pages.
 */
export function StatusPage({
  code,
  command,
  badgeLabel,
  title,
  description,
  variant = 'not-found',
  digest,
  actions,
  className,
}: StatusPageProps) {
  const isError = variant === 'error'

  return (
    <main
      className={cn(
        'min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-16 font-mono',
        className,
      )}
    >
      <div className="w-full max-w-xl rounded-lg border border-border bg-card shadow-lg overflow-hidden">
        <div className="flex items-center justify-between border-b border-border bg-panel px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-destructive" />
              <span className="h-3 w-3 rounded-full bg-secondary" />
              <span className="h-3 w-3 rounded-full bg-primary" />
            </div>
            <span className="ml-2 text-xs text-muted-foreground">user@portfolio:~$</span>
          </div>
          <span
            className={cn(
              'rounded border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider',
              isError
                ? 'border-destructive/40 bg-destructive/10 text-destructive'
                : 'border-primary/40 bg-primary/10 text-primary',
            )}
          >
            {badgeLabel}
          </span>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">
              <span className="text-primary">$</span> {command}
            </p>
            <div className="flex items-baseline gap-3">
              <span
                className={cn(
                  'text-4xl sm:text-5xl font-bold tracking-tight',
                  isError ? 'text-destructive' : 'text-primary',
                )}
              >
                {code}
              </span>
              <h1 className="text-xl sm:text-2xl font-semibold text-foreground font-sans">
                {title}
              </h1>
            </div>
            <p className="text-sm text-muted-foreground font-sans leading-relaxed pt-1">
              {description}
            </p>
          </div>

          {digest ? (
            <div className="rounded-md border border-border bg-panel px-3 py-2 text-xs text-muted-foreground">
              <span className="text-foreground/80">digest:</span>{' '}
              <code className="text-foreground">{digest}</code>
            </div>
          ) : null}

          {actions ? <div className="flex flex-wrap items-center gap-3 pt-2">{actions}</div> : null}
        </div>
      </div>
    </main>
  )
}
