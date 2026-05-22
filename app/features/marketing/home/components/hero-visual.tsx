interface ToolNode {
	name: string
	logo: string
	positionClass: string
}

const TOOLS: ToolNode[] = [
	{
		name: 'React Router',
		logo: '/images/brands/reactrouter.svg',
		positionClass: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2',
	},
	{
		name: 'Hono',
		logo: '/images/brands/hono.svg',
		positionClass: 'top-[14.6%] right-[14.6%] translate-x-1/2 -translate-y-1/2',
	},
	{
		name: 'Cloudflare',
		logo: '/images/brands/cloudflare.svg',
		positionClass: 'top-1/2 right-0 translate-x-1/2 -translate-y-1/2',
	},
	{
		name: 'Tailwind CSS',
		logo: '/images/brands/tailwindcss.svg',
		positionClass: 'bottom-[14.6%] right-[14.6%] translate-x-1/2 translate-y-1/2',
	},
	{
		name: 'TypeScript',
		logo: '/images/brands/typescript.svg',
		positionClass: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2',
	},
	{
		name: 'Bun',
		logo: '/images/brands/bun.svg',
		positionClass: 'bottom-[14.6%] left-[14.6%] -translate-x-1/2 translate-y-1/2',
	},
	{
		name: 'Biome',
		logo: '/images/brands/biomejs.svg',
		positionClass: 'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2',
	},
	{
		name: 'Zod',
		logo: '/images/brands/zod.svg',
		positionClass: 'top-[14.6%] left-[14.6%] -translate-x-1/2 -translate-y-1/2',
	},
]

export function HeroVisual() {

	return (
		<div className="relative w-full aspect-square max-w-[280px] sm:max-w-[340px] md:max-w-[420px] lg:max-w-[440px] mx-auto flex items-center justify-center select-none overflow-visible">
			{/* Orbiting dashed rings in background */}
			<div className="absolute inset-0 rounded-full border border-dashed border-border/30 opacity-60 scale-100" />
			<div className="absolute inset-0 rounded-full border border-dashed border-border/20 opacity-40 scale-75" />
			<div className="absolute inset-0 rounded-full border border-dashed border-border/10 opacity-20 scale-50" />

			{/* Central Stack Logo */}
			<div className="relative z-10 p-5 md:p-6 rounded-full bg-card border border-border flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32">
				<img
					src={`/images/logo/codenity-dark.svg`}
					alt="Codenity Logo Symbol"
					className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain"
				/>
			</div>

			{/* Orbiting Tool badges */}
			{TOOLS.map((tool) => (
				<div
					key={tool.name}
					className={`absolute ${tool.positionClass} z-20 group`}
				>
					{/* Premium 3D Outer Ring & Elevating shadow */}
					<div
						className={`p-[1.5px] rounded-full 
							shadow-[0_3px_0_var(--color-shadow-3d),0_6px_12px_rgba(0,0,0,0.06)]
						`}
					>
						{/* Glossy Inner Button Face */}
						<div
							className={`p-2.5 sm:p-3 rounded-full flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14
								shadow-[inset_0_1.5px_2.5px_rgba(255,255,255,0.95),inset_0_-1.5px_2.5px_rgba(0,0,0,0.03)]
							`}
							title={tool.name}
						>
							<img
								src={tool.logo}
								alt={tool.name}
								className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 object-contain"
							/>
						</div>
					</div>
				</div>
			))}
		</div>
	)
}
