import { STRATEGIC_ADVANTAGES } from '../constants'

export function StrategicAdvantages() {
	return (
		<section className="w-full py-32 bg-white dark:bg-[#0c0c11] relative overflow-hidden transition-colors duration-500 border-t border-slate-200 dark:border-slate-800">
			{/* Dotted Background Pattern */}
			<div
				className="absolute inset-0 pointer-events-none opacity-[0.4] dark:opacity-[0.1]"
				style={{
					backgroundImage: `radial-gradient(#94a3b8 1px, transparent 1px)`,
					backgroundSize: '32px 32px'
				}}
			/>

			<div className="max-w-7xl mx-auto px-6 relative z-10">
				{/* ── HEADER ── */}
				<div className="mb-24">
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2b8ef0]/10 border border-[#2b8ef0]/20 mb-6 font-bold text-[10px] text-[#2b8ef0] uppercase tracking-widest">
						Ventaja Competitiva
					</div>
					<h2 className="text-6xl lg:text-[100px] font-riccione tracking-tighter text-black dark:text-white leading-[0.8] mb-8">
						Potencia <br />
						<span className="text-[#2b8ef0]">tu negocio</span>
					</h2>
					<p className="text-slate-500 dark:text-slate-400 text-xl lg:text-2xl max-w-2xl font-light leading-relaxed text-balance">
						Estrategias de ingeniería y diseño de alto rendimiento para maximizar tu conversión
						y consolidar tu autoridad digital.
					</p>
				</div>

				{/* ── BENEFITS GRID ── */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
					{STRATEGIC_ADVANTAGES.map((advantage) => (
						<div key={advantage.id} className="flex flex-col items-start group">
							{/* Simplified Icon Presentation */}
							<div className="h-24 mb-6 flex items-end">
								<BenefitIcon id={advantage.id} />
							</div>

							<h3 className="text-3xl font-riccione mb-4 text-black dark:text-white tracking-tight group-hover:text-[#2b8ef0] transition-colors">
								{advantage.title}
							</h3>
							<p className="text-slate-500 dark:text-slate-400 leading-relaxed font-light text-lg">
								{advantage.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}

function BenefitIcon({ id }: { id: string }) {
	switch (id) {
		case 'conversion':
			return (
				<svg
					width="90"
					height="90"
					viewBox="0 0 100 100"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
					className="group-hover:-translate-y-2 transition-transform duration-500"
				>
					<title>Icono de imán para conversión</title>
					<path
						d="M25 55 V 40 A 25 25 0 0 1 75 40 V 55"
						fill="none"
						stroke="currentColor"
						strokeWidth="20"
						className="text-black dark:text-white"
						transform="translate(4, 4)"
					/>
					<path
						d="M25 55 V 40 A 25 25 0 0 1 75 40 V 55"
						fill="none"
						stroke="white"
						strokeWidth="20"
						className="dark:stroke-[#0c0c11]"
					/>
					<path
						d="M15 55 V 40 A 35 35 0 0 1 85 40 V 55 M 35 55 V 40 A 15 15 0 0 1 65 40 V 55"
						fill="none"
						stroke="currentColor"
						strokeWidth="4"
						className="stroke-black dark:stroke-white"
					/>
					<rect
						x="15"
						y="55"
						width="20"
						height="12"
						fill="#2b8ef0"
						stroke="currentColor"
						strokeWidth="4"
						className="stroke-black dark:stroke-white"
					/>
					<rect
						x="65"
						y="55"
						width="20"
						height="12"
						fill="#2b8ef0"
						stroke="currentColor"
						strokeWidth="4"
						className="stroke-black dark:stroke-white"
					/>
					<rect
						x="42"
						y="75"
						width="16"
						height="16"
						transform="rotate(45 50 83)"
						fill="white"
						stroke="currentColor"
						strokeWidth="4"
						className="stroke-black dark:stroke-white dark:fill-[#0c0c11] group-hover:-translate-y-5 transition-transform duration-500"
					/>
					<path
						d="M50 70 V 60 M 42 74 L 38 64 M 58 74 L 62 64"
						stroke="#2b8ef0"
						strokeWidth="3"
						strokeLinecap="round"
						className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"
					/>
				</svg>
			)
		case 'scalability':
			return (
				<svg
					width="90"
					height="90"
					viewBox="0 0 100 100"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
					className="group-hover:-translate-y-2 transition-transform duration-500"
				>
					<title>Visualización de escalabilidad elástica</title>
					<path
						d="M50 50 L35 35 M50 50 L65 35 M50 50 L35 65 M50 50 L65 65"
						stroke="currentColor"
						strokeWidth="3"
						strokeDasharray="4 4"
						className="stroke-slate-400 dark:stroke-slate-600"
					/>
					<rect
						x="36"
						y="36"
						width="28"
						height="28"
						rx="4"
						fill="currentColor"
						className="text-black dark:text-white"
						transform="translate(3,3)"
					/>
					<rect
						x="36"
						y="36"
						width="28"
						height="28"
						rx="4"
						fill="#2b8ef0"
						stroke="currentColor"
						strokeWidth="4"
						className="stroke-black dark:stroke-white relative z-10"
					/>
					<rect
						x="16"
						y="16"
						width="18"
						height="18"
						rx="4"
						fill="white"
						stroke="currentColor"
						strokeWidth="3"
						className="stroke-black dark:stroke-white dark:fill-[#0c0c11] group-hover:-translate-x-2 group-hover:-translate-y-2 transition-transform duration-500"
					/>
					<rect
						x="66"
						y="16"
						width="18"
						height="18"
						rx="4"
						fill="white"
						stroke="currentColor"
						strokeWidth="3"
						className="stroke-black dark:stroke-white dark:fill-[#0c0c11] group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500"
					/>
					<rect
						x="16"
						y="66"
						width="18"
						height="18"
						rx="4"
						fill="white"
						stroke="currentColor"
						strokeWidth="3"
						className="stroke-black dark:stroke-white dark:fill-[#0c0c11] group-hover:-translate-x-2 group-hover:translate-y-2 transition-transform duration-500"
					/>
					<rect
						x="66"
						y="66"
						width="18"
						height="18"
						rx="4"
						fill="white"
						stroke="currentColor"
						strokeWidth="3"
						className="stroke-black dark:stroke-white dark:fill-[#0c0c11] group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500"
					/>
				</svg>
			)
		case 'authority':
			return (
				<svg
					width="90"
					height="90"
					viewBox="0 0 100 100"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
					className="group-hover:scale-110 group-hover:rotate-12 origin-center transition-all duration-500"
				>
					<title>Insignia de autoridad de marca</title>
					<path
						d="M50 8 L62 18 L78 16 L82 32 L96 40 L88 54 L96 68 L82 76 L78 92 L62 90 L50 100 L38 90 L22 92 L18 76 L4 68 L12 54 L4 40 L18 32 L22 16 L38 18 Z"
						fill="currentColor"
						className="text-black dark:text-white"
						transform="translate(3, 4)"
					/>
					<path
						d="M50 8 L62 18 L78 16 L82 32 L96 40 L88 54 L96 68 L82 76 L78 92 L62 90 L50 100 L38 90 L22 92 L18 76 L4 68 L12 54 L4 40 L18 32 L22 16 L38 18 Z"
						fill="#2b8ef0"
						stroke="currentColor"
						strokeWidth="3"
						className="stroke-black dark:stroke-white"
					/>
					<text
						x="50"
						y="61"
						fontFamily="Georgia, serif"
						fontWeight="900"
						fontSize="24"
						fill="white"
						textAnchor="middle"
						transform="rotate(-8 50 50)"
						className="dark:fill-[#0c0c11]"
					>
						New!
					</text>
				</svg>
			)
		default:
			return null
	}
}
