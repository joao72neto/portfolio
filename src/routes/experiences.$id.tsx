import { createFileRoute } from '@tanstack/react-router'
import ExperienceDetails from '#/pages/ExperienceDetails'

export const Route = createFileRoute('/experiences/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()
  return <ExperienceDetails experienceId={id} />
}
