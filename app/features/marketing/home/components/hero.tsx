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
	const [index, setIndex] = React.useState(0)
	const [subIndex, setSubIndex] = React.useState(0)
	const [reverse, setReverse] = React.useState(false)
	const [statusIndex, setStatusIndex] = React.useState(0)

	// Status cycling logic
	React.useEffect(() => {
		const interval = setInterval(() => {
			setStatusIndex((prev) => (prev + 1) % STATUSES.length)
		}, 3000)
		return () => clearInterval(interval)
	}, [])

	// Typewriter effect logic
	React.useEffect(() => {
		const word = WORDS[index]
		if (!word) return

		if (subIndex === word.length + 1 && !reverse) {
			setTimeout(() => setReverse(true), 1500)
			return
		}

		if (subIndex === 0 && reverse) {
			setReverse(false)
			setIndex((prev) => (prev + 1) % WORDS.length)
			return
		}

		const timeout = setTimeout(() => {
			setSubIndex((prev) => prev + (reverse ? -1 : 1))
		}, Math.max(reverse ? 75 : subIndex === word.length ? 1000 : 150, Math.floor(Math.random() * 100)))

		return () => clearTimeout(timeout)
	}, [subIndex, index, reverse])

	return (
		<Container
			as="section"
			id="hero"
			variant="section"
			className="relative overflow-hidden flex flex-col items-center justify-center min-h-[85svh] text-center"
		>
			{/* Grid background using border token */}
			<div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
				<div
					className="absolute inset-0"
					style={{
						backgroundImage:
							'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
						backgroundSize: '32px 32px',
					}}
				/>
				<div
					className="absolute inset-0"
					style={{
						background:
							'radial-gradient(ellipse at center, transparent 0%, var(--background) 80%)',
					}}
				/>
			</div>

			<div className="relative z-10 flex flex-col items-center max-w-3xl mx-auto w-full">
				{/* ── 1. Dynamic Status Badge ── */}
				<div className="mb-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-card border border-border shadow-sm transition-all duration-500">
						<Icon
							name={STATUSES[statusIndex]?.icon as any}
							size="lg"
							className="text-primary animate-pulse"
						/>
						<span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
							{STATUSES[statusIndex]?.label}
						</span>
					</div>
				</div>

				{/* ── 2. Brand Insignia ── */}
				<div className="flex items-center justify-center mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
					<div className="relative h-10 w-10 md:h-12 md:w-12">
						<img
							src={`/images/logo/codenity-${theme === 'dark' ? 'dark' : 'light'}.svg`}
							alt="Codenity Logo"
							className="h-full w-full object-contain"
						/>
					</div>
				</div>

				{/* ── 3. Main Heading ── */}
				<div className="mb-8">
					<h1 className="text-4xl md:text-6xl lg:text-7xl font-riccione tracking-tight text-foreground leading-[0.9] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
						Hecho con <span className="text-primary">&gt;</span>{' '}
						<br className="md:hidden" />
						{WORDS[index]?.substring(0, subIndex)}
						<span className="text-primary ml-2 animate-pulse">|</span>
					</h1>
				</div>

				{/* ── 4. Subtitle ── */}
				<p className="text-body-sm md:text-body-md text-muted-foreground max-w-2xl leading-relaxed mb-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
					El stack open-source que combina{' '}
					<span className="font-bold text-foreground">React Router v7</span>,{' '}
					<span className="font-bold text-foreground">Hono</span>,{' '}
					<span className="font-bold text-foreground">Cloudflare Workers</span> y{' '}
					<span className="font-bold text-foreground">Bun</span>{' '}
					para llevar tu app al edge con 0ms de cold start.
				</p>

				{/* ── 5. CTAs ── */}
				<div className="flex flex-col sm:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">

					<Button size="lg" variant="outline">
						Próximamente
						<Icon
							name="arrow-up"
							size="sm"
							className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
						/>
					</Button>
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
