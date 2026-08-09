import { useState } from 'react'
import { Link, useRouter } from '@tanstack/react-router'
import { LogOut, Building2 } from 'lucide-react'
import { useMountEffect } from '#/hooks/useMountEffect'
import { authClient } from '#/lib/auth-client'
import { lockVault } from '#/lib/vault/store'
import { Button } from '#/components/ui/button'
import { Logo } from '#/components/Logo.tsx'
import ThemeToggle from '#/components/ThemeToggle'
import { GitHubLogo } from '#/components/tool-logos'
import { REPO_URL } from '#/lib/site'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '#/components/ui/dropdown-menu'

// Below this the header is always shown, so the reveal near the top of a page
// doesn't fight the scroll direction.
const HEADER_PARK_Y = 120

export default function Header() {
  const router = useRouter()
  const { data: session, isPending } = authClient.useSession()
  const activeOrg = authClient.useActiveOrganization()
  const [hidden, setHidden] = useState(false)

  useMountEffect(() => {
    let lastY = window.scrollY

    const onScroll = () => {
      const y = window.scrollY
      // ponytail: ignore sub-pixel and rubber-band jitter, no rAF throttle needed
      if (Math.abs(y - lastY) < 6) return
      setHidden(y > lastY && y > HEADER_PARK_Y)
      lastY = y
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  })

  async function onSignOut() {
    lockVault()
    await authClient.signOut()
    router.navigate({ to: '/' })
  }

  return (
    <header
      className="pointer-events-none sticky top-0 z-50 px-4 pt-4 transition-transform duration-300 ease-out motion-reduce:transition-none"
      style={{ transform: hidden ? 'translateY(-110%)' : undefined }}
    >
      <nav className="pointer-events-auto page-wrap flex items-center gap-2 pl-4 sm:gap-4 sm:pl-5 rounded-full border border-[color-mix(in_oklch,var(--h-border)_70%,transparent)] bg-[color-mix(in_oklch,var(--h-surface)_78%,transparent)] py-2 pr-2 shadow-[0_12px_32px_-16px_oklch(0.35_0.1_264_/_0.28)] backdrop-blur-2xl">
        {/* Mark-only below sm: the wordmark is what pushes the pill to overflow. */}
        <Link to="/" className="pointer-events-auto shrink-0">
          <Logo showWordmark={false} className="sm:hidden" />
          <Logo className="hidden sm:flex" />
        </Link>

        <div className="ml-auto flex items-center gap-1">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/docs/$" params={{ _splat: 'introduction' }}>
              Docs
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/pricing">Pricing</Link>
          </Button>

          <span
            aria-hidden="true"
            className="mx-1.5 hidden h-4 w-px bg-[var(--h-border)] sm:block"
          />

          <Button
            variant="outline"
            size="sm"
            asChild
            className="hidden rounded-full sm:inline-flex"
          >
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              <GitHubLogo className="size-3.5" />
              Star
            </a>
          </Button>
          <ThemeToggle />

          <span
            aria-hidden="true"
            className="mx-1.5 hidden h-4 w-px bg-[var(--h-border)] sm:block"
          />

          {isPending ? (
            <div className="h-8 w-20 animate-pulse rounded-full bg-[var(--h-accent-subtle)]" />
          ) : session?.user ? (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/dashboard">Dashboard</Link>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--h-accent-subtle)] transition-opacity hover:opacity-80 focus-visible:ring-[3px] focus-visible:ring-ring/50 outline-none"
                  >
                    <span className="text-xs font-medium text-[var(--h-text)]">
                      {session.user.name?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col gap-0.5">
                      <p className="text-sm font-medium">{session.user.name}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {session.user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  {activeOrg.data && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuLabel className="font-normal">
                        <div className="flex items-center gap-2">
                          <Building2 className="size-3.5 text-muted-foreground" />
                          <span className="text-xs truncate">
                            {activeOrg.data.name}
                          </span>
                        </div>
                      </DropdownMenuLabel>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onSignOut}>
                    <LogOut className="size-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <Button size="sm" asChild>
              <Link to="/sign-in" search={{}}>
                Get started
              </Link>
            </Button>
          )}
        </div>
      </nav>
    </header>
  )
}
