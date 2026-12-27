import { createFileRoute } from '@tanstack/react-router'
import { fetchRequestHandler } from '@trpc/server/adapters/fetch'
import { appRouter } from '@/lib/server/router'

function handle({
  request,
  context,
}: {
  request: Request
  context: { userId: string | null }
}) {
  return fetchRequestHandler({
    endpoint: '/api/trpc',
    req: request,
    router: appRouter,
    createContext: () => context,
  })
}

export const Route = createFileRoute('/api/trpc/$trpc')({
  server: { handlers: { GET: handle, POST: handle } },
})
