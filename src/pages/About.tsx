import Card from '#/components/ui/Card'
import SectionHeader from '#/components/ui/SectionHeader'
import { useLanguage } from '#/contexts/LanguageContext'
import { FaReact } from 'react-icons/fa'
import { RiTailwindCssFill } from 'react-icons/ri'
import { BiLogoTypescript } from 'react-icons/bi'
import clsx from 'clsx'

const About = () => {
  const { t } = useLanguage()

  return (
    <Card>
      <SectionHeader number="01" title={t('about.title')} />

      <div className="flex items-start gap-6">
        <div className="flex flex-col flex-2 gap-12 border-r border-r-border pr-6">
          <div className="flex gap-4 items-start">
            <div className="rounded-full bg-gray-600 p-25"></div>
            <div className="flex flex-col gap-3 text-justify">
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nemo
                vel obcaecati sint temporibus non modi recusandae placeat error,
                esse delectus! Quas voluptatibus iste repellendus magni
                architecto, optio at aliquam nihil.
              </p>

              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Saepe,
                dignissimos. Ea, nesciunt repudiandae ab, reprehenderit
                cupiditate maiores cumque ipsum repellendus minima mollitia
                beatae earum explicabo. Ipsum quas non error eos?
              </p>

              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel
                rerum, et consectetur quod accusantium expedita. Ipsam, ipsa
                libero? Repudiandae nostrum exercitationem tenetur obcaecati
                illo aut minus blanditiis sequi ipsam aliquid.
              </p>
            </div>
          </div>

          <div className="flex gap-2 items-center">
            <Label icon={<FaReact />}>React</Label>
            <Label icon={<RiTailwindCssFill />}>Tailwind</Label>
            <Label icon={<BiLogoTypescript />}>TypeScript</Label>
          </div>

          <div className="flex flex-col gap-2">
            <SectionSubtitle size="md">Certificados</SectionSubtitle>

            <div>
              <p>TOEIC</p>
              <p>920/990 | 2026 | CERF B2</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 flex-1">
          <SectionSubtitle>Education</SectionSubtitle>

          <EducationCard>
            <EducationCardTitle>Fatec Mogi das Cruzes</EducationCardTitle>
            <p>System Analisys and development</p>
            <p>02/2022 - 07/2026</p>
          </EducationCard>

          <EducationCard>
            <EducationCardTitle>SENAI</EducationCardTitle>
            <p>System Analisys and development</p>
            <p>2021 - 2022</p>
          </EducationCard>
        </div>
      </div>
    </Card>
  )
}

export default About

const EducationCard = ({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) => {
  return (
    <div
      className={clsx(
        'rounded-2xl p-4 bg-secondary border ',
        'hover:border-cyan-200/20 transition-colors cursor-pointer hover:scale-102',
        className,
      )}
    >
      {children}
    </div>
  )
}

const EducationCardTitle = ({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) => {
  return (
    <h3
      className={clsx(
        'font-bold text-xl pb-2 border-b border-border',
        className,
      )}
    >
      {children}
    </h3>
  )
}

const SectionSubtitle = ({
  children,
  size = 'lg',
  className,
}: {
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) => {
  const sizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  }

  return (
    <h2 className={clsx('font-bold', sizes[size], className)}>{children}</h2>
  )
}

const Label = ({
  children,
  icon,
  className,
}: {
  children: React.ReactNode
  icon?: React.ReactElement
  className?: string
}) => {
  return (
    <span
      className={clsx(
        'inline-block py-2 px-3 rounded-xl bg-secondary/90 border-transparent border ',
        'hover:border-cyan-200/20 transition-colors cursor-pointer hover:scale-102',
        'min-w-22',
        className,
      )}
    >
      <div className="flex items-center gap-2 justify-center">
        {icon}
        {children}
      </div>
    </span>
  )
}
