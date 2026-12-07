import Card from '#/components/ui/cards/Card'
import SectionHeader from '#/components/ui/SectionHeader'
import FeaturedProjectCard from '#/components/sections/Projects/FeaturedProjectCard'
import ProjectsCardsCarousel from '#/components/sections/Projects/ProjectsCardsCarousel/ProjectsCardsCarousel'
import { useLanguage } from '#/contexts/LanguageContext'
import { featuredProject, standardProjects } from '#/data/projectsData'

export default function Projects() {
  const { t } = useLanguage()

  return (
    <Card>
      <SectionHeader
        number="02"
        title={t('projects.title')}
        description={t('projects.description')}
      />

      <div className="flex flex-col gap-8">
        {/* Featured Project */}
        <FeaturedProjectCard project={featuredProject} />

        {/* Standard Projects Carousel */}
        <ProjectsCardsCarousel projects={standardProjects} />
      </div>
    </Card>
  )
}
