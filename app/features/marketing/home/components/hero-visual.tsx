import { motion } from 'motion/react'
import { useTheme } from '@/routes/resource/color-scheme'

interface ToolNode {
	name: string
	logo: string
	positionClass: string
	colorGlow: string
}

const TOOLS: ToolNode[] = [
	{
		name: 'React Router',
		logo: '/images/brands/reactrouter.svg',
		positionClass: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2',
		colorGlow: 'rgba(239, 68, 68, 0.25)',
	},
	{
		name: 'Hono',
		logo: '/images/brands/hono.svg',
		positionClass: 'top-[14.6%] right-[14.6%] translate-x-1/2 -translate-y-1/2',
		colorGlow: 'rgba(245, 158, 11, 0.25)',
	},
	{
		name: 'Cloudflare',
		logo: '/images/brands/cloudflare.svg',
		positionClass: 'top-1/2 right-0 translate-x-1/2 -translate-y-1/2',
		colorGlow: 'rgba(249, 115, 22, 0.25)',
	},
	{
		name: 'Tailwind CSS',
		logo: '/images/brands/tailwindcss.svg',
		positionClass: 'bottom-[14.6%] right-[14.6%] translate-x-1/2 translate-y-1/2',
		colorGlow: 'rgba(6, 182, 212, 0.25)',
	},
	{
		name: 'TypeScript',
		logo: '/images/brands/typescript.svg',
		positionClass: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2',
		colorGlow: 'rgba(59, 130, 246, 0.25)',
	},
	{
		name: 'Bun',
		logo: '/images/brands/bun.svg',
		positionClass: 'bottom-[14.6%] left-[14.6%] -translate-x-1/2 translate-y-1/2',
		colorGlow: 'rgba(236, 72, 153, 0.25)',
	},
	{
		name: 'Biome',
		logo: '/images/brands/biomejs.svg',
		positionClass: 'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2',
		colorGlow: 'rgba(14, 165, 233, 0.25)',
	},
	{
		name: 'Zod',
		logo: '/images/brands/zod.svg',
		positionClass: 'top-[14.6%] left-[14.6%] -translate-x-1/2 -translate-y-1/2',
		colorGlow: 'rgba(30, 41, 59, 0.2)',
	},
]

export function HeroVisual() {
	const theme = useTheme()
	const logoSuffix = theme === 'dark' ? 'light' : 'dark'

	return (
		<div className="relative w-full aspect-square max-w-[280px] sm:max-w-[340px] md:max-w-[420px] lg:max-w-[440px] mx-auto flex items-center justify-center select-none overflow-visible">
			{/* Orbiting dashed rings in background - rotating slowly in opposing directions */}
			<div className="absolute inset-0 rounded-full border border-dashed border-border/30 opacity-60 scale-100 animate-[spin_100s_linear_infinite]" />
			<div className="absolute inset-0 rounded-full border border-dashed border-border/20 opacity-40 scale-75 animate-[spin_140s_linear_infinite_reverse]" />
			<div className="absolute inset-0 rounded-full border border-dashed border-border/10 opacity-25 scale-50 animate-[spin_180s_linear_infinite]" />

			{/* Center Ambient Glow */}
			<div className="absolute w-40 h-40 bg-primary/10 blur-[80px] rounded-full pointer-events-none z-0" />

			{/* Central Stack Logo */}
			<motion.div 
				className="relative z-10 p-5 md:p-6 rounded-full bg-card border border-border flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 shadow-[0_20px_50px_rgba(0,0,0,0.03)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
				animate={{ y: [0, -5, 0] }}
				transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
			>
				<img
					src={`/images/logo/codenity-${logoSuffix}.svg`}
					alt="Codenity Logo Symbol"
					className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain"
				/>
			</motion.div>

			{/* Orbiting Tool badges */}
			{TOOLS.map((tool, i) => (
				<motion.div
					key={tool.name}
					className={`absolute ${tool.positionClass} z-20 group`}
					animate={{ y: [0, -6, 0] }}
					transition={{
						duration: 3.5 + (i % 3) * 0.7,
						repeat: Infinity,
						ease: 'easeInOut',
						delay: i * 0.2,
					}}
				>
					{/* Colored Ambient Glow on Hover */}
					<div 
						className="absolute inset-0 rounded-full blur-[14px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
						style={{ backgroundColor: tool.colorGlow }}
					/>

					{/* Badge Container */}
					<div
						className="p-[1.5px] rounded-full bg-card border border-border shadow-[0_4px_12px_rgba(0,0,0,0.03)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-all duration-300 hover:scale-115 hover:-translate-y-1 cursor-default relative z-10"
					>
						{/* Glossy Inner Button Face */}
						<div
							className="p-2.5 sm:p-3 rounded-full flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-card shadow-[inset_0_1.5px_2.5px_rgba(255,255,255,0.05),inset_0_-1.5px_2.5px_rgba(0,0,0,0.02)]"
							title={tool.name}
						>
							<img
								src={tool.logo}
								alt={tool.name}
								className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 object-contain"
							/>
						</div>
					</div>

					{/* Interactive Brand Tooltip */}
					<div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 bg-zinc-950 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 shadow-sm border border-zinc-800 whitespace-nowrap z-50">
						{tool.name}
					</div>
				</motion.div>
			))}
		</div>
	)
}
