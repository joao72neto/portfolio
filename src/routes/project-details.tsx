import ProjectDetails from '#/pages/ProjectDetails'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/project-details')({
  component: RouteComponent,
})

function RouteComponent() {
  return <ProjectDetails />
}
