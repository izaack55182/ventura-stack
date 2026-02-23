import {
	isRouteErrorResponse,
	Links,
	Meta,
	type MetaFunction,
	Outlet,
	Scripts,
	ScrollRestoration,
	useRouteLoaderData,
} from 'react-router'
import { ClientHintCheck, getHints } from '@/lib/client-hints'
import { type Theme, ThemeSchema } from '@/lib/theme'
import { getTheme, setTheme } from '@/lib/theme.server'
// Assets e imports de estilos
import type { Route } from './+types/root'
import fontStyleSheetUrl from './styles/font.css?url'
import tailwindStyleSheetUrl from './styles/tailwind.css?url'

import appleTouchIconAssetUrl from '/favicons/apple-touch-icon.png?url'
import faviconAssetUrl from '/favicons/favicon.png'

export const meta: MetaFunction<typeof loader> = ({ data }) => {
	const theme = data?.theme ?? 'light'
	return [
		{ title: 'Codenity Stack' },
		{
			name: 'description',
			content:
				'The most advanced full-stack web development framework built with React Router, Bun, and Hono.',
		},
		{
			name: 'keywords',
			content: 'react, react-router, bun, hono, cloudflare, fullstack, precision-engineering',
		},
		{ name: 'author', content: 'Codenity Team' },
		{ name: 'theme-color', content: theme === 'dark' ? '#09090b' : '#ffffff' },
		// Open Graph
		{ property: 'og:type', content: 'website' },
		{ property: 'og:site_name', content: 'Codenity Stack' },
		{ property: 'og:image', content: 'https://codenity-stack.pages.dev/social-preview.png' },
		// Twitter
		{ name: 'twitter:card', content: 'summary_large_image' },
		{ name: 'twitter:site', content: '@codenity' },
		{ name: 'twitter:image', content: 'https://codenity-stack.pages.dev/social-preview.png' },
	]
}

export const links: Route.LinksFunction = () => {
	return [
		{ rel: 'preconnect', href: 'https://fonts.googleapis.com' },
		{ rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' as const },

		{ rel: 'icon', href: '/favicons/favicon.ico', sizes: '48x48' },
		{ rel: 'icon', href: '/favicons/favicon.ico', sizes: '48x48' },
		{
			rel: 'preload',
			href: '/fonts/jakarta/PlusJakartaText-Regular.otf',
			as: 'font',
			type: 'font/otf',
			crossOrigin: 'anonymous' as const,
		},

		{ rel: 'apple-touch-icon', href: appleTouchIconAssetUrl },
		{ rel: 'manifest', href: '/site.webmanifest', crossOrigin: 'use-credentials' } as const,
		{ rel: 'icon', type: 'image/svg+xml', href: faviconAssetUrl },
		{ rel: 'stylesheet', href: tailwindStyleSheetUrl },
		{ rel: 'stylesheet', href: fontStyleSheetUrl },
	].filter(Boolean)
}

export async function loader({ request }: Route.LoaderArgs) {
	const hints = getHints(request)
	const userSelectedTheme = await getTheme(request)

	// If system, use hints. If no hints, default to light.
	const theme = userSelectedTheme === 'system' ? (hints.theme ?? 'light') : userSelectedTheme

	return {
		requestInfo: {
			hints,
			userPrefs: { theme: userSelectedTheme },
		},
		theme,
	}
}

export async function action({ request }: Route.ActionArgs) {
	const formData = await request.formData()
	const result = ThemeSchema.safeParse(formData.get('theme'))

	if (!result.success) {
		return new Response(JSON.stringify({ error: 'Invalid theme' }), { status: 400 })
	}

	const theme = result.data as Theme
	const headers = new Headers()
	headers.append('Set-Cookie', await setTheme(theme))

	return new Response(null, { headers })
}

export function Layout({ children }: { children: React.ReactNode }) {
	// Obtenemos los datos del loader de manera segura
	const data = useRouteLoaderData('root') as Route.ComponentProps['loaderData'] | undefined
	const theme = data?.theme ?? 'light'

	return (
		<html lang="en" className={theme}>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<Meta />
				<Links />
				{/* REEMPLAZO: El script manual desaparece y entra el de Epic Stack */}
				<ClientHintCheck />
			</head>
			<body className="bg-background text-foreground">
				{children}
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	)
}

export default function App() {
	return <Outlet />
}

// ... Mantén tu ErrorBoundary igual

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	let message = 'Oops!'
	let details = 'An unexpected error occurred.'
	let stack: string | undefined

	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? '404' : 'Error'
		details =
			error.status === 404 ? 'The requested page could not be found.' : error.statusText || details
	} else if (import.meta.env.DEV && error && error instanceof Error) {
		details = error.message
		stack = error.stack
	}

	return (
		<main className="pt-16 p-4 container mx-auto">
			<h1>{message}</h1>
			<p>{details}</p>
			{stack && (
				<pre className="w-full p-4 overflow-x-auto">
					<code>{stack}</code>
				</pre>
			)}
		</main>
	)
}
