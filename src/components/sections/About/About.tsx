import { useEffect, useRef, useState } from 'react'
import { clsx } from 'clsx'
import Card from '#/components/ui/Card'
import SectionHeader from '#/components/ui/SectionHeader'
import SectionSubtitle from '#/components/ui/SectionSubtitle'
import TechBadge from '#/components/ui/TechBadge'
import EducationCard from '#/components/sections/About/EducationCard'
import CertificateCard from '#/components/sections/About/CertificateCard'
import EducationModalContent from '#/components/sections/About/modals/EducationModalContent'
import type { EducationModalTechItem } from '#/components/sections/About/modals/EducationModalContent'
import CertificateModalContent from '#/components/sections/About/modals/CertificateModalContent'
import { useLanguage } from '#/contexts/LanguageContext'
import { FaReact } from 'react-icons/fa'
import { RiTailwindCssFill } from 'react-icons/ri'
import {
  BiLogoTypescript,
  BiLogoJava,
  BiLogoSpringBoot,
  BiLogoGit,
  BiLogoJavascript,
  BiLogoHtml5,
  BiLogoCss3,
  BiLogoNodejs,
  BiLogoPython,
} from 'react-icons/bi'
import { SiMysql, SiC } from 'react-icons/si'
import { GrOracle } from 'react-icons/gr'
import { TbSql } from 'react-icons/tb'
import { LuUser, LuChartColumn } from 'react-icons/lu'
import { useModal } from '#/contexts/ModalContext'
import { useDragScroll } from '#/hooks/useDragScroll'
import { useIsDesktop } from '#/hooks/useIsDesktop'
import { ExpandableText } from '#/components/ui/ExpandableText/ExpandableText'
import { RevealBlock } from '#/components/ui/RevealBlock/RevealBlock'
import { DELAY } from '#/components/ui/RevealBlock/delay'

interface TechItem {
  name: string
  icon: React.ReactNode
}

const techStack: TechItem[] = [
  { name: 'React', icon: <FaReact className="text-[#61DAFB]" /> },
  { name: 'TypeScript', icon: <BiLogoTypescript className="text-[#3178C6]" /> },
  {
    name: 'Tailwind CSS',
    icon: <RiTailwindCssFill className="text-[#06B6D4]" />,
  },
  { name: 'Java', icon: <BiLogoJava className="text-[#EA2D2E]" /> },
  {
    name: 'Spring Boot',
    icon: <BiLogoSpringBoot className="text-[#6DB33F]" />,
  },
]

const fatecTechnologies: EducationModalTechItem[] = [
  { name: 'C', icon: <SiC className="text-[#A8B9CC]" /> },
  { name: 'Java', icon: <BiLogoJava className="text-[#EA2D2E]" /> },
  {
    name: 'Spring',
    icon: <BiLogoSpringBoot className="text-[#6DB33F]" />,
  },
  { name: 'React', icon: <FaReact className="text-[#61DAFB]" /> },
  { name: 'Oracle', icon: <GrOracle className="text-[#F80000]" /> },
  { name: 'SQL', icon: <TbSql className="text-[#00758F]" /> },
  { name: 'Git', icon: <BiLogoGit className="text-[#F05032]" /> },
  { name: 'Node', icon: <BiLogoNodejs className="text-[#5FA04E]" /> },
  { name: 'Python', icon: <BiLogoPython className="text-[#3776AB]" /> },
  {
    name: 'PowerBI',
    icon: <LuChartColumn className="h-4 w-4 text-[#F2C811]" />,
  },
]

const senaiTechnologies: EducationModalTechItem[] = [
  { name: 'Python', icon: <BiLogoPython className="text-[#3776AB]" /> },
  { name: 'JavaScript', icon: <BiLogoJavascript className="text-[#F7DF1E]" /> },
  { name: 'Java', icon: <BiLogoJava className="text-[#EA2D2E]" /> },
  { name: 'HTML', icon: <BiLogoHtml5 className="text-[#E34F26]" /> },
  { name: 'CSS3', icon: <BiLogoCss3 className="text-[#1572B6]" /> },
  { name: 'MySQL', icon: <SiMysql className="text-[#4479A1]" /> },
]

export default function About() {
  const { t } = useLanguage()
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)
  const imgRef = useRef<HTMLImageElement | null>(null)

  const { openModal } = useModal()

  useEffect(() => {
    if (imgRef.current?.complete) {
      if (imgRef.current.naturalWidth > 0) {
        setImageLoaded(true)
      } else {
        setImageError(true)
      }
    }
  }, [])

  const handleOpenFatecDetails = () => {
    openModal(
      <EducationModalContent
        institution={t('about.education.fatec.institution')}
        degree={t('about.education.fatec.degree')}
        period={t('about.education.fatec.period')}
        status={t('about.education.fatec.status')}
        paragraphs={[
          t('about.education.fatec.paragraph1'),
          t('about.education.fatec.paragraph2'),
        ]}
        technologiesTitle={t('about.education.fatec.technologiesTitle')}
        technologies={fatecTechnologies}
      />,
    )
  }

  const handleOpenSenaiDetails = () => {
    openModal(
      <EducationModalContent
        institution={t('about.education.senai.institution')}
        degree={t('about.education.senai.degree')}
        period={t('about.education.senai.period')}
        status={t('about.education.senai.status')}
        paragraphs={[
          t('about.education.senai.paragraph1'),
          t('about.education.senai.paragraph2'),
        ]}
        technologiesTitle={t('about.education.senai.technologiesTitle')}
        technologies={senaiTechnologies}
      />,
    )
  }

  const handleOpenToeicDetails = () => {
    openModal(
      <CertificateModalContent
        title={t('about.certificates.toeic.title')}
        issuer={t('about.certificates.toeic.issuer')}
        date={t('about.certificates.toeic.date')}
        score={t('about.certificates.toeic.score')}
        level={t('about.certificates.toeic.level')}
        description={t('about.certificates.toeic.description')}
        imageUrl="/toeic.jpeg"
        imageAlt={t('about.certificates.toeic.imageAlt')}
        imageCaption={t('about.certificates.toeic.imageCaption')}
      />,
    )
  }

  const { ref, handlers } = useDragScroll<HTMLDivElement>()
  const isDesktop = useIsDesktop()

  return (
    <>
      <Card>
        <SectionHeader
          number="01"
          title={t('about.title')}
          description={t('about.description')}
        />

        <div
          className={clsx(
            'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10',
            'items-start',
          )}
        >
          {/* Left column: Bio, Tech Stack, and Certificates */}
          <div
            className={clsx(
              'lg:col-span-7 flex flex-col gap-8',
              'border-b border-border/40 pb-8 lg:border-b-0 lg:border-r lg:pr-8 lg:pb-0',
            )}
          >
            {/* Avatar and bio paragraphs with text wrap */}
            <div
              className={clsx(
                'flow-root',
                'text-sm sm:text-base text-muted-foreground leading-relaxed text-justify',
              )}
            >
              <RevealBlock delay={DELAY}>
                <div
                  className={clsx(
                    'relative flex h-38 w-38 shrink-0 items-center justify-center',
                    'mx-auto mb-6',
                    'sm:float-left sm:mr-6 sm:mb-3 sm:h-44 sm:w-44',
                    'overflow-hidden rounded-2xl border-2 border-border/80 bg-gradient-to-br from-secondary/80 to-secondary/30',
                    'shadow-sm',
                  )}
                >
                  {/* Fallback mockado */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-primary/5" />
                  <LuUser
                    className={clsx(
                      'h-12 w-12 sm:h-16 sm:w-16',
                      'text-muted-foreground/50 transition-transform duration-300 group-hover:scale-105',
                      imageLoaded && !imageError && 'hidden',
                    )}
                    aria-hidden="true"
                  />

                  {!imageError && (
                    <img
                      ref={(node) => {
                        imgRef.current = node
                        if (node?.complete && node.naturalWidth > 0) {
                          setImageLoaded(true)
                        }
                      }}
                      src="/profile-photo.png"
                      alt={t('hero.title')}
                      onLoad={() => setImageLoaded(true)}
                      onError={() => setImageError(true)}
                      className={clsx(
                        'absolute inset-0 h-full w-full object-cover',
                        'transition-opacity duration-300',
                        imageLoaded ? 'opacity-100' : 'opacity-0',
                      )}
                    />
                  )}
                </div>
              </RevealBlock>

              <ExpandableText
                lines={6}
                lessLabel={t('aria.seeLess')}
                moreLabel={t('aria.seeMore')}
              >
                <p className="mb-3">{t('about.paragraph1')}</p>
                <p className="mb-3">{t('about.paragraph2')}</p>
                <p>{t('about.paragraph3')}</p>
              </ExpandableText>
            </div>

            {/* Tech stack */}
            <RevealBlock delay={DELAY}>
              <div className="flex flex-col gap-3">
                <SectionSubtitle size="sm">
                  {t('about.skillsTitle')}
                </SectionSubtitle>
                <div
                  ref={ref}
                  {...handlers}
                  className={clsx(
                    'flex gap-2.5 items-center p-1',
                    isDesktop ? 'flex-wrap' : 'flex-nonwrap',
                    'overflow-x-auto overscroll-x-contain',
                    'scrollbar-none [&::-webkit-scrollbar]:hidden',
                  )}
                  role="list"
                  aria-label={t('about.skillsTitle')}
                >
                  {techStack.map((tech) => (
                    <TechBadge key={tech.name} icon={tech.icon}>
                      {tech.name}
                    </TechBadge>
                  ))}
                </div>
              </div>
            </RevealBlock>

            {/* Certificates */}
            <RevealBlock delay={DELAY}>
              <div className="flex flex-col gap-3">
                <SectionSubtitle size="sm">
                  {t('about.certificatesTitle')}
                </SectionSubtitle>
                <div className="flex flex-col gap-3">
                  <CertificateCard
                    onClick={handleOpenToeicDetails}
                    title={t('about.certificates.toeic.title')}
                    issuer={t('about.certificates.toeic.issuer')}
                    date={t('about.certificates.toeic.date')}
                    score={t('about.certificates.toeic.score')}
                    level={t('about.certificates.toeic.level')}
                  />
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Right column: Education */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <SectionSubtitle size="sm">
              {t('about.educationTitle')}
            </SectionSubtitle>

            <RevealBlock delay={DELAY}>
              <div className="flex flex-col gap-4">
                <EducationCard
                  onClick={handleOpenFatecDetails}
                  institution={t('about.education.fatec.institution')}
                  degree={t('about.education.fatec.degree')}
                  period={t('about.education.fatec.period')}
                  status={t('about.education.fatec.status')}
                  logoUrl="/logos/fatec-mc-logo.jpeg"
                />
                <EducationCard
                  onClick={handleOpenSenaiDetails}
                  institution={t('about.education.senai.institution')}
                  degree={t('about.education.senai.degree')}
                  period={t('about.education.senai.period')}
                  status={t('about.education.senai.status')}
                />
              </div>
            </RevealBlock>
          </div>
        </div>
      </Card>
    </>
  )
}
