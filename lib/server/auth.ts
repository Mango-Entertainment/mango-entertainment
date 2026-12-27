import { createClerkClient } from '@clerk/backend'

export function clerkPublishableKey() {
  // Keep existing Clerk environments working during the migration.
  const key =
    process.env.CLERK_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
  if (!key) throw new Error('Missing Clerk publishable key')
  return key
}

export function authenticate(request: Request) {
  const clerk = createClerkClient({
    publishableKey: clerkPublishableKey(),
    secretKey: process.env.CLERK_SECRET_KEY,
  })
  return clerk.authenticateRequest(request)
}
