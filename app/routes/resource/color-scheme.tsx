// app/routes/resource/color-scheme.tsx
import { data, href, useFetchers } from 'react-router'
import type { Route } from './+types/color-scheme'

import { parseWithZod } from '@conform-to/zod'
import { z } from 'zod'

import { ThemeSchema } from '@/lib/theme'
import { setColorScheme } from '@/lib/color-scheme.server'
import { useOptionalRequestInfo } from '@/lib/request-info'

// Loader vacío para evitar errores en GET
export async function loader() {
	return data(null, { status: 404 })
}

// Action que guarda el tema en la cookie
export async function action({ request }: Route.ActionArgs) {
	const formData = await request.formData()
	const submission = parseWithZod(formData, {
		schema: z.object({
			colorScheme: ThemeSchema,
		}),
	})

	if (submission.status !== 'success') {
		return data(
			{ result: submission.reply() },
			{ status: submission.status === 'error' ? 400 : 200 }
		)
	}

	const { colorScheme } = submission.value
	return data(null, { headers: { 'set-cookie': setColorScheme(colorScheme) } })
}

/**
 * Lee la cookie directamente del browser.
 * Cubre el gap entre:
 *   - El fetcher completando (optimistic mode desaparece)
 *   - El root loader revalidándose (requestInfo se actualiza)
 * Durante ese gap, document.cookie YA tiene el valor correcto
 * porque el browser procesó el Set-Cookie de la respuesta del POST.
 */
function getClientCookie(): 'dark' | 'light' | undefined {
	if (typeof document === 'undefined') return undefined
	const match = document.cookie.match(/(?:^|;\s*)kb-color-scheme=([^;]+)/)
	if (!match || !match[1]) return undefined
	const val = decodeURIComponent(match[1])
	if (val === 'dark' || val === 'light') return val
	return undefined
}

/**
 * Hook principal para obtener el color scheme actual.
 * Prioridad: optimistic > cookie del browser > requestInfo del server > 'light'
 */
export function useColorScheme() {
	const requestInfo = useOptionalRequestInfo()
	const optimisticMode = useOptimisticColorScheme()
	const clientCookie = getClientCookie()

	return optimisticMode ?? clientCookie ?? requestInfo?.userPrefs?.colorScheme ?? 'light'
}

/**
 * Lee el valor optimista del fetcher mientras el submit está en progreso.
 */
export function useOptimisticColorScheme() {
	const fetchers = useFetchers()
	const expectedAction = href('/resource/color-scheme')
	const themeFetcher = fetchers.find((f) => f.formAction === expectedAction)

	if (themeFetcher?.formData) {
		const submission = parseWithZod(themeFetcher.formData, {
			schema: z.object({ colorScheme: ThemeSchema }),
		})
		if (submission.status === 'success') {
			return submission.value.colorScheme
		}
	}

	return undefined
}
