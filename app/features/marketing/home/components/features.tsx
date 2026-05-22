import { Container } from '@/components/ui/container'
import { Icon } from '@/components/ui/icon'
import { motion } from 'motion/react'
import { FEATURES } from '../constants'
import { Button } from '@/components/ui/button'

export function Features() {
    return (
        <section
            id="features"
            className="w-full py-16 md:py-24 lg:py-32 bg-background overflow-hidden scroll-mt-32"
        >
            <Container size="large" className="px-4">
                <div className="flex flex-col items-center justify-center text-center gap-8 max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="space-y-4">
                        <motion.h2
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-h1 md:text-mega font-semibold tracking-tight text-foreground sm:whitespace-nowrap"
                        >
                            ¿Por qué <span className="text-blue-500">Codenity Stack</span>?
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-muted-foreground text-body-xs md:text-body-sm leading-relaxed max-w-xl mx-auto"
                        >
                            Codenity Stack te permite construir y desplegar aplicaciones ultra-rápidas con aislamiento total, rendimiento óptimo en el Edge y control absoluto.
                        </motion.p>
                    </div>

                    {/* Vertical Pills Stack */}
                    <div className="flex flex-col items-center gap-3.5 mt-4 w-full">
                        {FEATURES.map((feature, i) => (
                            <motion.div
                                key={feature.label}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.08 }}
                                className="w-fit"
                            >
                                <div
                                    className="flex items-center gap-3.5 px-6 py-2.5 rounded-full border border-border/80 bg-card-interactive font-mono text-body-xs tracking-tight text-foreground shadow-sm transition-all duration-300 hover:scale-[1.02] cursor-default"
                                >
                                    <Icon name={feature.icon} size="sm" className={feature.color} />
                                    <span className="font-medium">{feature.label}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* TypeScript Integration Mockup Block */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center w-full mt-24 md:mt-32 pt-16 border-t border-border/40 text-left">
                        {/* Left: Layered Mockups (Editor + Terminal) */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative w-full max-w-lg mx-auto lg:mx-0 pr-4 pb-16 lg:pb-12"
                        >
                            {/* Code Editor Mockup */}
                            <div className="w-full bg-[#faf8f5] border border-border/80 rounded-2xl shadow-lg p-5 pb-8 font-mono text-[11px] leading-relaxed relative overflow-hidden">
                                {/* Mac Window Dots */}
                                <div className="flex items-center gap-1.5 mb-4 border-b border-border/40 pb-3">
                                    <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                                    <span className="ml-2 text-zinc-400 font-sans text-[11px]">account.ts</span>
                                </div>
                                {/* Highlighted Code */}
                                <div className="flex flex-col gap-1 text-foreground/80 leading-normal">
                                    <div>
                                        <span className="text-purple-600 dark:text-purple-400">type</span>{' '}
                                        <span className="text-blue-600 dark:text-sky-400">User</span> = &#123; name:{' '}
                                        <span className="text-orange-600 dark:text-orange-400">string</span>; balance:{' '}
                                        <span className="text-orange-600 dark:text-orange-400">number</span> &#125;;
                                    </div>
                                    <div className="mt-1">
                                        <span className="text-purple-600 dark:text-purple-400">function</span>{' '}
                                        <span className="text-yellow-600 dark:text-yellow-400">getBalance</span>
                                        <span className="text-zinc-600 dark:text-zinc-400">(</span>
                                        user: <span className="text-blue-600 dark:text-sky-400">User</span>
                                        <span className="text-zinc-600 dark:text-zinc-400">):</span>{' '}
                                        <span className="text-orange-600 dark:text-orange-400">string</span> &#123;
                                    </div>
                                    <div className="pl-4">
                                        <span className="text-purple-600 dark:text-purple-400">return</span>{' '}
                                        <span className="text-emerald-600 dark:text-emerald-400">`Balance: $$&#123;user.balance.toFixed(2)&#125;`</span>;
                                    </div>
                                    <div>&#125;</div>
                                    <div className="mt-1">
                                        <span className="text-blue-600 dark:text-sky-400">console</span>.
                                        <span className="text-yellow-600 dark:text-yellow-400">log</span>
                                        <span className="text-zinc-600 dark:text-zinc-400">(</span>
                                        <span className="text-yellow-600 dark:text-yellow-400">getBalance</span>
                                        <span className="text-zinc-600 dark:text-zinc-400">(&#123;</span> name:{' '}
                                        <span className="text-emerald-600 dark:text-emerald-400">"Alice"</span>, balance:{' '}
                                        <span className="text-orange-600 dark:text-orange-400">42</span>{' '}
                                        <span className="text-zinc-600 dark:text-zinc-400">&#125;));</span>
                                    </div>
                                </div>
                            </div>

                            {/* Overlapping Terminal Mockup */}
                            <div className="absolute bottom-0 right-0 w-[90%] sm:w-[85%] bg-zinc-950 text-zinc-100 rounded-xl border border-zinc-850 shadow-2xl p-4 font-mono text-[11px] leading-relaxed">
                                {/* Mac Window Dots */}
                                <div className="flex items-center gap-1.5 mb-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                                </div>
                                {/* Terminal Lines */}
                                <div className="flex flex-col gap-1.5 font-mono text-zinc-300 text-left">
                                    <div>
                                        <span className="text-emerald-400 font-bold">$</span>{' '}
                                        <span className="text-sky-400">bun run account.ts</span>
                                    </div>
                                    <div className="text-zinc-400 pl-3">Balance: $42.00</div>
                                    <div className="mt-1">
                                        <span className="text-emerald-400 font-bold">$</span>{' '}
                                        <span className="text-sky-400">bun test</span>
                                    </div>
                                    <div className="text-zinc-400 pl-3">Check account.ts</div>
                                    <div className="text-emerald-400 flex items-center gap-1.5 font-bold pl-3">
                                        <span>✓</span> <span>Type check successful</span>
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
                                <h3 className="text-h2 md:text-h1 font-semibold tracking-tight text-foreground inline-flex items-center gap-3.5">
                                    Solo Corre
                                    <img
                                        src="/images/brands/typescript.svg"
                                        alt="TypeScript Logo"
                                        className="w-20 h-20 md:w-24 md:h-24 object-contain select-none shrink-0"
                                    />
                                </h3>

                            </div>
                            <p className="text-muted-foreground text-body-xs md:text-body-sm leading-relaxed max-w-lg">
                                Ejecuta archivos .ts y .tsx al instante con soporte nativo y compilación en tiempo real en Bun. Sin loaders, sin dependencias pesadas ni configuraciones complejas. ¡Simplemente funciona!
                            </p>
                            <Button
                                size="lg"
                                variant="outline"
                            >
                                Más sobre TypeScript en Bun
                                <span className="font-mono">&gt;</span>
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </Container>
        </section>
    )
}
