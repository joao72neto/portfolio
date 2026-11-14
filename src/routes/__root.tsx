import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { clsx } from 'clsx'
import appCss from '../styles.css?url'
import { ThemeProvider, useTheme } from '#/contexts/ThemeContext'
import { LanguageProvider } from '#/contexts/LanguageContext'
import { ActiveSectionProvider } from '#/contexts/ActiveSectionContext'
import { Header } from '#/components/layout/Header'
import { Footer } from '#/components/layout/Footer'
import { Lightfall } from '#/components/ui/Lightfall'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'João Salvador Neto | Portfolio',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function LightfallBackground() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <Lightfall
        className="h-full w-full"
        lightMode={!isDark}
        colors={isDark ? ['#ffffff'] : ['#424242', '#3E4142']}
        backgroundColor={isDark ? '#94a3b8' : '#cbd5e1'}
        speed={0.3}
        streakCount={2}
        streakWidth={0.8}
        twinkle={0.3}
        backgroundGlow={isDark ? 0.1 : 0}
        headGlow={0.6}
        bloom={isDark ? 0.35 : 0.25}
        mouseInteraction
        holdToWarp
        intro
      />
    </div>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body
        className={clsx(
          'min-h-screen antialiased',
          'bg-background text-foreground',
          'selection:bg-primary selection:text-primary-foreground',
        )}
      >
        <ThemeProvider>
          <LanguageProvider>
            <ActiveSectionProvider>
              <div className="relative min-h-screen">
                <LightfallBackground />
                <div className="relative z-10 flex min-h-screen flex-col">
                  <Header />
                  <main
                    className={clsx(
                      'flex-1 mx-auto w-full max-w-6xl',
                      'px-4 sm:px-6',
                    )}
                  >
                    {children}
                  </main>
                  <Footer />
                </div>
              </div>
            </ActiveSectionProvider>
          </LanguageProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
