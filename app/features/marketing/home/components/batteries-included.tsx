import { Container } from '@/components/ui/container'
import { motion } from 'motion/react'
import { BentoGrid, BentoCard } from '@/components/ui/bento-grid'

export function BatteriesIncluded() {
	return (
		<Container
			as="section"
			id="batteries"
			variant="section"
			className="relative overflow-hidden"
		>
			{/* Header */}
			<div className="flex flex-col gap-3 max-w-2xl mx-auto text-center mb-16 relative z-10 select-none">
				<motion.h2
					className="text-h2 md:text-h1 font-semibold tracking-tight text-foreground"
					initial={{ opacity: 0, y: 12 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: 0.1 }}
				>
					Baterías incluidas
				</motion.h2>
				<motion.p
					className="text-body-xs md:text-body-sm text-muted-foreground"
					initial={{ opacity: 0, y: 12 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: 0.15 }}
				>
					Las herramientas esenciales que necesitas para construir, probar y desplegar tus aplicaciones están todas incluidas.
				</motion.p>
			</div>

			{/* Bento Grid (Asymmetric Bento Layout - 3 columns, high rows) */}
			<BentoGrid className="grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[30rem] md:auto-rows-[28rem]">
				{/* 1. React Router v7 (WIDER: col-span-2) */}
				<BentoCard
					name="React Router v7"
					className="md:col-span-2"
					Icon={<img src="/images/brands/reactrouter.svg" alt="React Router" className="w-5 h-5 object-contain" />}
					description={
						<span className="block text-neutral-500 dark:text-neutral-400 text-body-2xs md:text-body-xs leading-relaxed mt-2 select-none">
							Framework robusto con Loaders, Actions y Streaming en tiempo real. Tipado seguro de extremo a extremo nativo.
						</span>
					}
					background={
						<div className="w-full max-w-[95%] grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
							{/* Left: Loader */}
							<div className="bg-card-interactive border border-border rounded-lg p-4 font-mono text-[11px] sm:text-[12px] leading-relaxed text-left shadow-sm select-none">
								<div className="text-zinc-450 dark:text-zinc-500 text-[9px] sm:text-[10px] mb-2.5 font-mono border-b border-zinc-200/60 dark:border-zinc-800/60 pb-1.5 flex items-center justify-between">
									<span>app/routes/users.tsx</span>
									<span className="text-[8px] bg-red-500/10 text-red-500 px-1.5 py-0.5 rounded font-sans uppercase font-bold">Loader</span>
								</div>
								<div>
									<span className="text-purple-600 dark:text-purple-400 font-medium">export async function</span>
									<span className="text-sky-600 dark:text-sky-400"> loader</span>
									<span className="text-zinc-500 dark:text-zinc-400">() {'{'}</span>
								</div>
								<div className="pl-4">
									<span className="text-sky-600 dark:text-sky-400">const</span>
									<span className="text-zinc-700 dark:text-zinc-200"> users </span>
									<span className="text-zinc-500 dark:text-zinc-400">= </span>
									<span className="text-purple-600 dark:text-purple-400 font-medium">await</span>
									<span className="text-zinc-700 dark:text-zinc-200"> db.query()</span>
								</div>
								<div className="pl-4">
									<span className="text-purple-600 dark:text-purple-400 font-medium">return</span>
									<span className="text-zinc-500 dark:text-zinc-400"> {'{ users }'}</span>
								</div>
								<div>
									<span className="text-zinc-500 dark:text-zinc-400">{'}'}</span>
								</div>
							</div>

							{/* Right: Component */}
							<div className="bg-card-interactive border border-border rounded-lg p-4 font-mono text-[11px] sm:text-[12px] leading-relaxed text-left shadow-sm select-none hidden md:block">
								<div className="text-zinc-450 dark:text-zinc-500 text-[9px] sm:text-[10px] mb-2.5 font-mono border-b border-zinc-200/60 dark:border-zinc-800/60 pb-1.5 flex items-center justify-between">
									<span>app/routes/users.tsx</span>
									<span className="text-[8px] bg-red-500/10 text-red-500 px-1.5 py-0.5 rounded font-sans uppercase font-bold">Component</span>
								</div>
								<div>
									<span className="text-purple-600 dark:text-purple-400 font-medium">export default function</span>
									<span className="text-sky-600 dark:text-sky-400"> Users</span>
									<span className="text-zinc-500 dark:text-zinc-400">() {'{'}</span>
								</div>
								<div className="pl-4">
									<span className="text-sky-600 dark:text-sky-400">const</span>
									<span className="text-zinc-500 dark:text-zinc-400"> {'{ users }'} </span>
									<span className="text-zinc-500 dark:text-zinc-400">= </span>
									<span className="text-sky-600 dark:text-sky-400">useLoaderData</span>
									<span className="text-zinc-550 dark:text-zinc-450">()</span>
								</div>
								<div className="pl-4">
									<span className="text-purple-600 dark:text-purple-400 font-medium">return</span>
									<span className="text-zinc-500 dark:text-zinc-400"> &lt;</span>
									<span className="text-blue-600 dark:text-blue-400">ul</span>
									<span className="text-zinc-550 dark:text-zinc-450">&gt;...&lt;/</span>
									<span className="text-blue-600 dark:text-blue-400">ul</span>
									<span className="text-zinc-550 dark:text-zinc-450">&gt;</span>
								</div>
								<div>
									<span className="text-zinc-500 dark:text-zinc-400">{'}'}</span>
								</div>
							</div>
						</div>
					}
				/>

				{/* 2. TypeScript E2E (NARROWER: col-span-1) */}
				<BentoCard
					name="TypeScript E2E"
					className="md:col-span-1"
					Icon={<img src="/images/brands/typescript.svg" alt="TypeScript" className="w-5 h-5 object-contain" />}
					description={
						<span className="block text-neutral-500 dark:text-neutral-400 text-body-2xs md:text-body-xs leading-relaxed mt-2 select-none">
							Seguridad total en tiempo de compilación y ejecución mediante validación estructurada con Zod.
						</span>
					}
					background={
						<div className="w-full max-w-[95%] bg-card-interactive border border-border rounded-lg p-4 font-mono text-[11px] sm:text-[12px] leading-relaxed text-left shadow-sm select-none mb-2">
							<div className="text-zinc-450 dark:text-zinc-500 text-[9px] sm:text-[10px] mb-2.5 font-mono border-b border-zinc-200/60 dark:border-zinc-800/60 pb-1.5 flex items-center justify-between">
								<span>models/user.ts</span>
								<span className="text-[8px] bg-blue-500/10 text-blue-500 px-1.5 py-0.5 rounded font-sans uppercase font-bold">Zod</span>
							</div>
							<div>
								<span className="text-purple-600 dark:text-purple-400 font-medium">const</span>
								<span className="text-zinc-700 dark:text-zinc-200"> userSchema </span>
								<span className="text-zinc-500 dark:text-zinc-400">= </span>
								<span className="text-sky-600 dark:text-sky-400">z</span>
								<span className="text-zinc-500 dark:text-zinc-400 font-medium">.object({'{'}</span>
							</div>
							<div className="pl-4">
								<span className="text-orange-600 dark:text-orange-400">name</span>
								<span className="text-zinc-500 dark:text-zinc-400">: </span>
								<span className="text-sky-600 dark:text-sky-400">z</span>
								<span className="text-zinc-500 dark:text-zinc-400 font-medium">.string(),</span>
							</div>
							<div className="pl-4">
								<span className="text-orange-600 dark:text-orange-400">email</span>
								<span className="text-zinc-500 dark:text-zinc-400">: </span>
								<span className="text-sky-600 dark:text-sky-400">z</span>
								<span className="text-zinc-500 dark:text-zinc-400 font-medium">.string().email(),</span>
							</div>
							<div>
								<span className="text-zinc-500 dark:text-zinc-400">{'}'})</span>
							</div>
						</div>
					}
				/>

				{/* 3. Hono Middleware (NARROWER: col-span-1) */}
				<BentoCard
					name="Hono Middleware"
					className="md:col-span-1"
					Icon={<img src="/images/brands/hono.svg" alt="Hono" className="w-5 h-5 object-contain" />}
					description={
						<span className="block text-neutral-500 dark:text-neutral-400 text-body-2xs md:text-body-xs leading-relaxed mt-2 select-none">
							Capa de middleware ultra-rápida y adaptable para interceptar, validar y optimizar peticiones en el servidor.
						</span>
					}
					background={
						<div className="w-full max-w-[95%] bg-card-interactive border border-border rounded-lg p-4 font-mono text-[11px] sm:text-[12px] leading-relaxed text-left shadow-sm select-none mb-2">
							<div className="text-zinc-450 dark:text-zinc-500 text-[9px] sm:text-[10px] mb-2.5 font-mono border-b border-zinc-200/60 dark:border-zinc-800/60 pb-1.5 flex items-center justify-between">
								<span>server.ts</span>
								<span className="text-[8px] bg-orange-500/10 text-orange-500 px-1.5 py-0.5 rounded font-sans uppercase font-bold text-center">Middleware</span>
							</div>
							<div>
								<span className="text-zinc-600 dark:text-zinc-400">app.</span>
								<span className="text-yellow-600 font-medium">use</span>
								<span className="text-zinc-500 dark:text-zinc-400">{`('*', async (c, next) => {`}</span>
							</div>
							<div className="pl-4">
								<span className="text-sky-600 dark:text-sky-400">const</span>
								<span className="text-zinc-700 dark:text-zinc-200"> start </span>
								<span className="text-zinc-500 dark:text-zinc-400">= </span>
								<span className="text-sky-600 dark:text-sky-400">Date</span>
								<span className="text-zinc-700 dark:text-zinc-200">.now()</span>
							</div>
							<div className="pl-4">
								<span className="text-purple-600 dark:text-purple-400 font-medium">await</span>
								<span className="text-sky-600 dark:text-sky-400"> next</span>
								<span className="text-zinc-550 dark:text-zinc-450">()</span>
							</div>
							<div className="pl-4">
								<span className="text-zinc-700 dark:text-zinc-300">c.header(</span>
								<span className="text-orange-600 dark:text-orange-400">'X-Time'</span>
								<span className="text-zinc-500 dark:text-zinc-400">, ... )</span>
							</div>
							<div>
								<span className="text-zinc-500 dark:text-zinc-400">{'}'})</span>
							</div>
						</div>
					}
				/>

				{/* 4. Biome Linter (WIDER: col-span-2) */}
				<BentoCard
					name="Biome Linter"
					className="md:col-span-2"
					Icon={<img src="/images/brands/biomejs.svg" alt="Biome" className="w-5 h-5 object-contain" />}
					description={
						<span className="block text-neutral-500 dark:text-neutral-400 text-body-2xs md:text-body-xs leading-relaxed mt-2 select-none">
							Formateador y linter ultra-rápido en Rust que unifica herramientas para un feedback instantáneo.
						</span>
					}
					background={
						<div className="w-full max-w-[95%] grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
							{/* Left: Linter execution */}
							<div className="bg-card-interactive border border-border rounded-lg p-4 font-mono text-[11px] sm:text-[12px] leading-relaxed text-left shadow-sm select-none">
								<div className="text-zinc-450 dark:text-zinc-500 text-[9px] sm:text-[10px] mb-2.5 font-mono border-b border-zinc-200/60 dark:border-zinc-800/60 pb-1.5 flex items-center justify-between">
									<span>Terminal</span>
									<span className="text-[7px] bg-sky-500/10 text-sky-500 px-1.5 py-0.5 rounded font-sans uppercase font-bold">Command</span>
								</div>
								<div>
									<span className="text-zinc-500 dark:text-zinc-400 font-semibold">$ </span>
									<span className="text-sky-600 dark:text-sky-400 font-medium">biome</span>
									<span className="text-zinc-500 dark:text-zinc-400"> check --fix</span>
								</div>
								<div className="mt-2 text-zinc-500 dark:text-zinc-400 leading-snug">
									<span className="text-emerald-600 dark:text-emerald-400 font-bold font-mono">✓</span> Checked 42 files in 140ms
								</div>
								<div className="text-zinc-500 dark:text-zinc-400 mt-1">
									<span className="text-emerald-600 dark:text-emerald-400 font-bold font-mono">✓</span> Formatted 2 files
								</div>
							</div>

							{/* Right: Mock Rounded Code Skeletons (Deno Code Linter style!) */}
							<div className="bg-card-interactive border border-border rounded-lg p-4 flex flex-col justify-between shadow-sm select-none hidden md:flex">
								<div className="text-zinc-450 dark:text-zinc-500 text-[9px] sm:text-[10px] mb-2.5 font-mono border-b border-zinc-200/60 dark:border-zinc-800/60 pb-1.5 flex items-center justify-between">
									<span>Linter Analysis</span>
									<span className="text-[7px] bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded font-sans uppercase font-bold font-mono">Passed</span>
								</div>
								{/* Rounded skeleton bars representing parsed file rows */}
								<div className="flex flex-col gap-2.5 my-1">
									<div className="flex gap-2 items-center">
										<span className="h-1.5 w-12 rounded-full bg-emerald-500/80" />
										<span className="h-1.5 w-24 rounded-full bg-zinc-200 dark:bg-zinc-800/60" />
									</div>
									<div className="flex gap-2 items-center">
										<span className="h-1.5 w-8 rounded-full bg-emerald-500/80" />
										<span className="h-1.5 w-32 rounded-full bg-zinc-200 dark:bg-zinc-800/60" />
									</div>
									<div className="flex gap-2 items-center">
										<span className="h-1.5 w-16 rounded-full bg-amber-500/80" />
										<span className="h-1.5 w-20 rounded-full bg-zinc-200 dark:bg-zinc-800/60" />
									</div>
									<div className="flex gap-2 items-center">
										<span className="h-1.5 w-10 rounded-full bg-emerald-500/80" />
										<span className="h-1.5 w-28 rounded-full bg-zinc-200 dark:bg-zinc-800/60" />
									</div>
								</div>
							</div>
						</div>
					}
				/>
			</BentoGrid>
		</Container>
	)
}
