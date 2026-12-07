import { useState, useEffect } from 'react'
import { clsx } from 'clsx'
import { useIsDesktop } from '#/hooks/useIsDesktop'
import { useActiveSection } from '#/contexts/ActiveSectionContext'
import LightTunnel from './LightTunnel/LightTunnel'
import Particles from './Particles/Particles'

const CROSSFADE_MS = 700

const Background = ({ theme }: { theme: string }) => {
  const isDark = theme === 'dark'
  const isDesktop = useIsDesktop()
  const { activeSection } = useActiveSection()
  const isHero = activeSection === 'hero'

  const [isLightTunnelPaused, setIsLightTunnelPaused] = useState(!isHero)
  const [isParticlesPaused, setIsParticlesPaused] = useState(isHero)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined

    if (isHero) {
      setIsLightTunnelPaused(false)
      timer = setTimeout(() => {
        setIsParticlesPaused(true)
      }, CROSSFADE_MS)
    } else {
      setIsParticlesPaused(false)
      timer = setTimeout(() => {
        setIsLightTunnelPaused(true)
      }, CROSSFADE_MS)
    }

    return () => {
      clearTimeout(timer)
    }
  }, [isHero])

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {isDesktop ? (
        <>
          {/* LightTunnel for Hero section */}
          <div
            className={clsx(
              'absolute inset-0',
              'transition-opacity duration-700 ease-in-out',
              isHero ? 'opacity-100' : 'opacity-0 pointer-events-none',
            )}
          >
            <LightTunnel
              cableColor="#ffffff"
              pulseColor="#ffffff"
              cableCount={56}
              pulseDensity={0.5}
              flowDirection="inward"
              mouseInteraction
              tunnelColor="#ffffff"
              tunnelOpacity={0}
              speed={0.1}
              pulseSpeed={2}
              pulseLength={0.28}
              pulseBlend={0.6}
              pulseWidth={1}
              thickness={isDark ? 0.35 : 0.01}
              rimWidth={0.15}
              waviness={0.3}
              sway={0.5}
              bend={0.4}
              glow={1}
              size={1}
              fadeNear={0.5}
              fadeFar={2}
              brightness={1}
              colorVariance
              grain={false}
              mouseStrength={0.1}
              intro
              lightMode={!isDark}
              paused={isLightTunnelPaused}
            />
          </div>

          {/* Particles for other desktop sections */}
          <div
            className={clsx(
              'absolute inset-0',
              'transition-opacity duration-700 ease-in-out',
              !isHero ? 'opacity-100' : 'opacity-0 pointer-events-none',
            )}
          >
            <Particles
              particleColors={['#ffffff', '#ffffff', '#ffffff']}
              particleCount={200}
              particleSpread={10}
              speed={0.1}
              particleBaseSize={100}
              glow={0.5}
              twinkle={0.3}
              moveParticlesOnHover={false}
              hoverEffect="parallax"
              sizeRandomness={1}
              shape="circle"
              depthOfField={0}
              connections={false}
              connectionDistance={110}
              particleHoverFactor={1}
              hoverRadius={140}
              drift="none"
              driftSpeed={1}
              alphaParticles={false}
              disableRotation={false}
              cameraDistance={20}
              variation={isDark ? 0 : 3}
              opacity={1}
              intro
              lightMode={!isDark}
              paused={isParticlesPaused}
            />
          </div>
        </>
      ) : (
        <Particles
          particleColors={['#ffffff', '#ffffff', '#ffffff']}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          glow={0.5}
          twinkle={0.3}
          moveParticlesOnHover
          hoverEffect="parallax"
          sizeRandomness={1}
          shape="circle"
          depthOfField={0}
          connections={false}
          connectionDistance={110}
          particleHoverFactor={1}
          hoverRadius={140}
          drift="none"
          driftSpeed={1}
          alphaParticles={false}
          disableRotation={false}
          cameraDistance={20}
          variation={isDark ? 0 : 3}
          opacity={1}
          intro
          lightMode={!isDark}
          paused={false}
        />
      )}
    </div>
  )
}

export default Background
