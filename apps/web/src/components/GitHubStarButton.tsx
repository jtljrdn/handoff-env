import { Button } from '#/components/ui/button'
import { GitHubLogo } from '#/components/tool-logos'
import { cn } from '#/lib/utils.ts'
import { REPO_SLUG, REPO_URL } from '#/lib/site'

const starFormat = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

interface GitHubStarButtonProps {
  // Resolved server-side in the root loader so the count ships with the HTML
  // and the nav never reflows. Null when GitHub is unreachable.
  stars: number | null
  className?: string
}

export default function GitHubStarButton({
  stars,
  className,
}: GitHubStarButtonProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      asChild
      className={cn('rounded-full', className)}
    >
      <a
        href={REPO_URL}
        target="_blank"
        rel="noreferrer"
        aria-label={
          stars === null
            ? `Star ${REPO_SLUG} on GitHub`
            : `Star ${REPO_SLUG} on GitHub, ${stars} stars`
        }
      >
        <GitHubLogo className="size-3.5" />
        Star
        {stars !== null && (
          <>
            <span
              aria-hidden="true"
              className="ml-0.5 h-3.5 w-px bg-[var(--h-border-strong)]"
            />
            <span className="tabular-nums text-[var(--h-text-2)]">
              {starFormat.format(stars)}
            </span>
          </>
        )}
      </a>
    </Button>
  )
}
