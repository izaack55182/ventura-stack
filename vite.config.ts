import { cloudflare } from '@cloudflare/vite-plugin'
import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { iconsSpritesheet } from 'vite-plugin-icons-spritesheet'
import tsconfigPaths from 'vite-tsconfig-paths'
import serverAdapter from 'hono-react-router-adapter/vite'

export default defineConfig({
	plugins: [
		tailwindcss(),
		reactRouter(),
		cloudflare(),
		tsconfigPaths(),
		iconsSpritesheet({
			inputDir: './other/icons',
			outputDir: './public/icons',
			fileName: 'sprite.svg',
			withTypes: true,
			formatter: 'biome',
			iconNameTransformer: (name) => name,
		}),
		serverAdapter({
			entry: 'server/index.ts',
		}),
	],
})
