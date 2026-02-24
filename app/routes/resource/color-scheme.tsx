// app/routes/resource/color-scheme.tsx
import { data, href, useFetchers } from 'react-router'
import { parseWithZod } from '@conform-to/zod'
import { z } from 'zod'

// IMPORTANTE: Importamos cada cosa de su archivo respectivo
import { ThemeSchema } from '@/lib/theme'
import { setColorScheme } from '@/lib/color-scheme.server'
import { useHints } from '@/lib/client-hints'
import { useRequestInfo } from '@/lib/request-info' // Asegurate de que esto exista en tu proyecto
import type { Route } from './+types/color-scheme' // O la ruta que te genere tu rr typegen

// 1. SOLUCIÓN AL ERROR DE GET: Un loader vacío
export async function loader() {
	return data(null, { status: 404 })
}

// 2. EL ACTION QUE GUARDA EL TEMA
export async function action({ request }: Route.ActionArgs) {
	const formData = await request.formData()
	const submission = parseWithZod(formData, {
		schema: z.object({
			colorScheme: ThemeSchema, // Usamos el esquema neutral
		}),
	})

	if (submission.status !== 'success') {
		return data(
			{ result: submission.reply() },
			{ status: submission.status === 'error' ? 400 : 200 }
		)
	}

	const { colorScheme } = submission.value

	return data(null, { headers: { 'set-cookie': await setColorScheme(colorScheme) } })
}

// 3. LOS HOOKS (Se mantienen igual)

export function useColorScheme() {
	const hints = useHints()
	const requestInfo = useRequestInfo()
	const optimisticMode = useOptimisticColorScheme()

	if (optimisticMode) {
		return optimisticMode === 'system' ? (hints?.theme ?? 'light') : optimisticMode
	}

	return requestInfo?.userPrefs?.colorScheme ?? hints?.theme ?? 'light'
}

export function useOptimisticColorScheme() {
	const fetchers = useFetchers()
	const themeFetcher = fetchers.find((f) => f.formAction === href('/r/color-scheme'))

	if (themeFetcher?.formData) {
		const submission = parseWithZod(themeFetcher.formData, {
			schema: z.object({ colorScheme: ThemeSchema }),
		})
		if (submission.status === 'success') {
			return submission.value.colorScheme
		}
	}
}
