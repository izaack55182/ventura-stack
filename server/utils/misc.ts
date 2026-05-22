import { getServerEnv, type initEnv } from '@/utils/env.server'

type Env = ReturnType<typeof initEnv>

const getMode = (env?: Env) => (env || getServerEnv()).NODE_ENV ?? 'preview'

export const IS_PROD = (env?: Env) => getMode(env) === 'production'
export const IS_DEV = (env?: Env) => getMode(env) === 'development'
export const ALLOW_INDEXING = (env?: Env) => (env || getServerEnv()).ALLOW_INDEXING !== 'false'