// app/lib/color-scheme.server.ts
// Enfoque Epic Stack: cookie simple sin firma, sin dependencia de secretos
import * as cookie from 'cookie'
import { ThemeSchema } from './theme'

const COOKIE_NAME = 'kb-color-scheme'

// Convierte el tipo Theme de Zod a los valores válidos
type ColorScheme = 'light' | 'dark' | 'system'

export function getColorScheme(request: Request): ColorScheme {
	const cookieHeader = request.headers.get('Cookie')
	if (!cookieHeader) return 'system'

	const parsed = cookie.parse(cookieHeader)[COOKIE_NAME]
	const result = ThemeSchema.safeParse(parsed)

	return result.success ? result.data : 'system'
}

export function setColorScheme(colorScheme: ColorScheme) {
	if (colorScheme === 'system') {
		// Borra la cookie
		return cookie.serialize(COOKIE_NAME, '', {
			path: '/',
			maxAge: -1,
		})
	}
	return cookie.serialize(COOKIE_NAME, colorScheme, {
		path: '/',
		sameSite: 'lax',
		httpOnly: false,
		maxAge: 60 * 60 * 24 * 365, // 1 año
	})
}
