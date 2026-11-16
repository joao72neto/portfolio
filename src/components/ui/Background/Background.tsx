import { useIsDesktop } from '#/hooks/useIsDesktop'
import LightTunnel from './LightTunnel/LightTunnel'
import Particles from './Particles/Particles'

const Background = ({ theme }: { theme: string }) => {
  const isDark = theme === 'dark'
  const isDesktop = useIsDesktop()

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {isDesktop ? (
        <LightTunnel
          cableColor="#ffffff"
          pulseColor="#ffffff"
          cableCount={56}
          pulseDensity={0.5}
          flowDirection="inward"
          mouseInteraction
          clickSurge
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
        />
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
          clickBurst
          intro
          lightMode={!isDark}
        />
      )}
    </div>
  )
}

export default Background
