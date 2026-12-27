import { createFileRoute } from '@tanstack/react-router'
import TitleDetails from '@/app/_ui/TitleDetails'

export const Route = createFileRoute('/_authenticated/movies/$details')({
  component: function Details() {
    const { details } = Route.useParams()
    return <TitleDetails mediaType="Movie" detailId={details} />
  },
})
