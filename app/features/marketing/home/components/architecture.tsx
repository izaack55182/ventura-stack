import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Icon } from '@/components/ui/icon'
import { ARCHITECTURE_POINTS } from '../constants'
import { EdgeActivity } from './edge-activity'

export function Architecture() {
	return (
		<section
			id="architecture"
			className="w-full border-t border-border bg-background py-12 md:py-32 overflow-hidden"
		>
			<Container size="large" className="px-4">
				<div className="grid md:grid-cols-2 gap-12 md:gap-12 items-stretch md:min-h-[500px]">
					{/* Left: copy */}
					<div className="flex flex-col gap-4 z-10">
						<div className="space-y-3">
							<h2 className="text-h2 md:text-h1 font-semibold tracking-tight text-foreground leading-tight">
								Tu aplicación vivirá en el <span className="text-brand-red">Edge Global.</span>
							</h2>
						</div>
						<p className="max-w-xl text-muted-foreground text-body-sm md:text-body-md leading-relaxed mix-blend-plus-lighter text-shadow-sm">
							Tu aplicación vivirá en el Edge Global. <br className="hidden md:block" />
							Cada ruta se ejecutará como un Worker nativo. <br className="hidden md:block" />
							Tus usuarios recibirán respuestas instantáneas desde el nodo más cercano, sin tocar un
							servidor central.
						</p>
						<ul className="flex flex-col gap-3 mt-4">
							{ARCHITECTURE_POINTS.map((item) => (
								<li key={item} className="flex items-center gap-3 text-body-xs text-foreground/80">
									<div className="h-1.5 w-1.5 rounded-full bg-brand-red flex-shrink-0 shadow-[0_0_8px_rgba(224,71,59,0.5)]" />
									{item}
								</li>
							))}
						</ul>
						<div className="pt-4">
							<Button
								variant="outline"
								size="sm"
							>
								<Icon name="globe" size="sm" className="text-foreground" />
								Explorar la red
							</Button>
						</div>
					</div>

					<EdgeActivity />
				</div>
			</Container>
		</section>
	)
}
