import { initEnv } from '@/utils/env.server'

const getMode = (env: ReturnType<typeof initEnv>) => env.NODE_ENV ?? 'development'

export const IS_PROD = (env: ReturnType<typeof initEnv>) => getMode(env) === 'production'
export const IS_DEV = (env: ReturnType<typeof initEnv>) => getMode(env) === 'development'
export const ALLOW_INDEXING = (env: ReturnType<typeof initEnv>) => env.ALLOW_INDEXING !== 'false'