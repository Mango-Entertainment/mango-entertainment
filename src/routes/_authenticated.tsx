import { createFileRoute, redirect } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

const signedIn = createServerFn({ method: 'GET' }).handler(({ context }) =>
  Boolean(context.userId),
)

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: async ({ location, cause }) => {
    if (cause === 'stay' || (await signedIn())) return
    // Let Clerk complete a document handshake if the browser session has expired.
    const target = location.pathname + location.searchStr
    if (!import.meta.env.SSR)
      throw redirect({ href: target, reloadDocument: true })
    throw redirect({
      to: '/sign-in',
      search: { redirect_url: target },
      statusCode: 307,
    })
  },
})
