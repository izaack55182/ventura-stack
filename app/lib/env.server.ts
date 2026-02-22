/**
 * Simple environment variable helper
 */
export function getServerEnv() {
    return {
        COOKIE_SECRET: process.env.COOKIE_SECRET || 'dev_secret_key_12345',
    }
}
