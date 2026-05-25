import { Container } from '@/components/ui/container'
import { Icon } from '@/components/ui/icon'
import { motion } from 'motion/react'
import { FEATURES } from '../constants'
import { Button } from '@/components/ui/button'

export function Features() {
    return (
        <Container
            as="section"
            id="features"
            variant="section"
            className="relative overflow-hidden scroll-mt-32"
        >
            <div className="flex flex-col items-center justify-center text-center gap-8 max-w-4xl mx-auto select-none">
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
                                className="flex items-center gap-3.5 px-6 py-2.5 rounded-full  bg-card-interactive font-mono text-body-xs tracking-tight text-foreground shadow-sm transition-all duration-300 hover:scale-[1.02] cursor-default"
                            >
                                <Icon name={feature.icon} size="sm" className={feature.color} />
                                <span className="font-medium">{feature.label}</span>
                            </div>
                        </motion.div>
                    ))}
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
                        <div className="w-full bg-card border border-border rounded-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] font-mono text-[11px] sm:text-[12px] leading-relaxed text-left relative overflow-hidden select-none">
                            <div className="flex flex-col gap-1 text-zinc-800 dark:text-zinc-200 leading-normal">
                                <div>
                                    <span className="text-purple-600 dark:text-purple-400 font-medium">type</span>{' '}
                                    <span className="text-sky-600 dark:text-sky-400">User</span> = &#123; name:{' '}
                                    <span className="text-orange-600 dark:text-orange-400">string</span>; balance:{' '}
                                    <span className="text-orange-600 dark:text-orange-400">number</span> &#125;;
                                </div>
                                <div className="mt-1.5">
                                    <span className="text-purple-600 dark:text-purple-400 font-medium">function</span>{' '}
                                    <span className="text-yellow-600 dark:text-yellow-400 font-medium">getBalance</span>
                                    <span className="text-zinc-500 dark:text-zinc-400">(</span>
                                    user: <span className="text-sky-600 dark:text-sky-400">User</span>
                                    <span className="text-zinc-500 dark:text-zinc-400">):</span>{' '}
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
                                    <span className="text-zinc-500 dark:text-zinc-400">(</span>
                                    <span className="text-yellow-600 dark:text-yellow-400 font-medium font-mono">getBalance</span>
                                    <span className="text-zinc-500 dark:text-zinc-400">(&#123;</span> name:{' '}
                                    <span className="text-emerald-600 dark:text-emerald-400">"Alice"</span>, balance:{' '}
                                    <span className="text-orange-600 dark:text-orange-400">42</span>{' '}
                                    <span className="text-zinc-500 dark:text-zinc-400">&#125;));</span>
                                </div>
                                <div className="mt-3.5 border-t border-zinc-100 dark:border-zinc-900 pt-2 text-zinc-400 dark:text-zinc-500 font-mono text-[10px] uppercase tracking-wide">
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
