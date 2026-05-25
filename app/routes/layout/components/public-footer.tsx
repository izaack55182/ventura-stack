import { ColorSchemeSwitch } from '@/components/color-scheme-switch'
import { Link } from 'react-router'
import { Icon } from '@/components/ui/icon'

export function Footer() {
	return (
		<footer className="w-full border-t border-border bg-card-interactive py-16 text-left select-none relative overflow-hidden">
			<div className="container mx-auto px-6 max-w-[1240px]">

				{/* Top Grid: Brand Column + 2 Links Columns */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-border pb-12 mb-10">

					{/* Col 1: Brand details & Theme Selector */}
					<div className="flex flex-col gap-4">
						<div className="flex items-center gap-2 text-foreground font-bold text-lg">
							<Icon name="codenity-light" className="w-4 h-4 text-white" />
							<span className="tracking-tight text-neutral-800 font-semibold">Codenity</span>
						</div>
						<p className="text-[12px] text-zinc-500 dark:text-zinc-500 leading-relaxed max-w-[200px]">
							El stack de desarrollo definitivo optimizado para el Edge Global.
						</p>
						<div className="mt-2 w-fit">
							<ColorSchemeSwitch />
						</div>
					</div>

					{/* Col 2: Open-source components */}
					<div className="flex flex-col gap-3">
						<h4 className="text-[13px] font-bold text-neutral-800 dark:text-neutral-200">
							Open-source
						</h4>
						<ul className="space-y-2 text-[12px] font-semibold text-zinc-500 dark:text-zinc-400">
							<li><a href="https://reactrouter.com" target="_blank" rel="noreferrer" className="hover:text-neutral-800 dark:hover:text-white transition-colors">React Router v7</a></li>
							<li><a href="https://hono.dev" target="_blank" rel="noreferrer" className="hover:text-neutral-800 dark:hover:text-white transition-colors">Hono Middleware</a></li>
							<li><a href="https://bun.sh" target="_blank" rel="noreferrer" className="hover:text-neutral-800 dark:hover:text-white transition-colors">Bun Runtime</a></li>
							<li><a href="https://biomejs.dev" target="_blank" rel="noreferrer" className="hover:text-neutral-800 dark:hover:text-white transition-colors">Biome Linter</a></li>
						</ul>
					</div>

					{/* Col 3: Stack Sections */}
					<div className="flex flex-col gap-3">
						<h4 className="text-[13px] font-bold text-neutral-800 dark:text-neutral-200">
							Stack
						</h4>
						<ul className="space-y-2 text-[12px] font-semibold text-zinc-500 dark:text-zinc-400">
							<li><Link to="/#features" className="hover:text-neutral-800 dark:hover:text-white transition-colors">Características</Link></li>
							<li><Link to="/#use-cases" className="hover:text-neutral-800 dark:hover:text-white transition-colors">Casos de Uso</Link></li>
							<li><Link to="/#developer-experience" className="hover:text-neutral-800 dark:hover:text-white transition-colors">Experiencia DX</Link></li>
							<li><Link to="/#batteries" className="hover:text-neutral-800 dark:hover:text-white transition-colors">Baterías</Link></li>
							<li><Link to="/#architecture" className="hover:text-neutral-800 dark:hover:text-white transition-colors">Arquitectura</Link></li>
						</ul>
					</div>

				</div>

				{/* Bottom Bar: Clean centered Copyright */}
				<div className="flex items-center justify-center text-[12px] text-zinc-500 dark:text-zinc-500">
					<span className="font-medium select-none text-center">
						Copyright © 2026 Codenity. Todos los derechos reservados.
					</span>
				</div>

			</div>
		</footer>
	)
}
