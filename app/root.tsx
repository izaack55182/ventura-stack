import {
	Links,
	Meta,
	type MetaFunction,
	Outlet,
	Scripts,
	ScrollRestoration,
	useRouteLoaderData,
	data, // <-- AÑADIDO: Importante para el loader en v7
} from 'react-router'

// UTILS
import { ClientHintCheck, getHints } from '@/lib/client-hints'
// ❌ IMPORTANTE: Eliminé ThemeSchema y setColorScheme de aquí porque ya no van en Root.
import { type Theme } from '@/lib/theme'
import { getColorScheme } from '@/lib/color-scheme.server'
import { createDomain, getMeta } from '@/lib/misc'

// COMPONENTS
import { EpicProgress } from './components/epic-progress'
import { GeneralErrorBoundary } from './components/error-boundary'
import { href as iconsHref } from './components/ui/icon'

// ROUTES
import { useColorScheme } from './routes/resource/color-scheme'

// CORE
import type { Route } from './+types/root'
import fontStyleSheetUrl from './styles/font.css?url'
import tailwindStyleSheetUrl from './styles/tailwind.css?url'
import appleTouchIconAssetUrl from '/favicons/apple-touch-icon.png?url'
import faviconAssetUrl from '/favicons/favicon.png'

export const meta: MetaFunction<typeof loader> = ({ data }) => {
	const origin = data?.origin ?? 'https://codenity-stack.pages.dev'
	return getMeta({ origin })
}

export const links: Route.LinksFunction = () => {
	return [
		{ rel: 'preload', href: iconsHref, as: 'image' },
		{ rel: 'preconnect', href: 'https://fonts.googleapis.com' },
		{ rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' as const },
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
	const userSelectedTheme = await getColorScheme(request)

	// If system, use hints. If no hints, default to light.
	const theme = userSelectedTheme === 'system' ? (hints.theme ?? 'light') : userSelectedTheme
	const origin = createDomain(request)

	// ✅ CORREGIDO: Se debe retornar dentro de data()
	return data({
		requestInfo: {
			hints,
			userPrefs: { colorScheme: theme }, // Pasamos localmente el tema ya decidido
		},
		theme,
		origin,
		ENV: {
			ALLOW_INDEXING:
				(typeof process !== 'undefined' ? process.env.ALLOW_INDEXING : undefined) || 'true',
		},
	})
}

// ❌ ATENCIÓN: BORRÉ LA FUNCIÓN [action](cci:1://file:///c:/Users/Ing.Izaack/Desktop/tedi-stack/app/routes/resource/color-scheme.tsx:18:0-42:1) DE AQUÍ.
// Esa función SOLO debe existir en el archivo [app/routes/resource/color-scheme.tsx](cci:7://file:///c:/Users/Ing.Izaack/Desktop/tedi-stack/app/routes/resource/color-scheme.tsx:0:0-0:0)
// porque ahí es hacia dónde apunta el `<fetcher.Form action="/r/color-scheme">`

/**
 * Wrapper for the entire HTML document.
 */
function Document({
	children,
	nonce,
	colorScheme,
	env = {},
	allowIndexing = true,
}: {
	children: React.ReactNode
	nonce?: string
	colorScheme?: Theme | string
	env?: Record<string, string | undefined>
	allowIndexing?: boolean
}) {
	const localTheme = useColorScheme()
	const resolvedColorScheme = colorScheme ?? localTheme

	return (
		<html lang="es" className={resolvedColorScheme} suppressHydrationWarning={true}>
			<head>
				<ClientHintCheck nonce={nonce} />
				<script
					nonce={nonce}
					// biome-ignore lint/security/noDangerouslySetInnerHtml: Pre-hydration theme sync
					dangerouslySetInnerHTML={{
						__html: `
						(function() {
							try {
								var match = document.cookie.match(/(?:^|;\\s*)kb-color-scheme=([^;]*)/g);
								if (!match) return;
								var combined = match.map(function(m){ return decodeURIComponent(m.split('=')[1] || '') }).join(' ');
								var theme = null;
								if (combined.includes('ImRhcmsi') || combined.includes('dark')) theme = 'dark';
								else if (combined.includes('ImxpZ2h0Ig') || combined.includes('light')) theme = 'light';
								
								if (theme) {
									document.documentElement.classList.remove('light', 'dark');
									document.documentElement.classList.add(theme);
								}
							} catch (e) {}
						})();
						`,
					}}
				/>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<Meta />
				{allowIndexing ? null : <meta name="robots" content="noindex, nofollow" />}
				<Links />
			</head>
			<body className="bg-background text-foreground">
				{children}
				<script
					nonce={nonce}
					// biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
					dangerouslySetInnerHTML={{
						__html: `window.ENV = ${JSON.stringify(env)}`,
					}}
				/>
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	)
}

export default function App({ loaderData }: Route.ComponentProps) {
	let { ENV, requestInfo } = loaderData || {}

	// Fallback to route loader data if loaderData is missing
	const routeData = useRouteLoaderData('root') as Route.ComponentProps['loaderData']
	if (!ENV && routeData?.ENV) ENV = routeData.ENV
	if (!requestInfo && routeData?.requestInfo) requestInfo = routeData.requestInfo

	const colorScheme = useColorScheme()
	const allowIndexing = ENV?.ALLOW_INDEXING !== 'false'
	const nonce = undefined

	return (
		<Document nonce={nonce} env={ENV} colorScheme={colorScheme} allowIndexing={allowIndexing}>
			<Outlet />
			<EpicProgress />
		</Document>
	)
}

export function Layout({ children }: { children: React.ReactNode }) {
	return children
}

export function ErrorBoundary() {
	return (
		<Document>
			<GeneralErrorBoundary
				statusHandlers={{
					404: () => (
						<div className="flex flex-col items-center gap-4">
							<h1 className="text-9xl font-black text-primary/20">404</h1>
							<p className="text-xl font-medium">Página no encontrada</p>
						</div>
					),
				}}
			/>
		</Document>
	)
}
