// CORE
import { data, href, useFetchers } from 'react-router'
import type { Route } from '@/rr/routes/resource/+types/color-scheme'

// UTILS
import { setTheme } from '@/lib/theme.server'
import { ThemeSchema } from "@/lib/theme";
import { useHints } from '@/lib/client-hints'
import { useRequestInfo } from '@/lib/request-info'
import { parseWithZod } from '@conform-to/zod'
import { z } from 'zod'

export async function action({ request }: Route.ActionArgs) {
	const formData = await request.formData()
	const submission = parseWithZod(formData, {
		schema: z.object({
			theme: ThemeSchema,
		}),
	})

	if (submission.status !== 'success') {
		return data(
			{ result: submission.reply() },
			{
				status: submission.status === 'error' ? 400 : 200,
			}
		)
	}

	const { theme } = submission.value

	return data(null, {
		headers: { 'set-cookie': await setTheme(theme) }
	})
}

/**
 * @returns the user's theme preference, or the client hint theme if the user
 * has not set a preference.
 */
export function useColorScheme() {
	const hints = useHints()
	const requestInfo = useRequestInfo()
	const optimisticMode = useOptimisticColorScheme()

	if (optimisticMode) {
		return optimisticMode
	}

	const themePreference = requestInfo.userPrefs.theme ?? 'system'

	if (themePreference === 'system') {
		return hints.theme ?? 'light'
	}

	return themePreference
}

/**
 * If the user's changing their color scheme mode preference, this will return the
 * value it's being changed to.
 */
export function useOptimisticColorScheme() {
	const fetchers = useFetchers()
	const themeFetcher = fetchers.find((f) => f.formAction === href('/resource/color-scheme'))

	if (themeFetcher?.formData) {
		const submission = parseWithZod(themeFetcher.formData, {
			schema: z.object({
				theme: ThemeSchema,
			}),
		})

		if (submission.status === 'success') {
			return submission.value.theme
		}
	}
}
