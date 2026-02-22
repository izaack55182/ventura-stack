/**
 * Simple environment variable helper
 */
export function getServerEnv() {
    return {
        COOKIE_SECRET: (typeof process !== 'undefined' ? process.env.COOKIE_SECRET : undefined) || 'dev_secret_key_12345',
    }
}
