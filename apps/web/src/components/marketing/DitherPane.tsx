import { useState } from 'react'
import { Shader, Dither, FlowingGradient } from 'shaders/react'
import { useMountEffect } from '#/hooks/useMountEffect'

/**
 * Dithered shader pane used for the paid tier's card. A flowing grayscale
 * gradient drives the luminance; Dither renders it as a two-tone brand-blue
 * pixel pattern that follows the light/dark theme.
 */

const PALETTES = {
  light: { base: '#2563eb', accent: '#93c5fd' },
  dark: { base: '#0b1020', accent: '#3b82f6' },
} as const

export function DitherPane({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [dark, setDark] = useState(false)

  useMountEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)

    const root = document.documentElement
    const updateTheme = () => setDark(root.classList.contains('dark'))
    updateTheme()
    const observer = new MutationObserver(updateTheme)
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })

    requestAnimationFrame(() => setReady(true))
    return () => {
      mq.removeEventListener('change', handler)
      observer.disconnect()
    }
  })

  const palette = dark ? PALETTES.dark : PALETTES.light

  return (
    <div className="relative overflow-hidden bg-[#2563eb] dark:bg-[#0b1020]">
      <div
        className="absolute inset-0 transition-opacity duration-1000 ease-out"
        style={{ opacity: ready ? 1 : 0 }}
        aria-hidden="true"
      >
        <Shader className="h-full w-full">
          <Dither
            pattern="bayer8"
            pixelSize={3}
            colorMode="custom"
            colorA={palette.base}
            colorB={palette.accent}
          >
            {/* Grayscale gradient: only its luminance matters, Dither supplies the color */}
            <FlowingGradient
              colorA="#000000"
              colorB="#4d4d4d"
              colorC="#999999"
              colorD="#ffffff"
              speed={reducedMotion ? 0 : 0.45}
            />
          </Dither>
        </Shader>
        {/* Top-heavy scrim: near-solid behind the copy, fading so the dither shows below */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.49_0.24_264/0.92)_0%,oklch(0.49_0.24_264/0.75)_40%,oklch(0.49_0.24_264/0.35)_70%,transparent_100%)] dark:bg-[linear-gradient(180deg,oklch(0.18_0.08_264/0.92)_0%,oklch(0.18_0.08_264/0.75)_40%,oklch(0.18_0.08_264/0.35)_70%,transparent_100%)]" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  )
}
