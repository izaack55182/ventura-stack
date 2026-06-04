import { WavyBackground } from '@/components/ui/animation/wavy-background'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'

export function Hero() {
	return (
		<Container
			as="section"
			id="hero"
			variant="section"
			className="relative overflow-hidden flex flex-col items-center justify-center min-h-[85svh] text-center"
		>
			{/* ── Fondo animado de ondas verticales ── */}
			<div className="absolute inset-0 z-0">
				<WavyBackground />
				{/* Difuminado en los bordes para fundir con la página */}
				<div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />
			</div>

			<div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto w-full mt-10 md:mt-16">
				{/* ── 1. Main Heading ── */}
				<div className="mb-6">
					<h1 className="text-h1 md:text-mega tracking-tighter text-foreground animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
						El Stack de React para la Web
					</h1>
				</div>

				{/* ── 2. Subtitle ── */}
				<p className="text-lg md:text-xl text-muted-foreground max-w-[750px] leading-relaxed mb-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
					Usado por desarrolladores alrededor del mundo, Codenity te permite crear{' '}
					<span className="font-semibold text-foreground">
						aplicaciones web de alto rendimiento
					</span>{' '}
					con el poder de React Router y Cloudflare.
				</p>

				{/* ── 3. CTAs ── */}
				<div className="flex flex-col sm:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
					<Button size="lg" className="rounded-md px-8 h-12 text-base font-medium">
						Comenzar
					</Button>
					<Button
						size="lg"
						variant="secondary"
						className="rounded-md px-8 h-12 text-base font-medium border border-border bg-transparent hover:bg-accent hover:text-accent-foreground text-foreground transition-colors"
					>
						Documentación
					</Button>
				</div>

				{/* ── 4. Terminal snippet ── */}
				<div className="mt-10 md:mt-14 text-sm md:text-sm text-muted-foreground font-mono animate-in fade-in duration-1000 delay-700 flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity">
					<span className="text-foreground">▲</span>
					<span>~ bun create codenity-app@latest</span>
				</div>

				{/* ── 6. Logo Cloud ── */}
			</div>
		</Container>
	)
}
