// app/lib/theme.ts
import { z } from 'zod'

export const ThemeSchema = z
	.enum(['dark', 'light'])
	.default('light')
	.catch('light')

export type Theme = z.infer<typeof ThemeSchema>
