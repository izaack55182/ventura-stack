import { type Context } from 'hono'
import { getClientEnv, initEnv, getServerEnv, type ServerEnv } from '@/utils/env.server'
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
            env: rawEnv,
        },
    }
}

interface LoadContext extends Awaited<ReturnType<typeof getLoadContext>> { }

/**
 * Declaración de tipos para que TypeScript reconozca el contexto en loaders y actions
 */
// server.ts
declare module 'react-router' {
    interface AppLoadContext {
        isProductionDeployment: boolean
        env: ServerEnv
        clientEnv: ReturnType<typeof getClientEnv>
        cloudflare: {
            env: {
                DB: unknown
                [key: string]: unknown
            }
        }
    }
}