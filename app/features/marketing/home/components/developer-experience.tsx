import { Container } from '@/components/ui/container'
import { AnimatedSpan, Terminal, TypingAnimation } from '@/components/ui/terminal'

// --- Main Section ---

export function DeveloperExperience() {
	return (
		<Container
			as="section"
			id="developer-experience"
			size="large"
			padding="xl"
		>
			{/* Top Header Block */}
			<div className="flex flex-col items-center text-center space-y-6 md:space-y-8">
				{/* React Router Logo */}
				<img
					src="/images/brands/reactrouter.svg"
					alt="React Router"
					className="h-56 w-56 object-contain"
				/>

				{/* Title */}
				<div className="space-y-4">
					<h1 className="text-h2 md:text-h1 lg:text-mega font-bold tracking-tight leading-none">
						Aprovecha al maximo <br />
						<span className="text-brand-red/40 decoration-brand-red/50">
							codenity con react router 7
						</span>
					</h1>
				</div>
			</div>

			{/* Bottom Grid Layout - Terminal on the Right */}
			<div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center w-full mt-16 text-left">
				{/* Left Column: Feature points */}
				<div className="flex flex-col gap-6">
					<p className="text-body-sm md:text-body-md text-muted-foreground leading-relaxed">
						Deja de bloquear la UI en cada consulta. Con React Router 7 y Codenity Stack, todas las
						cargas de datos se realizan de manera concurrente en el Edge.
					</p>
				</div>

				{/* Right Column: Terminal Component */}
				<Terminal className=" bg-card border-border/40 w-full">
					<TypingAnimation className="text-muted-foreground">
						&gt; bun dev
					</TypingAnimation>
					<AnimatedSpan delay={1500} className="text-emerald-400">
						<span>✓ Hono + React Router 7 stack online</span>
					</AnimatedSpan>
					<AnimatedSpan delay={2000} className="text-sky-400">
						<span>◆ Ready on http://localhost:5173 (45ms)</span>
					</AnimatedSpan>
					<AnimatedSpan delay={3000} className="text-muted-foreground/60">
						<span>┌ Parallel data loaders pre-fetched</span>
					</AnimatedSpan>
					<AnimatedSpan delay={3500} className="text-emerald-400">
						<span>│ ● GET /dashboard - 12ms</span>
					</AnimatedSpan>
					<AnimatedSpan delay={4000} className="text-emerald-400">
						<span>│ ● GET /api/users - 8ms</span>
					</AnimatedSpan>
					<AnimatedSpan delay={4500} className="text-muted-foreground/60">
						<span>└ Waterfall avoided!</span>
					</AnimatedSpan>
				</Terminal>
			</div>
		</Container>
	)
}
