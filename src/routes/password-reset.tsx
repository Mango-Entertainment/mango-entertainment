import { createFileRoute } from '@tanstack/react-router'
import PasswordReset from '@/app/_ui/passwordresetpage/PasswordReset'

export const Route = createFileRoute('/password-reset')({
  component: PasswordReset,
})
