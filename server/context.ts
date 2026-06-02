import { type Context } from 'hono'
import { getClientEnv, initEnv, getServerEnv, type ServerEnv } from '@/utils/env.server'

/**
 * Bindings del runtime de Cloudflare disponibles en `c.env`.
 *
 * Para activar D1:
 *   1. Descomenta [[d1_databases]] en wrangler.toml
 *   2. Importa `D1Database` desde `@cloudflare/workers-types` (instalar como devDep)
 *   3. Descomenta la propiedad DB aquí
 *
 * Para activar R2:
 *   1. Descomenta [[r2_buckets]] en wrangler.toml
 *   2. Importa `R2Bucket` desde `@cloudflare/workers-types`
 *   3. Descomenta la propiedad R2_BUCKET aquí
 */
export interface CloudflareBindings {
	// DB: D1Database       // Activa cuando configures D1
	// R2_BUCKET: R2Bucket  // Activa cuando configures R2
	[key: string]: unknown
}

/**
 * La función getLoadContext es el puente final entre Cloudflare y React Router.
 * Aquí nos aseguramos de que el 'env' esté validado por Zod antes de pasarlo a los loaders.
 */
export const getLoadContext = async (c: Context) => {
	const rawEnv = c.env || {}
	const env = Object.keys(rawEnv).length > 0 ? initEnv(rawEnv) : getServerEnv()

	return {
		isProductionDeployment: env.APP_ENV === 'production',
		env,
		clientEnv: getClientEnv(),
		cloudflare: {
			env: rawEnv as CloudflareBindings,
		},
	}
}

interface LoadContext extends Awaited<ReturnType<typeof getLoadContext>> {}

/**
 * Declaración de tipos para que TypeScript reconozca el contexto en loaders y actions.
 *
 * Uso en loaders:
 *   export const loader = async ({ context }: Route.LoaderArgs) => {
 *     const db = context.cloudflare.env.DB       // D1Database (cuando esté activo)
 *     const r2 = context.cloudflare.env.R2_BUCKET // R2Bucket (cuando esté activo)
 *   }
 */
declare module 'react-router' {
	interface AppLoadContext {
		isProductionDeployment: boolean
		env: ServerEnv
		clientEnv: ReturnType<typeof getClientEnv>
		cloudflare: {
			env: CloudflareBindings
		}
	}
}