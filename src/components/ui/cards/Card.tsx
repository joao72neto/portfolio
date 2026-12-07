import { clsx } from 'clsx'
import { BorderGlow } from '#/components/ui/cards/BorderGlow/BorderGlow'
import { useTheme } from '#/contexts/ThemeContext'
import { useIsDesktop } from '#/hooks/useIsDesktop'

interface CardProps {
  children: React.ReactNode
  className?: string
  variant?: 'section' | 'item'
  interactive?: boolean
  onClick?: () => void
}

export function Card({
  children,
  className,
  variant = 'section',
  interactive = false,
  onClick,
}: CardProps) {
  const { resolvedTheme } = useTheme()
  const isClickable = Boolean(onClick)
  const isDesktop = useIsDesktop()

  const accessibilityProps = {
    onClick,
    role: isClickable ? ('button' as const) : undefined,
    tabIndex: isClickable ? 0 : undefined,
    onKeyDown: isClickable
      ? (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onClick?.()
          }
        }
      : undefined,
  }

  const clickableClasses =
    isClickable &&
    'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'

  if (isDesktop && interactive) {
    return (
      <BorderGlow
        {...accessibilityProps}
        edgeSensitivity={30}
        glowColor="40 80 80"
        backgroundColor={resolvedTheme === 'light' ? '#ffffff' : '#111112'}
        borderRadius={12}
        glowRadius={40}
        glowIntensity={1}
        coneSpread={25}
        animated={false}
        colors={['#c084fc', '#f472b6', '#38bdf8']}
        className={clsx(
          variant === 'section' ? 'p-6 sm:p-8 md:p-12' : 'p-6',
          clickableClasses,
          className,
        )}
      >
        {children}
      </BorderGlow>
    )
  }

  return (
    <div
      {...accessibilityProps}
      className={clsx(
        variant === 'section' && [
          'rounded-2xl border border-border/50 bg-card',
          'p-6 sm:p-8 md:p-12',
          'shadow-sm transition-colors',
        ],
        variant === 'item' && [
          'p-6 rounded-xl',
          'border border-border/50 dark:border-white/[0.08]',
          'bg-linear-to-br from-white/50 to-white/15',
          'dark:from-white/[0.03] dark:to-white/[0.01]',
          'shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4),0_1px_8px_-4px_rgba(0,0,0,0.05)]',
          'dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_2px_10px_-4px_rgba(0,0,0,0.25)]',
        ],
        clickableClasses,
        className,
      )}
    >
      {children}
    </div>
  )
}

export default Card
