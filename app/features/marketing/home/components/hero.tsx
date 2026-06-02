import * as React from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Icon } from '@/components/ui/icon'
import { HERO_BRANDS } from '../constants'
import { useTheme } from '@/routes/resource/color-scheme'

const WORDS = ['React Router', 'Hono', 'Cloudflare', 'TypeScript']

const STATUSES = [
	{ label: 'Building...', icon: 'layers' },
	{ label: 'Deploying...', icon: 'zap' },
	{ label: 'Shipping...', icon: 'git-branch' },
	{ label: 'Scaling...', icon: 'trending-up' },
]

export function Hero() {
	const theme = useTheme()

	return (
		<Container
			as="section"
			id="hero"
			variant="section"
			className="relative overflow-hidden flex flex-col items-center justify-center min-h-[85svh] text-center"
		>

			<div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto w-full mt-10 md:mt-16">
				{/* ── 1. Main Heading ── */}
				<div className="mb-6">
					<h1 className="text-5xl md:text-7xl lg:text-[70px] font-bold tracking-tighter text-foreground leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
						El Stack de React para la Web
					</h1>
				</div>

				{/* ── 2. Subtitle ── */}
				<p className="text-lg md:text-xl text-muted-foreground max-w-[750px] leading-relaxed mb-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
					Usado por desarrolladores alrededor del mundo, Codenity te permite crear{' '}
					<span className="font-semibold text-foreground">aplicaciones web de alto rendimiento</span> con el poder de React Router y Cloudflare.
				</p>

				{/* ── 3. CTAs ── */}
				<div className="flex flex-col sm:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
					<Button size="lg" className="rounded-md px-8 h-12 text-base font-medium">
						Comenzar
					</Button>
					<Button size="lg" variant="secondary" className="rounded-md px-8 h-12 text-base font-medium border border-border bg-transparent hover:bg-accent hover:text-accent-foreground text-foreground transition-colors">
						Documentación
					</Button>
				</div>

				{/* ── 4. Terminal snippet ── */}
				<div className="mt-10 md:mt-14 text-sm md:text-sm text-muted-foreground font-mono animate-in fade-in duration-1000 delay-700 flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity">
					<span className="text-foreground">▲</span>
					<span>~ bun create codenity-app@latest</span>
				</div>

				{/* ── 6. Logo Cloud ── */}
				<div className="mt-20 w-full animate-in fade-in duration-1000 delay-700">
					<p className="text-[10px] font-semibold text-muted-foreground mb-8">
						Nuestro stack
					</p>
					<div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6 opacity-50 hover:opacity-100 transition-opacity duration-500">
						{HERO_BRANDS.map((brand) => (
							<div key={brand.alt} className="h-7 md:h-8 grayscale hover:grayscale-0 transition-all">
								<img src={brand.src} alt={brand.alt} className="h-full w-auto object-contain" />
							</div>
						))}
					</div>
				</div>
			</div>
		</Container>
	)
}
