// CORE
import * as fs from 'node:fs'
import { createHonoServer } from 'react-router-hono-server/bun'
import { Hono } from 'hono/quick'

// UTILS
// import { compress } from 'hono/compress' // IMPORTANT: This middleware is not compatible with Hono's bun adapter. - https://hono.dev/docs/middleware/builtin/compress
import { serveStatic } from 'hono/bun'
import { poweredBy } from 'hono/powered-by'
import { createMiddleware } from 'hono/factory'
import { getLoadContext } from './context'
import { IS_PROD, ALLOW_INDEXING, IS_DEV } from './utils/misc.ts'

import { epicLogger } from './middleware/epic-logger.ts'
import { removeTrailingSlash } from './middleware/remove-trailing-slash.ts'
import { secureHeadersMiddleware } from './middleware/secure-headers.ts'
import { rateLimitMiddleware } from './middleware/rate-limit.ts'

export default await createHonoServer({
	app: new Hono(),
	defaultLogger: false,
	getLoadContext,
	configure: (server) => {
		server.use('*', epicLogger())

		// Handle no ending slashes (SEO)
		server.use(removeTrailingSlash)


		// Ensure HTTPS only (X-Forwarded-Proto comes from Fly)
		server.use('*', async (c, next) => {
			if (c.req.method !== 'GET') return await next()

			const proto = c.req.header('X-Forwarded-Proto')
			const host = c.req.header('X-Forwarded-Host') || c.req.header('Host')
			if (proto === 'http') {
				const secureUrl = `https://${host}${c.req.url}`
				return c.redirect(secureUrl, 301)
			}
			await next()
		})

		server.use('*', secureHeadersMiddleware)
		server.use('*', rateLimitMiddleware)
		server.use('*', poweredBy({ serverName: 'TEDI' }))

		// Static file serving middleware for production
		if (!IS_DEV) {
			// Serve immutable assets (cached for a year)
			server.use('/assets/*', serveStatic({ root: './build/client' }))
			// Other static files (cached for an hour)
			server.use('/build/*', serveStatic({ root: './' }))
			server.use('/favicons/*', serveStatic({ root: './build/client' }))
			server.use('/images/*', serveStatic({ root: './build/client' }))
		}

		// Return 404 for missing images/favicons
		// if we made it past the static for these, then we're missing something.
		// So we'll just send a 404 and won't bother calling other middleware.
		server.on('GET', ['/favicons/*', '/images/*'], (c) => {
			return c.text('Not found', 404)
		})

		// No indexing if configured
		if (!ALLOW_INDEXING) {
			server.use(
				createMiddleware(async (c, next) => {
					c.set('X-Robots-Tag', 'noindex, nofollow')
					await next()
				})
			)
		}

		// Handle HTTPS redirection (for production)
		server.use('*', async (c, next) => {
			if (c.req.method !== 'GET') return await next()

			const proto = c.req.header('X-Forwarded-Proto')
			const host = c.req.header('X-Forwarded-Host') || c.req.header('host') || ''

			if (proto === 'http') {
				c.header('X-Forwarded-Proto', 'https')
				return c.redirect(`https://${host}${c.req.path}${c.req.query}`)
			}

			await next()
		})

		// Health check endpoint
		server.get('/r/healthcheck', (c) => {
			return c.json(
				{
					status: 'ok',
					timestamp: new Date().toISOString(),
					uptime: process.uptime(),
				},
				200
			)
		})
	},
})
