import { createFileRoute } from '@tanstack/react-router'
import TitleDetails from '@/app/_ui/TitleDetails'

export const Route = createFileRoute('/_authenticated/series/$details')({
  component: function Details() {
    const { details } = Route.useParams()
    return <TitleDetails mediaType="TV Series" detailId={details} />
  },
})
