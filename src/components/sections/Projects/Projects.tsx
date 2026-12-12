import Card from '#/components/ui/Card'
import SectionHeader from '#/components/ui/SectionHeader'
import FeaturedProjectCard from '#/components/sections/Projects/FeaturedProjectCard'
import ProjectsCardsCarousel from '#/components/sections/Projects/ProjectsCardsCarousel/ProjectsCardsCarousel'
import { useLanguage } from '#/contexts/LanguageContext'
import { featuredProject, standardProjects } from '#/data/projectsData'
import { RevealBlock } from '#/components/ui/RevealBlock/RevealBlock'
import { DELAY } from '#/components/ui/RevealBlock/delay'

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
        <RevealBlock delay={DELAY}>
          <FeaturedProjectCard project={featuredProject} />
        </RevealBlock>

        {/* Standard Projects Carousel */}
        <RevealBlock delay={DELAY}>
          <ProjectsCardsCarousel projects={standardProjects} />
        </RevealBlock>
      </div>
    </Card>
  )
}
