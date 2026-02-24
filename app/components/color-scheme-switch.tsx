import { useFetcher } from 'react-router'
import { useColorScheme, useOptimisticColorScheme } from '@/routes/resource/color-scheme'
import { AnimatedThemeToggler } from './ui/animated-theme-toggler'

export function ColorSchemeSwitch() {
	const fetcher = useFetcher()

	const colorScheme = useColorScheme()
	const optimisticMode = useOptimisticColorScheme()

	const mode = optimisticMode ?? colorScheme
	const isDark = mode === 'dark'

	const handleToggle = (newIsDark: boolean) => {
		fetcher.submit(
			{ colorScheme: newIsDark ? 'dark' : 'light' },
			{
				action: '/resource/color-scheme',
				method: 'POST',
			}
		)
	}

	return (
		<div className="flex items-center justify-center">
			<AnimatedThemeToggler isDark={isDark} onToggle={handleToggle} />
		</div>
	)
}
