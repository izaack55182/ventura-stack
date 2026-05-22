import type { Context } from 'hono'
import { createMiddleware } from 'hono/factory'
import { rateLimiter } from 'hono-rate-limiter'
import type { HonoConfigProps } from 'hono-rate-limiter'
import { IS_PROD } from '../utils/misc'

// Define your rate limit options
// When running tests or running in development, we want to effectively disable
// rate limiting because playwright tests are very fast and we don't want to
// have to wait for the rate limit to reset between tests.
const getMaxMultiple = () => {
	const isPlaywright = typeof process !== 'undefined' && !!process.env.PLAYWRIGHT_TEST_BASE_URL
	return !IS_PROD() || isPlaywright ? 10_000 : 1
}

const maxMultiple = getMaxMultiple()


const rateLimitDefault: HonoConfigProps = {
	windowMs: 60 * 1000, // 1 minute
	limit: 1000 * maxMultiple, // limit each IP to 1000 requests per windowMs
	keyGenerator: (c: Context) => {
		return c.req.header('cf-connecting-ip') ?? c.req.header('x-forwarded-for') ?? 'unknown'
	},
	standardHeaders: true,
}

let strongestRateLimit: ReturnType<typeof rateLimiter>
let strongRateLimit: ReturnType<typeof rateLimiter>
let generalRateLimit: ReturnType<typeof rateLimiter>

// Middleware pour gérer les limitations
export const rateLimitMiddleware = createMiddleware(async (c, next) => {
	const maxMultiple = getMaxMultiple()

	if (!generalRateLimit) {
		generalRateLimit = rateLimiter(rateLimitDefault)
	}

	if (!strongRateLimit) {
		strongRateLimit = rateLimiter({
			...rateLimitDefault,
			limit: 100 * maxMultiple,
		})
	}

	if (!strongestRateLimit) {
		strongestRateLimit = rateLimiter({
			...rateLimitDefault,
			limit: 10 * maxMultiple,
		})
	}
	const path = c.req.url
	const method = c.req.method

	const strongPaths = ['/login', '/signup', '/verify', '/onboarding', '/reset-password',]

	const isStrongPath = strongPaths.some((p) => path.includes(p))

	// For non-GET/HEAD requests, use stricter limits on sensitive paths
	if (method !== 'GET' && method !== 'HEAD') {
		return isStrongPath ? strongestRateLimit(c, next) : strongRateLimit(c, next)
	}

	// the verify route is a special case because it's a GET route that
	// can have a token in the query string
	if (path.includes('/verify')) {
		return strongestRateLimit(c, next)
	}

	// For all other requests, apply general rate limiting
	return generalRateLimit(c, next)
})
