import { createCookie } from 'react-router'
import { ThemeSchema } from './theme'
import { getServerEnv } from './env.server'

// 1. Función para obtener la cookie con el secreto actualizado
function getThemeCookie() {
	return createCookie('kb-color-scheme', {
		path: '/',
		sameSite: 'lax',
		httpOnly: false,
		maxAge: 60 * 60 * 24 * 365, // 1 año — cookie persistente, no de sesión
		secrets: [getServerEnv().COOKIE_SECRET],
	})
}

export async function getColorScheme(request: Request) {
	// 2. Extraemos el string crudo guardado en la cookie (ej: "dark")
	const cookieString = request.headers.get('Cookie')
	const rawValue = await getThemeCookie().parse(cookieString)

	// 3. Usamos Zod NOSOTROS MISMOS para validarlo a la fuerza. 
	// Si alguien manipuló la cookie y le puso "amarillo", safeParse lo botará y 
	// usará el default ("system") configurado en ThemeSchema.
	const result = ThemeSchema.safeParse(rawValue)

	return result.success ? result.data : 'system'
}

export async function setColorScheme(colorScheme: string) {
	// 4. Serializamos el valor directo a la cookie
	return await getThemeCookie().serialize(colorScheme)
}
