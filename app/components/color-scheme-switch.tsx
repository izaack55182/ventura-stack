import { useFetcher } from 'react-router'
import { useColorScheme } from '@/routes/resource/color-scheme'
import { Button } from './ui/button'
import { Icon } from './ui/icon'

export function ColorSchemeSwitch() {
	const fetcher = useFetcher()
	const colorScheme = useColorScheme()
	const isDark = colorScheme === 'dark'

	const handleClick = () => {
		const newScheme = isDark ? 'light' : 'dark'

		// Solo enviamos el fetcher — React se encarga de actualizar <html className>
		// vía Document → colorScheme prop → useColorScheme() → optimistic/cookie/server
		fetcher.submit(
			{ colorScheme: newScheme },
			{
				action: '/resource/color-scheme',
				method: 'POST',
			}
		)
	}

	return (
		<Button
			variant="ghost"
			size="icon"
			className="rounded-full"
			onClick={handleClick}
		>
			{isDark ? (
				<Icon name="sun" className="h-5 w-5" />
			) : (
				<Icon name="moon" className="h-5 w-5" />
			)}
			<span className="sr-only">Toggle theme</span>
		</Button>
	)
}
