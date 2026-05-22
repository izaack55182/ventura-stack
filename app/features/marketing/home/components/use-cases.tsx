import { Card } from '@/components/ui/card'
import { Container } from '@/components/ui/container'
import { Icon } from '@/components/ui/icon'
import { cn } from '@/utils/misc'
import { motion } from 'motion/react'
import { USE_CASES_DATA } from '../constants'

export function UseCases() {
	return (
		<Container
			as="section"
			id="use-cases"
			size="large"
			padding="lg"
			border="top"
			className="overflow-hidden"
		>
			<div className="flex flex-col gap-12 md:gap-16">
				{/* Header */}
				<div className="grid md:grid-cols-2 gap-8 items-end">
					<div className="flex flex-col gap-4">

						<motion.h2
							className="text-h2 md:text-h1 font-bold tracking-tight text-foreground leading-tight"
							initial={{ opacity: 0, y: 12 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: 0.1 }}
						>
							Dream it. Build it. Ship it.
						</motion.h2>
					</div>
				</div>

				{/* Cards Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{USE_CASES_DATA.map((uc, i) => (
						<motion.div
							key={uc.title}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.4, delay: i * 0.08 }}
							className="h-full"
						>
							<Card
								variant="interactive"
								className={cn(
									"group h-full p-6 md:p-8 rounded-[24px] border-border/60",
								)}
							>
								<div className="flex flex-col gap-5 relative z-10">
									{/* Icon Wrapper */}
									<div
										className={cn(
											"w-12 h-12 rounded-[16px] flex items-center justify-center transition-all duration-300",
											"group-hover:scale-105",

										)}
									>
										<Icon
											name={uc.icon}
											size="lg"
											className={cn("transition-transform duration-300 group-hover:scale-110", uc.iconColor)}
										/>
									</div>

									{/* Content */}
									<div className="space-y-2">
										<h3 className="text-body-lg md:text-h4 font-bold text-foreground tracking-tight leading-snug">
											{uc.title}
										</h3>
										<p className="text-body-xs text-muted-foreground/80 leading-relaxed font-normal">
											{uc.description}
										</p>
									</div>
								</div>
							</Card>
						</motion.div>
					))}
				</div>
			</div>
		</Container>
	)
}
