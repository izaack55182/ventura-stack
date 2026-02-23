// CORE
import { Link } from 'react-router'

// UTILS
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/misc'

// COMPONENTS
import { useColorScheme } from '@/routes/resource/color-scheme'
import { type Theme } from "@/lib/theme";

type LogoProps = {
	redirect?: string
	className?: string
	variant: 'long' | 'icon'
	theme?: Theme
	alt?: string
}

export const logoVariants = cva('', {
	variants: {
		variant: {
			long: 'w-40 h-auto',
			icon: 'size-7',
		},
	},
})

export default function Logo({ redirect, className, variant, alt, theme }: LogoProps) {
	const preferredColorScheme = useColorScheme()
	const finalTheme = theme ?? preferredColorScheme

	// Fallback to 'long' if 'icon' assets are missing
	const logoVariant = variant === 'icon' ? 'long' : variant
	const themeSuffix = finalTheme === 'dark' ? 'dark' : 'light'

	return (
		<Link to={redirect ? redirect : '/'}>
			<img
				decoding="sync"
				className={cn(logoVariants({ variant }), "transition-none", className)}
				alt={alt ? alt : 'Codenity Logo'}
				src={`/images/logo/codenity-${logoVariant}-${themeSuffix}.svg`}
			/>
		</Link>
	)
}

