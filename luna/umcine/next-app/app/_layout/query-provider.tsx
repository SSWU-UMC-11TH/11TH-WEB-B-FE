'use client'

import { QueryClientProvider } from '@tanstack/react-query'
import { useEffect, useState, type ReactNode } from 'react'
import { createQueryClient, subscribeToAuthChanges } from '../../../src/query-client'

export default function QueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(createQueryClient)

  useEffect(() => subscribeToAuthChanges(client), [client])

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}
