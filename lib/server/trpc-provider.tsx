import { useQueryClient } from '@tanstack/react-query'
import { httpBatchLink } from '@trpc/client'
import { useState } from 'react'
import superjson from 'superjson'
import { trpc } from '@/lib/server/trpc'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

export const TrpcProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const queryClient = useQueryClient()
  const [trpcClient] = useState(() =>
    trpc.createClient({
      links: [httpBatchLink({ url: '/api/trpc', transformer: superjson })],
    }),
  )

  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      {children}
      <ReactQueryDevtools />
    </trpc.Provider>
  )
}
