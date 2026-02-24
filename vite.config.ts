import { cloudflare } from '@cloudflare/vite-plugin'
import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { iconsSpritesheet } from 'vite-plugin-icons-spritesheet'
import tsconfigPaths from 'vite-tsconfig-paths'
import { reactRouterHonoServer } from 'react-router-hono-server/dev'

export default defineConfig({
	plugins: [
		tailwindcss(),
		reactRouter(),
		cloudflare(),
		tsconfigPaths(),
		iconsSpritesheet({
			inputDir: './other/icons',
			outputDir: './app/components/ui/icons',
			fileName: 'sprite.svg',
			withTypes: true,
			formatter: 'biome',
			iconNameTransformer: (name) => name,
		}),
		reactRouterHonoServer({
			runtime: 'bun',
			serverEntryPoint: './server',
			dev: {
				exclude: [
					/^\/(other\/icons)\/.+/, // Add pattern for SVG icons in /other/icons
					/^\/(other\/locales)\/.+/, // Add pattern for locales in /other/locales
				],
			},
		}),
	],
})
