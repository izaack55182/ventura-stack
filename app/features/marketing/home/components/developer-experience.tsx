import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Container } from '@/components/ui/container'
import { Icon } from '@/components/ui/icon'
import { cn } from '@/utils/misc'

// --- Benchmark Types & Data ---

type BenchmarkTab = 'bundler' | 'express' | 'postgres' | 'websockets'

type CompetitorData = {
	name: string
	version: string
	value: number
	formattedValue: string
	pct: number // percentage height for visual representation
	isWinner: boolean
	logoUrl?: string
}

type BenchmarkDetails = {
	id: BenchmarkTab
	label: string
	title: string
	subtitle: string
	unit: string
	competitors: CompetitorData[]
}

const BENCHMARK_DATA: Record<BenchmarkTab, BenchmarkDetails> = {
	bundler: {
		id: 'bundler',
		label: 'Bundler',
		title: 'Compila en milisegundos',
		subtitle: 'Archivos empaquetados por segundo (10,000 módulos JS/TS)',
		unit: 'archivos/s',
		competitors: [
			{
				name: 'Bun',
				version: 'v1.2.22',
				value: 222222,
				formattedValue: '222,222',
				pct: 100,
				isWinner: true,
				logoUrl: '/images/brands/bun.svg',
			},
			{
				name: 'Node.js',
				version: 'v24.8.0',
				value: 8500,
				formattedValue: '8,500',
				pct: 8, // slight min-height for visibility
				isWinner: false,
			},
			{
				name: 'Deno',
				version: 'v2.5.1',
				value: 140000,
				formattedValue: '140,000',
				pct: 63,
				isWinner: false,
			},
		],
	},
	express: {
		id: 'express',
		label: 'Express',
		title: 'Servidor HTTP ultra-rápido',
		subtitle: 'Peticiones procesadas por segundo (Bun HTTP server vs Express en Node/Deno)',
		unit: 'req/s',
		competitors: [
			{
				name: 'Bun',
				version: 'v1.2.22',
				value: 52800,
				formattedValue: '52,800',
				pct: 100,
				isWinner: true,
				logoUrl: '/images/brands/bun.svg',
			},
			{
				name: 'Node.js',
				version: 'v24.8.0',
				value: 13400,
				formattedValue: '13,400',
				pct: 25.4,
				isWinner: false,
			},
			{
				name: 'Deno',
				version: 'v2.5.1',
				value: 29100,
				formattedValue: '29,100',
				pct: 55.1,
				isWinner: false,
			},
		],
	},
	postgres: {
		id: 'postgres',
		label: 'Postgres',
		title: 'Carga una tabla masiva',
		subtitle: 'Consultas por segundo. 100 filas x 100 consultas paralelas',
		unit: 'queries/s',
		competitors: [
			{
				name: 'Bun',
				version: 'v1.2.22',
				value: 28571,
				formattedValue: '28,571',
				pct: 100,
				isWinner: true,
				logoUrl: '/images/brands/bun.svg',
			},
			{
				name: 'Node.js',
				version: 'v24.8.0',
				value: 14522,
				formattedValue: '14,522',
				pct: 50.8,
				isWinner: false,
			},
			{
				name: 'Deno',
				version: 'v2.5.1',
				value: 11169,
				formattedValue: '11,169',
				pct: 39.1,
				isWinner: false,
			},
		],
	},
	websockets: {
		id: 'websockets',
		label: 'WebSockets',
		title: 'Tiempo real con alta concurrencia',
		subtitle: 'Mensajes por segundo con 10,000 conexiones websocket activas',
		unit: 'msg/s',
		competitors: [
			{
				name: 'Bun',
				version: 'v1.2.22',
				value: 1250000,
				formattedValue: '1,250,000',
				pct: 100,
				isWinner: true,
				logoUrl: '/images/brands/bun.svg',
			},
			{
				name: 'Node.js',
				version: 'v24.8.0',
				value: 410000,
				formattedValue: '410,000',
				pct: 32.8,
				isWinner: false,
			},
			{
				name: 'Deno',
				version: 'v2.5.1',
				value: 680000,
				formattedValue: '680,000',
				pct: 54.4,
				isWinner: false,
			},
		],
	},
}

// --- Main Section Component ---

export function DeveloperExperience() {
	const [activeTab, setActiveTab] = useState<BenchmarkTab>('postgres')
	const [hoveredTab, setHoveredTab] = useState<BenchmarkTab | null>(null)

	const currentBenchmark = BENCHMARK_DATA[activeTab]

	return (
		<Container as="section" id="developer-experience" variant="section" className="relative">
			{/* Bottom Grid Layout - Left Copy, Right Interactive Benchmark */}
			<div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full mt-16 text-left relative z-10">
				{/* Left Column: Feature points (5 cols) */}
				<div className="lg:col-span-5 flex flex-col gap-8">
					<div className="space-y-3">
						<h2 className="text-h3 md:text-h2 font-semibold tracking-tight text-foreground leading-tight">
							El runtime de Javascript, reinventado.
						</h2>
					</div>

					<p className="text-body-sm md:text-body-md text-muted-foreground leading-relaxed">
						Codenity Stack corre de forma nativa sobre **Bun**. Al evitar el overhead histórico de
						Node.js.
					</p>

					{/* Bullet Features */}
					<ul className="flex flex-col gap-4">
						{[
							{
								title: 'HMR instantáneo y sin fricciones',
							},
							{
								title: 'Concurrencia extrema en Edge',
							},
							{
								title: 'Consumo ultra-bajo de RAM',
							},
						].map((feat, i) => (
							<motion.li
								key={i}
								initial={{ opacity: 0, x: -10 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.4, delay: i * 0.1 }}
								className="flex items-start gap-3"
							>
								<span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-800 text-zinc-300 mt-0.5 flex-shrink-0">
									<Icon name="circle-check" size="xs" />
								</span>
								<div>
									<h4 className="text-body-xs font-semibold text-foreground leading-snug">
										{feat.title}
									</h4>
								</div>
							</motion.li>
						))}
					</ul>
				</div>

				{/* Right Column: Interactive Benchmark (7 cols) */}
				<div className="lg:col-span-7 w-full flex flex-col gap-5">
					{/* Minimalist Tab Selectors */}
					<div className="flex p-1 bg-zinc-900/50 rounded-lg w-full max-w-lg mx-auto md:mx-0 overflow-x-auto no-scrollbar ring-1 ring-white/5">
						{(Object.keys(BENCHMARK_DATA) as BenchmarkTab[]).map((tabKey) => {
							const isSelected = activeTab === tabKey
							const label = BENCHMARK_DATA[tabKey].label

							return (
								<button
									type="button"
									key={tabKey}
									onClick={() => setActiveTab(tabKey)}
									onMouseEnter={() => setHoveredTab(tabKey)}
									onMouseLeave={() => setHoveredTab(null)}
									className={cn(
										'relative px-4 py-2 text-xs md:text-sm font-medium rounded-md transition-all duration-300 flex-1 whitespace-nowrap text-center outline-none select-none cursor-pointer z-10',
										isSelected ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
									)}
								>
									{/* Active Pill Background */}
									{isSelected && (
										<motion.div
											layoutId="activeTabPill"
											className="absolute inset-0 bg-zinc-800 rounded-md shadow-sm ring-1 ring-white/10"
											transition={{ type: 'spring', stiffness: 400, damping: 30 }}
										/>
									)}
									<span className="relative z-10">{label}</span>
								</button>
							)
						})}
					</div>

					{/* Benchmark Card */}
					<div className="bg-card border border-border/40 rounded-2xl p-6 md:p-8 relative overflow-hidden flex flex-col justify-between min-h-[420px]">
						{/* Subtle top glow line */}
						<div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-pink-500/20 to-transparent" />

						{/* Header Information */}
						<div className="space-y-2 z-10">
							<AnimatePresence mode="wait">
								<motion.div
									key={activeTab}
									initial={{ opacity: 0, y: -5 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: 5 }}
									transition={{ duration: 0.25 }}
								>
									<h3 className="text-body-xs md:text-body-sm font-bold text-white tracking-tight flex items-center gap-2">
										{currentBenchmark.title}
									</h3>
									<p className="text-[10px] md:text-body-2xs text-muted-foreground/80 font-medium">
										{currentBenchmark.subtitle}
									</p>
								</motion.div>
							</AnimatePresence>
						</div>

						{/* Minimalist Leaderboard List */}
						<div className="flex flex-col gap-5 mt-8 mb-6 z-10 w-full max-w-sm mx-auto md:mx-0">
							<AnimatePresence mode="popLayout">
								<motion.div
									key={activeTab}
									initial={{ opacity: 0, y: -10 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: 10 }}
									transition={{ duration: 0.3 }}
									className="flex flex-col gap-4"
								>
									{currentBenchmark.competitors
										.slice()
										.sort((a, b) => b.value - a.value)
										.map((comp, index) => {
											// Colors from the image: Blue, Teal, Green
											const colorClass =
												index === 0
													? 'bg-[#3b82f6]' // Blue
													: index === 1
														? 'bg-[#14b8a6]' // Teal
														: 'bg-[#22c55e]' // Green

											return (
												<div key={comp.name} className="flex items-center justify-between group">
													<div className="flex items-center gap-4">
														<span className="text-muted-foreground/60 font-mono text-sm w-4 text-right">
															{index + 1}
														</span>
														<div className={cn('w-2.5 h-2.5 rounded-full', colorClass)} />
														<div className="flex items-center gap-2">
															<span className="font-medium text-foreground text-sm md:text-base tracking-wide">
																{comp.name}
															</span>
															{/* Version visible on hover or always if preferred, let's keep it subtle */}
															<span className="text-[10px] text-muted-foreground/40 font-mono hidden md:inline-block opacity-0 group-hover:opacity-100 transition-opacity">
																{comp.version}
															</span>
														</div>
													</div>
													<div className="flex items-center gap-1.5">
														<span className="font-mono text-sm md:text-base text-muted-foreground/80">
															{comp.formattedValue}
														</span>
														<span className="text-[10px] text-muted-foreground/40 font-mono">
															{currentBenchmark.unit}
														</span>
													</div>
												</div>
											)
										})}
								</motion.div>
							</AnimatePresence>
						</div>

						{/* Footer Link */}
						<div className="mt-8 pt-3 border-t border-border/10 flex justify-center items-center z-10">
							<a
								href="#architecture"
								className="text-body-2xs font-mono text-muted-foreground flex items-center gap-1 group"
							>
								Ver detalles de arquitectura
								<motion.span
									className="inline-block"
									animate={{ x: [0, 3, 0] }}
									transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
								>
									→
								</motion.span>
							</a>
						</div>
					</div>
				</div>
			</div>
		</Container>
	)
}
