import { Link } from '@tanstack/react-router'
import { Logo } from '#/components/Logo.tsx'
import { GitHubLogo, NpmLogo } from '#/components/tool-logos'
import { NPM_URL, REPO_SLUG, REPO_URL } from '#/lib/site'

const linkClass =
  'text-sm text-[var(--h-text-2)] transition-colors hover:text-[var(--h-text)]'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--h-border)] px-4 pt-16 pb-10 sm:pt-20">
      <div className="page-wrap">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Link to="/">
              <Logo />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--h-text-2)]">
              End-to-end encrypted environment variables for your whole team.
              Push, pull, and share secrets without leaving the terminal.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--h-text)]">
              Product
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link to="/pricing" className={linkClass}>
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  to="/docs/$"
                  params={{ _splat: 'cli/overview' }}
                  className={linkClass}
                >
                  CLI
                </Link>
              </li>
              <li>
                <Link
                  to="/docs/$"
                  params={{ _splat: 'ci-cd/overview' }}
                  className={linkClass}
                >
                  CI/CD
                </Link>
              </li>
              <li>
                <Link to="/sign-in" search={{}} className={linkClass}>
                  Sign in
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--h-text)]">
              Resources
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  to="/docs/$"
                  params={{ _splat: 'introduction' }}
                  className={linkClass}
                >
                  Docs
                </Link>
              </li>
              <li>
                <Link
                  to="/docs/$"
                  params={{ _splat: 'getting-started/installation' }}
                  className={linkClass}
                >
                  Installation
                </Link>
              </li>
              <li>
                <Link
                  to="/docs/$"
                  params={{ _splat: 'security/model' }}
                  className={linkClass}
                >
                  Security model
                </Link>
              </li>
              <li>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={`${linkClass} inline-flex items-center gap-1.5`}
                >
                  <GitHubLogo className="size-3.5" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={NPM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={`${linkClass} inline-flex items-center gap-1.5`}
                >
                  <NpmLogo className="w-5" />
                  npm
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--h-text)]">
              Company
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link to="/about" className={linkClass}>
                  About
                </Link>
              </li>
              <li>
                <Link to="/security" className={linkClass}>
                  Security
                </Link>
              </li>
              <li>
                <Link to="/sign-in" search={{}} className={linkClass}>
                  Sign in
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 border-t border-[var(--h-border)] pt-8 sm:flex-row sm:justify-between">
          <div className="flex flex-col items-center gap-x-5 gap-y-2 sm:flex-row">
            <p className="text-sm text-[var(--h-text-2)]">
              &copy; {year} Handoff
            </p>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[var(--h-text-2)] transition-colors hover:text-[var(--h-text)]"
            >
              <GitHubLogo className="size-4" />
              <span className="font-mono">{REPO_SLUG}</span>
            </a>
          </div>
          <a
            href="https://github.com/hollissoftware"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-[var(--h-text-2)] transition-colors hover:text-[var(--h-text)]"
          >
            The Hollis Software Co.
          </a>
        </div>
      </div>
    </footer>
  )
}
