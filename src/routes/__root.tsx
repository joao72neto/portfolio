import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { clsx } from 'clsx'
import appCss from '../styles.css?url'
import { ThemeProvider, useTheme } from '#/contexts/ThemeContext'
import { LanguageProvider } from '#/contexts/LanguageContext'
import { ActiveSectionProvider } from '#/contexts/ActiveSectionContext'
import { Header } from '#/components/layout/Header'
import { Footer } from '#/components/layout/Footer'

import Background from '#/components/ui/Background/Background'
import { ModalProvider } from '#/contexts/ModalContext'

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
      { rel: 'icon', type: 'image/png', href: '/favicon.png?v=1' },
    ],
  }),
  shellComponent: RootDocument,
})

const AnimatedBackground = () => {
  const { resolvedTheme } = useTheme()
  return <Background theme={resolvedTheme} />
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
              <ModalProvider>
                <div className="relative min-h-screen">
                  <AnimatedBackground />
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
              </ModalProvider>
            </ActiveSectionProvider>
          </LanguageProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
