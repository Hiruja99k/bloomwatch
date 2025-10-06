'use client'

import { ReactNode, useRef } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ErrorBoundary } from 'react-error-boundary'

export default function Providers({ children }: { children: ReactNode }) {
  const clientRef = useRef<QueryClient>()
  if (!clientRef.current) clientRef.current = new QueryClient()

  return (
    <QueryClientProvider client={clientRef.current}>
      <ErrorBoundary fallbackRender={({ error }) => (
        <div className="p-4 text-sm text-red-400">{String(error)}</div>
      )}>
        {children}
      </ErrorBoundary>
    </QueryClientProvider>
  )
}


