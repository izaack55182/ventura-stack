import { cloudflare } from '@cloudflare/vite-plugin'
import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { iconsSpritesheet } from 'vite-plugin-icons-spritesheet'
import tsconfigPaths from 'vite-tsconfig-paths'
import serverAdapter from 'hono-react-router-adapter/vite'
import path from 'path'

export default defineConfig({
	ssr: {
		noExternal: ['react-tweet'],
	},
	server: {
		hmr: {
			overlay: false,
		},
		watch: {
			ignored: ['**/node_modules/**', '**/.wrangler/**'],
		},
		fs: {
			allow: ['..'],
		},
	},
	build: {
		assetsDir: 'assets',
	},
	plugins: [
		reactRouter(),
		{
			name: 'css-hmr-fix',
			handleHotUpdate({ file, server }) {
				if (file.endsWith('.css')) {
					server.ws.send({
						type: 'custom',
						event: 'css-update',
						data: { file },
					})
					return []
				}
			},
		},
		tailwindcss(),
		cloudflare({
			persistState: false,
			viteEnvironment: { name: 'ssr' },
		}),
		tsconfigPaths(),
		iconsSpritesheet({
			inputDir: './other/icons',
			outputDir: './app/components/ui/icons',
			fileName: 'sprite.svg',
			withTypes: true,
			formatter: 'biome',
			iconNameTransformer: (name) => name,
		}),
		serverAdapter({
			entry: 'server/index.ts',
			exclude: [
				// Vite internals
				/^\/@.+/,
				/^\/node_modules\/.*/,
				/\/__vite.*/,
				// Assets
				'/assets/**',
				'/src/app/**',
				// Archivos de código que Vite sirve directamente
				/\.tsx?$/,
				/\.jsx?$/,
				/\.css$/,
				/\.svg$/,
				/\.png$/,
				// Vite import suffixes — original + con timestamp
				/\?(?:inline|url|no-inline|raw|import(?:&(?:inline|url|no-inline|raw)?)?)$/,
				/\?t=.*&url/,
				/\?t=\d+$/,
				/\?direct$/,
			],
		}),
	],
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './app'),
		},
	},
})
