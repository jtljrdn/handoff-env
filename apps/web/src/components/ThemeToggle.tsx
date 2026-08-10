import { useRef, useState } from 'react'
import { Monitor, Moon, Sun } from 'lucide-react'
import { useMountEffect } from '#/hooks/useMountEffect'
import { Button } from '#/components/ui/button'
import { cn } from '#/lib/utils.ts'

type ThemeMode = 'light' | 'dark' | 'auto'

const MODES = [
  { mode: 'light', Icon: Sun, next: 'dark', label: 'Light' },
  { mode: 'dark', Icon: Moon, next: 'auto', label: 'Dark' },
  { mode: 'auto', Icon: Monitor, next: 'light', label: 'System' },
] as const satisfies ReadonlyArray<{
  mode: ThemeMode
  Icon: typeof Sun
  next: ThemeMode
  label: string
}>

// ponytail: default must match THEME_INIT_SCRIPT in __root.tsx or the theme flips on mount
function getInitialMode(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light'
  }

  const stored = window.localStorage.getItem('theme')
  if (stored === 'light' || stored === 'dark' || stored === 'auto') {
    return stored
  }

  return 'light'
}

function applyThemeMode(mode: ThemeMode) {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const resolved = mode === 'auto' ? (prefersDark ? 'dark' : 'light') : mode

  document.documentElement.classList.remove('light', 'dark')
  document.documentElement.classList.add(resolved)

  if (mode === 'auto') {
    document.documentElement.removeAttribute('data-theme')
  } else {
    document.documentElement.setAttribute('data-theme', mode)
  }

  document.documentElement.style.colorScheme = resolved
}

export default function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>('light')
  const modeRef = useRef(mode)
  modeRef.current = mode

  useMountEffect(() => {
    const initialMode = getInitialMode()
    setMode(initialMode)
    modeRef.current = initialMode
    applyThemeMode(initialMode)

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (modeRef.current === 'auto') {
        applyThemeMode('auto')
      }
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  })

  const current = MODES.find((m) => m.mode === mode) ?? MODES[0]

  function toggleMode() {
    // Read from the ref, not `current`: rapid clicks batch into one render and
    // would otherwise all resolve against the same stale mode.
    const next = (MODES.find((m) => m.mode === modeRef.current) ?? MODES[0]).next
    modeRef.current = next
    setMode(next)
    applyThemeMode(next)
    window.localStorage.setItem('theme', next)
  }

  const nextLabel = MODES.find((m) => m.mode === current.next)!.label
  const label = `Theme: ${current.label.toLowerCase()}. Switch to ${nextLabel.toLowerCase()}.`

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      onClick={toggleMode}
      aria-label={label}
      title={label}
      className="relative rounded-full text-[var(--h-text-2)]"
    >
      {MODES.map(({ mode: candidate, Icon }) => (
        <Icon
          key={candidate}
          className={cn(
            'absolute transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none',
            candidate === mode
              ? 'rotate-0 scale-100 opacity-100'
              : '-rotate-90 scale-50 opacity-0',
          )}
        />
      ))}
    </Button>
  )
}
