import { createFileRoute } from '@tanstack/react-router'
import ProjectDetails from '#/pages/ProjectDetails'

export const Route = createFileRoute('/projects/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()
  return <ProjectDetails projectId={id} />
}
