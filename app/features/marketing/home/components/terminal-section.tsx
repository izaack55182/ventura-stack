import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { motion } from 'motion/react'

export function TerminalSection() {
	return (
		<Container
			as="section"
			id="terminal"
			variant="section"
		>
			<div className="flex flex-col items-center text-center max-w-2xl mx-auto py-8 select-none relative z-10">

				{/* 2. Large Centered Heading */}
				<motion.h2
					className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mt-4 leading-[1.1]"
					initial={{ opacity: 0, y: 12 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: 0.15 }}
				>
					Codenity Stack te ayuda a <span className="text-[#2b8ef0]">terminar.</span>
				</motion.h2>

				{/* 3. Description Paragraph */}
				<motion.p
					className="text-zinc-500 dark:text-zinc-400 text-body-xs md:text-body-sm max-w-lg mt-6 leading-relaxed"
					initial={{ opacity: 0, y: 12 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: 0.2 }}
				>
					Dado que estás construyendo sobre una arquitectura Edge y serverless optimizada, puedes desplegar tu aplicación en producción de forma instantánea, en el momento que estés listo.
				</motion.p>

				{/* 4. Vertical Gradient Connecting Line */}
				<motion.div
					className="w-[1.5px] h-12 bg-gradient-to-b from-[#2b8ef0] to-transparent mt-8 mb-6"
					initial={{ scaleY: 0 }}
					whileInView={{ scaleY: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, delay: 0.25 }}
				/>

				{/* 5. Code Pill Card */}
				<motion.div
					className="px-6 py-3.5 bg-zinc-950 border border-border rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.05)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.4)] font-mono text-[13px] sm:text-[14px] select-none"
					initial={{ opacity: 0, scale: 0.95 }}
					whileInView={{ opacity: 1, scale: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.4, delay: 0.3 }}
				>
					<span className="text-zinc-200 dark:text-zinc-100">codenity</span>
					<span className="text-zinc-400">.</span>
					<span className="text-pink-600 dark:text-pink-400 font-medium">deploy</span>
					<span className="text-zinc-300">()</span>
					<span className="text-zinc-450 dark:text-zinc-500">;</span>
				</motion.div>

				{/* 6. Main Action Button (CTA) */}
				<motion.div
					className="mt-8"
					initial={{ opacity: 0, y: 10 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.4, delay: 0.35 }}
				>
					<Button
						variant='outline'
					>
						Aprender más sobre Codenity Deploy
						<span className="text-[12px] font-mono leading-none">›</span>
					</Button>
				</motion.div>

			</div>
		</Container>
	)
}
