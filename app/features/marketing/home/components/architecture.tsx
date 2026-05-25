import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Icon } from '@/components/ui/icon'
import { EdgeActivity } from './edge-activity'
import { motion } from 'motion/react'

export function Architecture() {
	return (
		<Container
			as="section"
			id="architecture"
			variant="section"
			className="relative overflow-hidden"
		>
			{/* Top Header Section (Centered) */}
			<div className="flex flex-col gap-3 max-w-3xl mx-auto text-center mb-20 relative z-10 select-none">
				<motion.h2
					className="text-h2 md:text-h1 font-semibold tracking-tight text-foreground"
					initial={{ opacity: 0, y: 12 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: 0.1 }}
				>
					Una plataforma rápida y flexible
				</motion.h2>
				<motion.p
					className="text-body-xs md:text-body-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed"
					initial={{ opacity: 0, y: 12 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: 0.15 }}
				>
					Ya sea que necesites despliegues automáticos en el Edge, persistencia distribuida o compilación ultra-rápida, Codenity Stack tiene cubierto tu caso de uso.
				</motion.p>
			</div>

			{/* Bottom Grid Layout - Left Copy, Right Mockup Card */}
			<div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center w-full relative z-10">
				{/* Left Column: Copy */}
				<div className="flex flex-col gap-5 text-left max-w-xl">
					<h3 className="text-3xl md:text-4xl lg:text-[40px] font-semibold text-neutral-800 dark:text-neutral-200 leading-[1.1] tracking-tight">
						Despliegues automáticos, builds y previews.
					</h3>
					<p className="text-zinc-550 dark:text-zinc-400 text-body-sm md:text-body-md leading-relaxed">
						Disfruta de integraciones automáticas con GitHub, compilaciones súper rápidas optimizadas por Bun, dominios de vista previa para cada Pull Request, configuraciones de variables de entorno y mucho más.
					</p>
				</div>

				<EdgeActivity />
			</div>
		</Container>
	)
}
