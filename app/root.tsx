import {
	Links,
	Meta,
	type MetaFunction,
	Outlet,
	Scripts,
	ScrollRestoration,
	useRouteLoaderData,
	data,
} from 'react-router'

// UTILS
import { ClientHintCheck, getHints } from '@/lib/client-hints'
import { type Theme } from '@/lib/theme'
import { getColorScheme } from '@/lib/color-scheme.server'
import { createDomain, getMeta } from '@/lib/misc'

// COMPONENTS
import { EpicProgress } from './components/epic-progress'
import { GeneralErrorBoundary } from './components/error-boundary'
const iconsHref = '/icons/sprite.svg'

// ROUTES
import { useColorScheme } from './routes/resource/color-scheme'

// CORE
import type { Route } from './+types/root'
import fontStyleSheetUrl from './styles/font.css?url'
import tailwindStyleSheetUrl from './styles/tailwind.css?url'
import appleTouchIconAssetUrl from '/favicons/apple-touch-icon.png'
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
		{ rel: 'apple-touch-icon', href: appleTouchIconAssetUrl },
		{ rel: 'manifest', href: '/site.webmanifest', crossOrigin: 'use-credentials' } as const,
		{ rel: 'icon', type: 'image/svg+xml', href: faviconAssetUrl },
		{ rel: 'stylesheet', href: tailwindStyleSheetUrl },
		{ rel: 'stylesheet', href: fontStyleSheetUrl },
	].filter(Boolean)
}

export async function loader({ request }: Route.LoaderArgs) {
	const hints = getHints(request)
	const theme = getColorScheme(request) // Siempre retorna 'dark' o 'light', nunca 'system'
	const origin = createDomain(request)

	return data({
		requestInfo: {
			hints,
			userPrefs: { colorScheme: theme },
		},
		theme,
		origin,
		ENV: {
			ALLOW_INDEXING:
				(typeof process !== 'undefined' ? process.env.ALLOW_INDEXING : undefined) || 'true',
		},
	})
}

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
	colorScheme: string  // requerida — siempre pásala desde App o ErrorBoundary
	env?: Record<string, string | undefined>
	allowIndexing?: boolean
}) {
	return (
		<html lang="es" className={colorScheme} suppressHydrationWarning={true}>
			<head>
				<script
					nonce={nonce}
					dangerouslySetInnerHTML={{
						__html: `
						(function() {
							function syncTheme() {
								try {
									var match = document.cookie.match(/(?:^|;\\s*)kb-color-scheme=([^;]+)/);
									if (!match) return;
									var val = decodeURIComponent(match[1]);
									if (val !== 'dark' && val !== 'light') return;
									var current = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
									if (val === current) return;
									document.documentElement.style.visibility = 'hidden';
									document.documentElement.classList.remove('light', 'dark');
									document.documentElement.classList.add(val);
									requestAnimationFrame(function() {
										document.documentElement.style.visibility = '';
									});
								} catch (e) {}
							}
							syncTheme();
							window.addEventListener('pageshow', syncTheme);
							document.addEventListener('visibilitychange', function() {
								if (!document.hidden) syncTheme();
							});
						})();
						`,
					}}
				/>
				<ClientHintCheck nonce={nonce} />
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
	const { ENV } = loaderData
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
		<Document colorScheme="light">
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
