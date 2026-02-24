// app/lib/request-info.ts
import { useMatches } from 'react-router'
import { invariant } from '@epic-web/invariant'
import type { Route } from '../+types/root'

export function useRequestInfo() {
	const maybeRequestInfo = useOptionalRequestInfo()
	invariant(maybeRequestInfo, 'No requestInfo found in root loader. Make sure your root loader returns requestInfo.')

	return maybeRequestInfo
}

export function useOptionalRequestInfo() {
	// Truco definitivo v7: Obtenemos TODO el árbol de rutas activas
	const matches = useMatches()
	
	// La ruta [0] es SIEMPRE tu root.tsx, sin importar cómo Vite le haya puesto el ID v7
	const rootMatch = matches[0]

	// @ts-ignore - Forzamos el tipado porque sabemos que en rootMatch.data viene lo del root.tsx
	const loaderData = rootMatch?.data as Route.ComponentProps['loaderData'] | undefined

	return loaderData?.requestInfo
}
