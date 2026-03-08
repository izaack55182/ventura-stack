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
		}),
	],
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './app'),
		},
	},
})