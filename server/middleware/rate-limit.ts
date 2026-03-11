import type { Context } from 'hono'
import { createMiddleware } from 'hono/factory'
import { rateLimiter } from 'hono-rate-limiter'
import { initEnv } from '@/utils/env.server'

type RateLimit = Parameters<typeof rateLimiter>[0]

const getRateLimitConfig = (c: Context) => {
	const env = initEnv(c.env)
	const isPlaywright = typeof process !== 'undefined' && !!process.env.PLAYWRIGHT_TEST_BASE_URL
	const isProd = env.NODE_ENV === 'production'
	const maxMultiple = !isProd || isPlaywright ? 10_000 : 1

	const rateLimitDefault: RateLimit = {
		windowMs: 60 * 1000,
		limit: 1000 * maxMultiple,
		keyGenerator: (c: Context) => c.get('fly-client-ip') ?? c.req.header('cf-connecting-ip'),
		standardHeaders: true,
	}

	return {
		general: rateLimiter(rateLimitDefault),
		strong: rateLimiter({ ...rateLimitDefault, limit: 100 * maxMultiple }),
		strongest: rateLimiter({ ...rateLimitDefault, limit: 10 * maxMultiple }),
	}
}

export const rateLimitMiddleware = createMiddleware(async (c, next) => {
	// ✅ Sin estado global, se crea por request
	const { general, strong, strongest } = getRateLimitConfig(c)

	const path = c.req.url
	const method = c.req.method
	const strongPaths = ['/login', '/signup', '/verify', '/onboarding', '/reset-password']
	const isStrongPath = strongPaths.some((p) => path.includes(p))

	if (method !== 'GET' && method !== 'HEAD') {
		return isStrongPath ? strongest(c, next) : strong(c, next)
	}

	if (path.includes('/verify')) {
		return strongest(c, next)
	}

	return general(c, next)
})