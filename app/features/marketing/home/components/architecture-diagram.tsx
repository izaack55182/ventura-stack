import { motion } from 'motion/react'
import * as React from 'react'
import { Button } from '@/components/ui/button'

// --- Lightweight fully-compatible Carousel API implementation ---

export interface CarouselApi {
	selectedScrollSnap: () => number
	on: (event: string, callback: () => void) => void
	scrollTo: (index: number) => void
}

interface CarouselProps {
	children: React.ReactNode
	setApi?: (api: CarouselApi) => void
	className?: string
	opts?: { loop?: boolean }
}

export function Carousel({ children, setApi, className }: CarouselProps) {
	const [current, setCurrent] = React.useState(0)

	// Count how many children CarouselContent has
	const contentChild = React.Children.toArray(children).find(
		(child) => React.isValidElement(child) && (child.type as any).name === 'CarouselContent'
	) as React.ReactElement<any> | undefined

	const count = contentChild ? React.Children.count(contentChild.props.children) : 3
	const listeners = React.useRef<Record<string, (() => void)[]>>({})

	const api: CarouselApi = React.useMemo(
		() => ({
			selectedScrollSnap: () => current,
			on: (event, callback) => {
				if (!listeners.current[event]) listeners.current[event] = []
				listeners.current[event].push(callback)
			},
			scrollTo: (index: number) => {
				let target = index
				if (target < 0) target = count - 1
				if (target >= count) target = 0
				setCurrent(target)
			},
		}),
		[current, count]
	)

	React.useEffect(() => {
		if (setApi) {
			setApi(api)
		}
	}, [setApi, api])

	React.useEffect(() => {
		if (listeners.current['select']) {
			listeners.current['select'].forEach((cb) => cb())
		}
	}, [current])

	return (
		<div className={`relative ${className}`}>
			{React.Children.map(children, (child) => {
				if (React.isValidElement(child)) {
					return React.cloneElement(child as React.ReactElement<any>, { current })
				}
				return child
			})}
		</div>
	)
}

export function CarouselContent({
	children,
	current,
}: {
	children: React.ReactNode
	current?: number
}) {
	return (
		<div className="relative overflow-hidden w-full rounded-[2.5rem]">
			<div
				className="flex transition-transform duration-500 ease-out"
				style={{ transform: `translateX(-${(current || 0) * 100}%)` }}
			>
				{children}
			</div>
		</div>
	)
}

export function CarouselItem({ children }: { children: React.ReactNode }) {
	return <div className="min-w-full w-full flex-shrink-0 select-none">{children}</div>
}

// --- Main Section Component ---

export function ArchitectureDiagram() {
	const [api, setApi] = React.useState<CarouselApi>()
	const [current, setCurrent] = React.useState(0)

	React.useEffect(() => {
		if (!api) return
		setCurrent(api.selectedScrollSnap())
		api.on('select', () => {
			setCurrent(api.selectedScrollSnap())
		})
	}, [api])

	// Mapped to existing high-quality developer SVG logos in public/images/brands to avoid broken assets
	const col1 = [
		{ name: 'React Router', src: '/images/brands/reactrouter.svg' },
		{ name: 'BiomeJS', src: '/images/brands/biomejs.svg' },
		{ name: 'Tailwind CSS', src: '/images/brands/tailwindcss.svg' },
	]
	const col2 = [
		{ name: 'TypeScript', src: '/images/brands/typescript.svg' },
		{ name: 'Vitest', src: '/images/brands/vitest.svg' },
		{ name: 'Zod', src: '/images/brands/zod.svg' },
	]
	const col4 = [
		{ name: 'Cloudflare', src: '/images/brands/cloudflare.svg' },
		{ name: 'Postgres', src: '/images/brands/postgresql.svg' },
		{ name: 'Bun', src: '/images/brands/bun.svg' },
	]
	const col5 = [
		{ name: 'Node.js', src: '/images/brands/nodejs.svg' },
		{ name: 'Deno', src: '/images/brands/deno.svg' },
		{ name: 'Spring Boot', src: '/images/brands/spring.svg' },
	]

	const caseStudies = [
		{
			id: 1,
			title: 'SaaS Engine',
			description:
				'Optimizamos el flujo de captación en frío mediante automatización para generar un pipeline de $1M.',
			bg: 'bg-[#ff6000]',
			buttonText: 'Explorar solución',
		},
		{
			id: 2,
			title: 'AI-CRM Integration',
			description:
				'Aumentamos la conversión de leads en un 40% implementando seguimiento de señales en tiempo real.',
			bg: 'bg-[#0c1b33]',
			buttonText: 'Ver resultados',
		},
		{
			id: 3,
			title: 'E-commerce Scale',
			description:
				'Triplicamos la tasa de respuesta en campañas de salida mejorando la capacidad operativa del equipo.',
			bg: 'bg-[#004d2c]',
			buttonText: 'Ver impacto',
		},
	]

	return (
		<section className="w-full bg-[#fcfcfc] py-44 px-6 md:px-12 lg:px-20 border-b border-border">
			<div className="max-w-[1550px] mx-auto border border-black/[0.04] rounded-[3rem] overflow-hidden bg-white shadow-[0_22px_70px_-25px_rgba(0,0,0,0.05)] relative transition-all duration-700">
				{/* Refined Grid - Proportions [1fr, 1fr, 1.8fr, 1fr, 1fr] */}
				<div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1.8fr_1fr_1fr] border-l border-t border-black/[0.04]">
					{/* COLUMN 1-2 (Integrated Tech Stack) */}
					<div className="flex flex-col bg-[#fcfcfc]">
						{col1.map((l) => (
							<LogoCell key={l.name} src={l.src} alt={l.name} />
						))}
					</div>
					<div className="flex flex-col bg-[#fcfcfc]">
						{col2.map((l) => (
							<LogoCell key={l.name} src={l.src} alt={l.name} />
						))}
					</div>

					{/* FEATURED CAROUSEL SECTION (Generic Project Archetypes) */}
					<div className="flex flex-col items-center justify-center p-8 bg-white relative z-20 min-h-[460px]">
						<Carousel
							setApi={setApi}
							className="w-full max-w-[420px] mx-auto"
							opts={{ loop: true }}
						>
							<CarouselContent>
								{caseStudies.map((study) => (
									<CarouselItem key={study.id}>
										<div
											className={`${study.bg} rounded-[2.5rem] p-10 lg:p-12 space-y-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] transition-all duration-500 min-h-[250px] flex flex-col justify-between`}
										>
											<h3 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">
												{study.title}
											</h3>
											<p className="text-lg lg:text-xl text-white font-medium leading-[1.4]">
												{study.description}
											</p>
										</div>
										<div className="mt-8 flex flex-col items-start px-2">
											<Button className="bg-black hover:bg-zinc-800 text-white rounded-full px-8 py-5 h-auto text-sm font-bold shadow-2xl transition-all hover:scale-105 active:scale-95 group/btn border-none cursor-pointer">
												{study.buttonText}{' '}
												<span className="ml-2 group-hover/btn:translate-x-1 transition-transform inline-block">
													→
												</span>
											</Button>
										</div>
									</CarouselItem>
								))}
							</CarouselContent>
						</Carousel>

						{/* Circle Pagination Pattern */}
						<div className="mt-12 flex gap-2.5">
							{caseStudies.map((_, i) => (
								<button
									type="button"
									key={i}
									onClick={() => api?.scrollTo(i)}
									className={`size-3.5 rounded-full transition-all duration-500 flex items-center justify-center cursor-pointer ${
										current === i
											? 'bg-zinc-800 scale-110 shadow-sm'
											: 'bg-zinc-200 hover:bg-zinc-300'
									}`}
								/>
							))}
						</div>
					</div>

					{/* COLUMN 4-5 (Integrated Infra) */}
					<div className="flex flex-col bg-[#fcfcfc]">
						{col4.map((l) => (
							<LogoCell key={l.name} src={l.src} alt={l.name} />
						))}
					</div>
					<div className="flex flex-col bg-[#fcfcfc]">
						{col5.map((l) => (
							<LogoCell key={l.name} src={l.src} alt={l.name} />
						))}
					</div>
				</div>
			</div>
		</section>
	)
}

function LogoCell({ src, alt }: { src: string; alt: string }) {
	return (
		<div className="flex items-center justify-center p-8 aspect-square border-r border-b border-black/[0.04] hover:bg-slate-100 transition-all duration-500 group relative overflow-hidden">
			<div className="absolute top-2 right-2 size-1 bg-black/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
			<img
				src={src}
				alt={alt}
				className="max-w-[70%] lg:max-w-[80%] h-auto transition-all duration-700 opacity-100 grayscale-0 transition-all group-hover:scale-105 transform-gpu"
			/>
		</div>
	)
}
