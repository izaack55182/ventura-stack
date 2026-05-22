import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { motion } from 'motion/react'

const TECH_CARDS = [
	{
		name: 'TypeScript',
		logo: '/images/brands/typescript.svg',
		badge: 'TypeScript',
	},
	{
		name: 'Bun',
		logo: '/images/brands/bun.svg',
		badge: 'Bun Runtime',
	},
	{
		name: 'React Router',
		logo: '/images/brands/reactrouter.svg',
		badge: 'React Router',
	},
]

export function CTA() {
	return (
		<Container
			as="section"
			id="cta"
			size="large"
			padding="lg"
			border="top"
			className="overflow-hidden"
		>
			<div className="relative flex flex-col items-center gap-12 text-center w-full max-w-4xl mx-auto">
				{/* Header */}
				<div className="flex flex-col items-center gap-4">
					<motion.h2
						className="text-h2 md:text-h1 font-semibold tracking-tight text-foreground leading-tight"
						initial={{ opacity: 0, y: 16 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.55 }}
					>
						¿Listo para empezar con <span className="text-blue-500">Codenity Stack</span>?
					</motion.h2>

					<motion.p
						className="max-w-xl text-body-xs md:text-body-sm text-muted-foreground leading-relaxed"
						initial={{ opacity: 0, y: 12 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5, delay: 0.08 }}
					>
						Comienza a desarrollar con tu tecnología preferida y ten tu aplicación lista y desplegada en el Edge global en menos de dos minutos.
					</motion.p>
				</div>

				{/* Horizontal Tech Cards Grid */}
				<div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 w-full max-w-[540px] mt-2">
					{TECH_CARDS.map((tech, i) => (
						<motion.div
							key={tech.name}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: i * 0.08 }}
							className="relative"
						>
							<div className="relative h-40 rounded-[20px] border border-border/80 flex flex-col items-center justify-center p-3 bg-card">
								<img
									src={tech.logo}
									alt={tech.name}
									className="w-14 h-14 md:w-16 md:h-16 object-contain select-none"
								/>
								{/* Overlapping Pill Button */}
								<div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 bg-[#bae6fd] text-[#0369a1] font-semibold text-[11px] px-4 py-1 rounded-full border border-border/60 shadow-sm flex items-center justify-center gap-1">
									<span>{tech.badge}</span>
									<span className="font-mono">&gt;</span>
								</div>
							</div>
						</motion.div>
					))}
				</div>

				{/* Main CTA Button */}
				<div className="flex flex-col sm:flex-row gap-4 mt-2">
					<Button
						size="lg"
						variant="outline"
					>
						Accesible Próximamente
					</Button>
				</div>
			</div>
		</Container>
	)
}
