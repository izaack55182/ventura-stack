import { Container } from '@/components/ui/container'
import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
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
		subtitle: 'Peticiones procesadas por segundo (Hono en Bun vs Express en Node/Deno)',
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
		<Container
			as="section"
			id="developer-experience"
			variant="section"
			className="relative"
		>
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
						Codenity Stack corre de forma nativa sobre **Bun**. Al evitar el overhead histórico de Node.js.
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
								<div className="h-5 w-5 rounded-full border border-brand-red/20 flex items-center justify-center mt-0.5 flex-shrink-0">
									<div className="h-2 w-2 rounded-full bg-brand-red" />
								</div>
								<div>
									<h4 className="text-body-xs font-semibold text-foreground leading-snug">{feat.title}</h4>
								</div>
							</motion.li>
						))}
					</ul>
				</div>

				{/* Right Column: Interactive Benchmark (7 cols) */}
				<div className="lg:col-span-7 w-full flex flex-col gap-5">
					{/* Tab Pill Selectors */}
					<div className="flex p-1.5 border border-border/40 rounded-xl w-full max-w-lg mx-auto md:mx-0 overflow-x-auto no-scrollbar">
						{(Object.keys(BENCHMARK_DATA) as BenchmarkTab[]).map((tabKey) => {
							const isSelected = activeTab === tabKey
							const label = BENCHMARK_DATA[tabKey].label

							return (
								<button
									key={tabKey}
									onClick={() => setActiveTab(tabKey)}
									onMouseEnter={() => setHoveredTab(tabKey)}
									onMouseLeave={() => setHoveredTab(null)}
									className={cn(
										'relative px-4 py-2 text-body-2xs font-mono rounded-lg transition-all duration-300 flex-1 whitespace-nowrap text-center outline-none select-none cursor-pointer',
										isSelected ? 'text-pink-400 font-semibold' : 'text-muted-foreground'
									)}
								>
									{/* Glow/Pill Background on Select */}
									{isSelected && (
										<motion.div
											layoutId="activeTabGlow"
											className="absolute inset-0 bg-white/5 border border-white/10 rounded-lg"
											transition={{ type: 'spring', stiffness: 380, damping: 30 }}
										/>
									)}
									<span className="relative z-10">{label}</span>

									{/* Active Underline Pill */}
									{isSelected && (
										<motion.div
											layoutId="activeTabUnderline"
											className="absolute bottom-0 left-4 right-4 h-[2px] bg-pink-500"
											transition={{ type: 'spring', stiffness: 380, damping: 30 }}
										/>
									)}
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

						{/* Interactive Bar Grid */}
						<div className="grid grid-cols-3 gap-4 md:gap-8 items-end h-56 mt-8 relative px-2 md:px-4 z-10 border-b border-border/20 pb-4">
							<AnimatePresence mode="popLayout">
								{currentBenchmark.competitors.map((comp) => {
									const isBun = comp.name === 'Bun'

									return (
										<div key={comp.name} className="flex flex-col items-center h-full justify-end relative">
											{/* Numeric value floating on top of the bar */}
											<motion.div
												key={`${activeTab}-${comp.name}-val`}
												initial={{ opacity: 0, y: 10 }}
												animate={{ opacity: 1, y: 0 }}
												transition={{ delay: 0.25, duration: 0.3 }}
												className={cn(
													'text-[10px] md:text-body-2xs font-mono font-bold mb-2.5 px-2 py-0.5 rounded-md tracking-tight',
													isBun
														? 'text-pink-400 bg-pink-500/10 border border-pink-500/20'
														: 'text-muted-foreground bg-white/5'
												)}
											>
												{comp.formattedValue}
											</motion.div>

											{/* Bar */}
											<div className="w-full max-w-[55px] md:max-w-[75px] h-full flex items-end relative group">
												<motion.div
													key={`${activeTab}-${comp.name}-bar`}
													initial={{ height: 0 }}
													animate={{ height: `${comp.pct}%` }}
													transition={{ type: 'spring', stiffness: 100, damping: 15, delay: 0.1 }}
													className={cn(
														'w-full rounded-t-xl relative flex flex-col justify-end transition-all duration-300',
														isBun
															? 'bg-gradient-to-t from-pink-500 to-[#ff9ec8]'
															: 'bg-zinc-800'
													)}
												>
													{/* Dumpling Icon Overlay inside Bun's Bar */}
													{isBun && (
														<div className="absolute inset-x-0 bottom-4 flex justify-center pointer-events-none">
															<motion.img
																src="/images/brands/bun.svg"
																alt="Bun logo"
																className="w-7 h-7 md:w-9 md:h-9"
																animate={{ y: [0, -3, 0] }}
																transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
															/>
														</div>
													)}
												</motion.div>
											</div>
										</div>
									)
								})}
							</AnimatePresence>
						</div>

						{/* Labels below the bars */}
						<div className="grid grid-cols-3 gap-4 md:gap-8 items-center text-center mt-3 z-10 px-2 md:px-4">
							{currentBenchmark.competitors.map((comp) => {
								const isBun = comp.name === 'Bun'
								const isNode = comp.name === 'Node.js'
								const isDeno = comp.name === 'Deno'

								const logoSrc = isBun
									? '/images/brands/bun.svg'
									: isNode
										? '/images/brands/nodejs.svg'
										: isDeno
											? '/images/brands/deno.svg'
											: undefined

								return (
									<div key={comp.name} className="flex flex-col items-center">
										<div className="text-body-2xs font-mono font-bold text-foreground flex items-center justify-center gap-1.5">
											{logoSrc && (
												<img
													src={logoSrc}
													alt={comp.name}
													className="w-4 h-4 object-contain"
												/>
											)}
											<span>{comp.name}</span>
										</div>
										<span className="text-[9px] md:text-[10px] font-mono text-muted-foreground/50 mt-0.5">
											{comp.version}
										</span>
									</div>
								)
							})}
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
