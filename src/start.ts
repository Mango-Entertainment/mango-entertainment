import {
  createCsrfMiddleware,
  createMiddleware,
  createStart,
} from '@tanstack/react-start'
import { authenticate } from '@/lib/server/auth'

const session = createMiddleware().server(async ({ request, next }) => {
  const auth = await authenticate(request)
  if (auth.headers.has('location')) {
    return new Response(null, { status: 307, headers: auth.headers })
  }
  const userId = auth.toAuth()?.userId ?? null
  const result = await next({ context: { userId } })
  // Clerk can refresh a session on either an HTML or an API response.
  for (const [name, value] of auth.headers) {
    result.response.headers.append(name, value)
  }
  if (userId) result.response.headers.set('Cache-Control', 'private, no-store')
  return result
})

export const startInstance = createStart(() => ({
  requestMiddleware: [
    createCsrfMiddleware({
      filter: ({ handlerType, request }) =>
        handlerType === 'serverFn' || request.method === 'POST',
    }),
    session,
  ],
}))
