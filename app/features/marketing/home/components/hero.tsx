import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { HeroVisual } from './hero-visual'

export function Hero() {
	return (
		<Container
			as="section"
			id="hero"
			size="large"
			padding="xl"
		>
			<div className="flex flex-col gap-20 lg:gap-28 w-full">
				{/* First Row: Headline and CTAs + Orbital Visual */}
				<div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
					{/* Left Column: Headline and CTAs */}
					<div className="lg:col-span-7 flex flex-col items-start gap-6 lg:gap-8">
						{/* Headline */}
						<h1 className="text-[44px] md:text-[64px] xl:text-[80px] font-semibold tracking-[-0.022em] leading-[1.05] text-foreground max-w-full text-balance">
							Descomplica el
							<br />
							<span className="text-emerald-400">desarrollo.</span>
						</h1>
						{/* Subtext */}
						<p className="max-w-xl text-body-sm md:text-body-md text-muted-foreground leading-relaxed">
							Impulsado por el open-source{' '}
							<span className="text-foreground font-bold">
								Codenity Stack
							</span>
						</p>

						{/* CTAs */}
						<div className="flex flex-col sm:flex-row gap-4 mt-2">
							<Button
								size="lg"
								variant="outline"
							>
								Accesible Próximamente
							</Button>
						</div>
					</div>

					{/* Right Column: Dynamic Orbital Brand Visual */}
					<div className="lg:col-span-5 w-full flex items-center justify-center py-8 lg:py-0">
						<HeroVisual />
					</div>
				</div>

				{/* Second Row: Value Proposition & Beautiful Stats Card */}
				<div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full border-t border-border/40 pt-16 lg:pt-20">
					{/* Left Column: Heading and Description */}
					<div className="lg:col-span-7 flex flex-col items-start gap-4 sm:gap-6">
						<h2 className="text-h3 md:text-h2 lg:text-h1 font-semibold tracking-tight text-foreground text-balance leading-[1.15]">
							Codenity es la arquitectura open-source para la web moderna.
						</h2>
						<p className="max-w-2xl text-body-sm md:text-body-md text-muted-foreground leading-relaxed text-balance">
							Construido sobre estándares web con TypeScript listo para producción,
							rendimiento inigualable y un conjunto completo de herramientas integradas.
						</p>
					</div>

					{/* Right Column: Stats Card */}
					<div className="lg:col-span-5 w-full flex items-center justify-center lg:justify-end">
						<div className="w-full max-w-[360px] sm:max-w-[400px] p-8 sm:p-10 rounded-2xl bg-card border border-border shadow-[0_20px_50px_rgba(0,0,0,0.03)] flex flex-col gap-10">
							{/* Stat 1 */}
							<div className="flex flex-col items-start">
								<span className="bg-primary/10 text-foreground text-body-2xs font-semibold tracking-wider px-2.5 py-0.5 rounded">
									Velocidad
								</span>
								<h3 className="text-h2 md:text-h1 font-bold text-foreground mt-3 tracking-tight">
									10x
								</h3>
								<p className="text-body-xs md:text-body-sm text-muted-foreground mt-1 font-medium">
									Compilación y builds acelerados por Bun
								</p>
							</div>

							{/* Stat 2 */}
							<div className="flex flex-col items-start">
								<span className="bg-primary/10 text-foreground text-body-2xs font-semibold tracking-wider px-2.5 py-0.5 rounded">
									Cold Starts
								</span>
								<h3 className="text-h2 md:text-h1 font-bold text-foreground mt-3 tracking-tight">
									0ms
								</h3>
								<p className="text-body-xs md:text-body-sm text-muted-foreground mt-1 font-medium">
									Ejecución instantánea en Cloudflare Edge
								</p>
							</div>

							{/* Stat 3 */}
							<div className="flex flex-col items-start">
								<span className="bg-primary/10 text-foreground text-body-2xs font-semibold tracking-wider px-2.5 py-0.5 rounded">
									Distribución
								</span>
								<h3 className="text-h2 md:text-h1 font-bold text-foreground mt-3 tracking-tight">
									300+
								</h3>
								<p className="text-body-xs md:text-body-sm text-muted-foreground mt-1 font-medium">
									Puntos de presencia globales en el borde
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</Container>
	)
}

