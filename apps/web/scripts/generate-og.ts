import { Resvg } from '@resvg/resvg-js'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const WIDTH = 1200
const HEIGHT = 630

// sRGB of the .dark tokens in src/styles.css (oklch, hue 264). Keep in sync.
const BG = '#080a0e' // --h-bg
const TEXT = '#f9fafc' // --h-text
const TEXT_MUTED = '#a0a5ae' // --h-text-2
const ACCENT = '#6b9aff' // --h-accent
const ACCENT_DIM = '#427bff' // --h-primary
const ACCENT_SUBTLE = '#192846' // --h-accent-subtle

const DISPLAY = "'Schibsted Grotesk', 'Helvetica Neue', Helvetica, Arial, sans-serif"
const SANS = "'Geist', 'Helvetica Neue', Helvetica, Arial, sans-serif"
const MONO = "'SF Mono', 'Menlo', 'Consolas', monospace"

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glowA" cx="18%" cy="-5%" r="55%" fx="18%" fy="-5%">
      <stop offset="0%" stop-color="${ACCENT_SUBTLE}" stop-opacity="0.9" />
      <stop offset="100%" stop-color="${ACCENT_SUBTLE}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glowB" cx="88%" cy="0%" r="48%" fx="88%" fy="0%">
      <stop offset="0%" stop-color="${ACCENT_SUBTLE}" stop-opacity="0.7" />
      <stop offset="100%" stop-color="${ACCENT_SUBTLE}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glowC" cx="92%" cy="105%" r="55%" fx="92%" fy="105%">
      <stop offset="0%" stop-color="${ACCENT}" stop-opacity="0.18" />
      <stop offset="100%" stop-color="${ACCENT}" stop-opacity="0" />
    </radialGradient>
    <pattern id="grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M 60 0 L 0 0 0 60" fill="none" stroke="${TEXT}" stroke-opacity="0.04" stroke-width="1" />
    </pattern>
    <!-- Same knockout as components/Logo.tsx: the front card cuts a gap out of
         the back card so the overlap stays crisp. -->
    <mask id="logoKnockout" maskUnits="userSpaceOnUse" x="-2" y="-2" width="24" height="24">
      <rect x="-2" y="-2" width="24" height="24" fill="white" />
      <rect x="5.7" y="3.2" width="13.6" height="15.6" rx="4.3" fill="black" />
    </mask>
  </defs>

  <rect width="${WIDTH}" height="${HEIGHT}" fill="${BG}" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grid)" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glowA)" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glowB)" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glowC)" />

  <g transform="translate(96, 108)">
    <g transform="scale(6)">
      <rect x="2" y="2.5" width="11" height="13" rx="3" fill="${ACCENT}" fill-opacity="0.45" mask="url(#logoKnockout)" />
      <rect x="7" y="4.5" width="11" height="13" rx="3" fill="${ACCENT}" />
    </g>
    <text x="144" y="86" font-family="${DISPLAY}" font-size="88" font-weight="800" fill="${TEXT}" letter-spacing="-3">handoff</text>
  </g>

  <g transform="translate(96, 332)">
    <text font-family="${DISPLAY}" font-size="84" font-weight="800" fill="${TEXT}" letter-spacing="-2.5">
      <tspan x="0" dy="0">Your </tspan>
      <tspan font-family="${MONO}" font-size="72" fill="${ACCENT}">.env</tspan>
      <tspan> file,</tspan>
      <tspan x="0" dy="100">but shared.</tspan>
    </text>
  </g>

  <g transform="translate(96, 566)">
    <circle cx="6" cy="-6" r="6" fill="${ACCENT}" />
    <text x="22" y="0" font-family="${SANS}" font-size="24" font-weight="500" fill="${TEXT_MUTED}" letter-spacing="4">ENVIRONMENT VARIABLES FOR TEAMS</text>
  </g>

  <text x="${WIDTH - 96}" y="${HEIGHT - 64}" text-anchor="end" font-family="${MONO}" font-size="22" font-weight="500" fill="${ACCENT_DIM}">gethandoff.dev</text>
</svg>`

const here = dirname(fileURLToPath(import.meta.url))
const outPath = resolve(here, '..', 'public', 'images', 'og-image.png')

await mkdir(dirname(outPath), { recursive: true })

const resvg = new Resvg(svg, {
  background: BG,
  fitTo: { mode: 'width', value: WIDTH },
  font: {
    loadSystemFonts: true,
    defaultFontFamily: 'Helvetica',
  },
})

const png = resvg.render().asPng()
await writeFile(outPath, png)

console.log(`wrote ${outPath} (${png.byteLength} bytes)`)
