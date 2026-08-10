import { createServerFn } from '@tanstack/react-start'
import { REPO_SLUG } from '#/lib/site'
import { logger, errCtx } from '#/lib/logger'

// The unauthenticated GitHub API allows 60 requests/hour per IP, and every
// visitor shares this server's IP, so the count is cached process-wide.
const CACHE_TTL_MS = 60 * 60 * 1000

let cached: { stars: number | null; fetchedAt: number } | null = null

function readStarCount(data: unknown): number | null {
  if (
    typeof data === 'object' &&
    data !== null &&
    'stargazers_count' in data &&
    typeof data.stargazers_count === 'number'
  ) {
    return data.stargazers_count
  }

  return null
}

export const getRepoStarsFn = createServerFn({ method: 'GET' }).handler(
  async (): Promise<number | null> => {
    if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
      return cached.stars
    }

    try {
      const response = await fetch(
        `https://api.github.com/repos/${REPO_SLUG}`,
        {
          headers: { Accept: 'application/vnd.github+json' },
          signal: AbortSignal.timeout(3000),
        },
      )

      if (!response.ok) {
        throw new Error(`GitHub responded ${response.status}`)
      }

      const stars = readStarCount(await response.json())
      cached = { stars, fetchedAt: Date.now() }
      return stars
    } catch (error) {
      logger.warn('Failed to fetch GitHub star count', errCtx(error))
      // Cache the miss too, so a rate limit doesn't retry on every render.
      cached = { stars: cached?.stars ?? null, fetchedAt: Date.now() }
      return cached.stars
    }
  },
)
