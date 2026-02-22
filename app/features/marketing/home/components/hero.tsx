
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RetroGrid } from "@/components/ui/retro-grid";
import { cn } from "@/lib/utils";
import { STACK_PILLS } from "../constants";
import { useColorScheme } from "@/routes/resource/color-scheme";
import { Icon } from "@/components/ui/icon";
import { motion } from "motion/react";

export function Hero() {
    const theme = useColorScheme();


    return (
        <section className="relative flex min-h-svh w-full flex-col items-center justify-center pb-6 px-4 text-center overflow-hidden">

            {/* Background grid with edge fade */}
            <RetroGrid className="opacity-40" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background z-[1]" />

            <div className="relative z-10 flex flex-col items-center gap-8 max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000">

                {/* Version badge */}
                <Badge
                    variant="secondary"
                    className="gap-2 rounded-full px-5 py-2 text-sm cursor-pointer hover:bg-muted border-border/50 transition-none"
                >
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse shadow-[0_0_8px_2px_rgba(249,115,22,0.5)]" />
                    En Desarrollo • Building in Public
                    <Icon name="arrow-right" className="h-3 w-3" />
                </Badge>

                {/* Headline */}
                <h1 className="text-5xl md:text-7xl lg:text-[110px] font-black tracking-tighter leading-[0.9] text-foreground">
                    Crea <span className="text-sky-400">experiencias</span>
                    <br />
                    digitales de <span className="text-emerald-400">alto nivel.</span>
                </h1>

                {/* Subtext */}
                <p className="max-w-3xl text-base md:text-xl text-muted-foreground leading-relaxed">
                    Impulsado por el open-source <span className="text-foreground font-black tracking-tight underline decoration-sky-400/30 decoration-2 underline-offset-4">Codenity Stack</span>.
                    Potenciado por herramientas modernas para convertir tu visión en una realidad global e instantánea.
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 mt-2">
                    <Button
                        size="lg"
                        disabled
                        className="h-14 px-12 rounded-xl gap-2 text-base font-bold bg-primary/40 text-primary-foreground/40 border border-primary/10 shadow-none cursor-not-allowed"
                    >
                        Accesible Próximamente
                    </Button>
                </div>

                {/* Stack icons - Vibrant & Larger */}
                <div className="flex flex-col items-center gap-6 mt-12">

                    <span
                        className="text-[22px] font-mono italic text-muted-foreground/60"
                        style={{ fontVariationSettings: '"CASL" 1, "CRSV" 1' }}
                    >
                        Creado con:
                    </span>
                    <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
                        {STACK_PILLS.map((pill) => (
                            <div
                                key={pill.label}
                                className="group relative flex items-center justify-center w-20 h-20 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-[transform,shadow] duration-500 hover:border-white/30 hover:bg-white/[0.08] hover:-translate-y-2 hover:shadow-[0_15px_30px_-10px_rgba(255,255,255,0.15)]"
                            >
                                {/* Inner Glow Background */}
                                <div className={cn(
                                    "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl",
                                    pill.glow
                                )} />

                                <div className="relative z-10 transition-transform duration-500 group-hover:scale-110 brightness-110 dark:brightness-125">
                                    <img
                                        src={pill.logo}
                                        alt={pill.label}
                                        className="w-12 h-12 object-contain"
                                    />
                                </div>

                                {/* Tooltip */}
                                <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-3 py-2 rounded-xl bg-popover border border-border text-[10px] font-black uppercase tracking-[2px] text-popover-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none translate-y-3 group-hover:translate-y-0 shadow-2xl z-20 whitespace-nowrap">
                                    {pill.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}