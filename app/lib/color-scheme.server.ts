// app/lib/color-scheme.server.ts
import * as cookie from 'cookie'
import { ThemeSchema, type Theme } from './theme'

const COOKIE_NAME = 'kb-color-scheme'

export function getColorScheme(request: Request): Theme {
	const cookieHeader = request.headers.get('Cookie')
	if (!cookieHeader) return 'light'

	const parsed = cookie.parse(cookieHeader)[COOKIE_NAME]
	const result = ThemeSchema.safeParse(parsed)

	return result.success ? result.data : 'light'
}

export function setColorScheme(colorScheme: Theme): string {
	return cookie.serialize(COOKIE_NAME, colorScheme, {
		path: '/',
		sameSite: 'lax',
		httpOnly: false,
		maxAge: 60 * 60 * 24 * 365, // 1 año
	})
}
