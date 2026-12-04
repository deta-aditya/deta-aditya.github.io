import type { PropsWithChildren } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { PageErrorFallback } from './page-error-fallback'

const reportError = (error: unknown): void => {
  console.error('Page error', error)
}

/** Outermost component of every page. Reports the error, then shows the fallback. */
export const PageErrorBoundary = ({ children }: PropsWithChildren) => (
  <ErrorBoundary FallbackComponent={PageErrorFallback} onError={reportError}>
    {children}
  </ErrorBoundary>
)
