import { Container } from '@/components/ui/container'
import { Icon } from '@/components/ui/icon'
import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'

const STATS = [
    { value: '10x', label: 'Builds más rápidos optimizados por Bun' },
    { value: '0ms', label: 'Cold starts gracias al runtime Edge' },
    { value: '300+', label: 'Nodos globales para desplegar tu app' },
]

export function Features() {
    return (
        <Container
            as="section"
            id="features"
            variant="section"
            className="relative overflow-hidden scroll-mt-32"
        >
            <div className="flex flex-col gap-8 w-full select-none">
                {/* Header — two-column editorial layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start text-left">
                    {/* Left: Big headline */}
                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-h2 md:text-h1 font-semibold tracking-tight text-foreground leading-[1.05]"
                    >
                        Por qué construir sobre Codenity
                    </motion.h2>

                    {/* Right: Lead copy + stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex flex-col gap-8"
                    >
                        <div className="space-y-5">
                            <p className="text-body-md md:text-body-lg leading-relaxed text-muted-foreground">
                                <span className="text-foreground font-medium">
                                    El stack moderno corre nativo sobre Bun y el Edge.
                                </span>{' '}
                                Pero los stacks tradicionales arrastran el overhead de Node, dejando tus apps lentas y difíciles de escalar.
                            </p>
                            <p className="text-body-xs md:text-body-sm leading-relaxed text-muted-foreground/70 max-w-md">
                                Codenity Stack está diseñado para esta nueva realidad: aislamiento total, rendimiento óptimo en el Edge y control absoluto desde el primer commit.
                            </p>
                        </div>

                        {/* Stats list */}
                        <div className="flex flex-col divide-y divide-border/40">
                            {STATS.map((stat, i) => (
                                <motion.div
                                    key={stat.value}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                                    className="flex items-baseline gap-6 py-4"
                                >
                                    <span className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground tabular-nums w-20 shrink-0">
                                        {stat.value}
                                    </span>
                                    <span className="text-body-xs md:text-body-sm text-muted-foreground">
                                        {stat.label}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* TypeScript Integration Mockup Block */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center w-full mt-24 md:mt-32 pt-16  text-left">
                    {/* Left: Single Clean Code Card (Replacing multiple overlapping terminals) */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="w-full max-w-lg mx-auto lg:mx-0 pr-0 pb-0"
                    >
                        {/* Clean Dark Code Card Wrapper (No headers, pure code) */}
                        <div className="w-full bg-card border border-border rounded-2xl p-6 shadow-md font-mono text-xs sm:text-xs leading-relaxed text-left relative overflow-hidden select-none">
                            <div className="flex flex-col gap-1 text-foreground leading-normal">
                                <div>
                                    <span className="text-purple-600 dark:text-purple-400 font-medium">type</span>{' '}
                                    <span className="text-sky-600 dark:text-sky-400">User</span> = &#123; name:{' '}
                                    <span className="text-orange-600 dark:text-orange-400">string</span>; balance:{' '}
                                    <span className="text-orange-600 dark:text-orange-400">number</span> &#125;;
                                </div>
                                <div className="mt-1.5">
                                    <span className="text-purple-600 dark:text-purple-400 font-medium">function</span>{' '}
                                    <span className="text-yellow-600 dark:text-yellow-400 font-medium">getBalance</span>
                                    <span className="text-muted-foreground">(</span>
                                    user: <span className="text-sky-600 dark:text-sky-400">User</span>
                                    <span className="text-muted-foreground">):</span>{' '}
                                    <span className="text-orange-600 dark:text-orange-400">string</span> &#123;
                                </div>
                                <div className="pl-4">
                                    <span className="text-purple-600 dark:text-purple-400 font-medium">return</span>{' '}
                                    <span className="text-emerald-600 dark:text-emerald-400">`Balance: $$&#123;user.balance.toFixed(2)&#125;`</span>;
                                </div>
                                <div>&#125;</div>
                                <div className="mt-2.5">
                                    <span className="text-sky-600 dark:text-sky-400">console</span>.
                                    <span className="text-yellow-600 dark:text-yellow-400 font-medium">log</span>
                                    <span className="text-muted-foreground">(</span>
                                    <span className="text-yellow-600 dark:text-yellow-400 font-medium font-mono">getBalance</span>
                                    <span className="text-muted-foreground">(&#123;</span> name:{' '}
                                    <span className="text-emerald-600 dark:text-emerald-400">"Alice"</span>, balance:{' '}
                                    <span className="text-orange-600 dark:text-orange-400">42</span>{' '}
                                    <span className="text-muted-foreground">&#125;));</span>
                                </div>
                                <div className="mt-3.5 border-t border-border pt-2 text-muted-foreground font-mono text-[10px] uppercase tracking-wide">
									// Output: Balance: $42.00
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Marketing Copy + CTA */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex flex-col gap-6"
                    >
                        <div className="flex items-center gap-3.5">
                            <h3 className="text-h2 md:text-h1 font-semibold tracking-tight text-foreground inline-flex items-center gap-3.5 select-none">
                                Solo Corre
                                <img
                                    src="/images/brands/typescript.svg"
                                    alt="TypeScript Logo"
                                    className="w-10 h-10 md:w-12 md:h-12 object-contain select-none shrink-0"
                                />
                            </h3>
                        </div>
                        <p className="text-muted-foreground text-body-xs md:text-body-sm leading-relaxed max-w-lg">
                            Ejecuta archivos .ts y .tsx al instante con soporte nativo y compilación en tiempo real en Bun. Sin loaders, sin dependencias pesadas ni configuraciones complejas. ¡Simplemente funciona!
                        </p>
                        <Button
                            size="lg"
                            variant="outline"
                            className="w-fit"
                        >
                            Más sobre TypeScript en Bun
                            <span className="font-mono ml-1.5">&gt;</span>
                        </Button>
                    </motion.div>
                </div>
            </div>
        </Container>
    )
}
