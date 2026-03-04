import { motion } from 'motion/react'
import { ClientTweetCard } from '@/components/ui/client-tweet-card'
import { TESTIMONIAL_TWEETS } from '../constants'

export function Testimonials() {
    return (
        <section className="w-full px-4 py-12 md:py-24 lg:py-32 bg-background overflow-hidden relative" id="testimonials">
            {/* Decorative background blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-sky-500/10 dark:bg-sky-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="mx-auto max-w-[1400px] relative z-10">
                {/* Section Header */}
                <div className="mb-12 md:mb-20 flex flex-col items-center gap-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm"
                    >
                        Social Proof
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-foreground"
                    >
                        Respaldado por la{" "}
                        <span className="italic text-sky-400">
                            Comunidad
                        </span>
                        .
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base leading-relaxed"
                    >
                        Lo que dicen los creadores y líderes de la industria sobre las herramientas fundamentales que impulsan Codenity Stack hoy en día.
                    </motion.p>
                </div>

                {/* Masonry Grid layout for tweets */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 min-h-[400px]">
                    {TESTIMONIAL_TWEETS.map((id, index) => (
                        <motion.div
                            key={id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="break-inside-avoid"
                        >
                            <ClientTweetCard id={id} className="w-full shadow-lg dark:hover:border-border/80 hover:border-border transition-colors duration-300" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
