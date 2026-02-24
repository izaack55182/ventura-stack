// app/lib/theme.ts
import { z } from 'zod'

export const ThemeSchema = z
	.enum(['dark', 'light', 'system'])
	.default('system')
	.catch('system')

export type Theme = z.infer<typeof ThemeSchema>
