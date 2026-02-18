import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
    USE_CASES_DATA,
    ECOMMERCE_PRODUCTS,
    DASHBOARD_BARS
} from "../constants";

// ── Visuals ───────────────────────────────────────────────────────────────────

function SaaSVisual() {
    return (
        <div className="w-full h-full flex flex-col gap-2 p-5 font-mono text-xs">
            <div className="flex items-center gap-1.5 mb-1">
                <span className="w-2 h-2 rounded-full bg-red-500/60" />
                <span className="w-2 h-2 rounded-full bg-yellow-500/60" />
                <span className="w-2 h-2 rounded-full bg-green-500/60" />
                <span className="ml-2 text-muted-foreground/40 text-[10px]">routes/_app.tsx</span>
            </div>
            <div className="flex flex-col gap-1 text-[11px] leading-relaxed">
                <div>
                    <span className="text-purple-400">export </span>
                    <span className="text-sky-400">async function </span>
                    <span className="text-yellow-300">loader</span>
                    <span className="text-white/50">{"({ request }) {"}</span>
                </div>
                <div className="pl-4">
                    <span className="text-sky-400">const </span>
                    <span className="text-white/80">user </span>
                    <span className="text-white/50">= await </span>
                    <span className="text-yellow-300">requireAuth</span>
                    <span className="text-white/50">(request)</span>
                </div>
                <div className="pl-4">
                    <span className="text-sky-400">const </span>
                    <span className="text-white/80">plan </span>
                    <span className="text-white/50">= await </span>
                    <span className="text-yellow-300">getBillingPlan</span>
                    <span className="text-white/50">(user)</span>
                </div>
                <div className="pl-4">
                    <span className="text-purple-400">return </span>
                    <span className="text-yellow-300">json</span>
                    <span className="text-white/50">{"({ user, plan })"}</span>
                </div>
                <div className="text-white/50">{"}"}</div>
            </div>
            <div className="mt-auto flex items-center gap-3 rounded-lg border border-border bg-muted/20 px-3 py-2.5">
                <div className="w-7 h-7 rounded-full bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400 text-[10px] font-bold">A</div>
                <div className="flex flex-col gap-0.5">
                    <span className="text-[11px] text-foreground/80 font-medium">alice@acme.com</span>
                    <span className="text-[9px] text-sky-400">Pro Plan · Active</span>
                </div>
                <span className="ml-auto text-[9px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">✓ Auth</span>
            </div>
        </div>
    );
}

function EcommerceVisual() {
    return (
        <div className="w-full h-full flex flex-col gap-2 p-5 font-mono text-xs">
            <div className="text-[10px] text-muted-foreground/40 uppercase tracking-widest mb-1">Product listing · 3 items</div>
            {ECOMMERCE_PRODUCTS.map((p, i) => (
                <motion.div
                    key={p.name}
                    initial={{ opacity: 0, x: 8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.12, duration: 0.35 }}
                    className="flex items-center justify-between rounded-lg border border-border bg-muted/20 px-3 py-2"
                >
                    <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] text-foreground/80">{p.name}</span>
                        <span className="text-[9px] text-orange-400">{p.badge}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-[9px] text-muted-foreground/40">{p.ms}</span>
                        <span className="text-[11px] text-foreground/90 font-semibold">{p.price}</span>
                    </div>
                </motion.div>
            ))}
            <div className="mt-auto flex items-center justify-between border-t border-border pt-2">
                <span className="text-[10px] text-muted-foreground/40">Total response time</span>
                <span className="text-[11px] text-orange-400 font-semibold">~23ms globally</span>
            </div>
        </div>
    );
}

function DashboardVisual() {
    return (
        <div className="w-full h-full flex flex-col gap-3 p-5 font-mono text-xs">
            <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground/40 uppercase tracking-widest">Live metrics</span>
                <span className="flex items-center gap-1.5 text-[10px] text-emerald-400">
                    <motion.span
                        className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                    />
                    streaming
                </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
                {[
                    { label: "P99", value: "1.4ms", color: "text-emerald-400" },
                    { label: "RPS", value: "142k", color: "text-sky-400" },
                    { label: "Uptime", value: "99.99%", color: "text-emerald-400" },
                ].map((s) => (
                    <div key={s.label} className="rounded-md border border-border bg-muted/20 px-2 py-2 flex flex-col gap-0.5">
                        <span className="text-[9px] text-muted-foreground/40">{s.label}</span>
                        <span className={cn("text-[12px] font-semibold", s.color)}>{s.value}</span>
                    </div>
                ))}
            </div>
            <div className="flex-1 flex items-end gap-1">
                {DASHBOARD_BARS.map((h, i) => (
                    <motion.div
                        key={i}
                        className="flex-1 rounded-t-sm"
                        style={{ background: i === DASHBOARD_BARS.length - 1 ? "#34d399" : "rgba(52,211,153,0.15)" }}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 + i * 0.04, ease: "easeOut" }}
                    />
                ))}
            </div>
        </div>
    );
}

function MarketingVisual() {
    return (
        <div className="w-full h-full flex flex-col gap-4 p-5 font-sans">
            {/* Search Result */}
            <motion.div
                className="flex flex-col gap-1"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
            >
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-pink-500/10 flex items-center justify-center text-[10px] font-bold text-pink-500">
                        A
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] font-medium text-foreground">Acme Inc.</span>
                        <span className="text-[9px] text-muted-foreground">https://acme.com</span>
                    </div>
                </div>
                <div className="text-xs font-medium text-blue-400 mt-0.5 hover:underline cursor-pointer">
                    Acme Inc — Digital Experiences
                </div>
                <p className="text-[10px] text-muted-foreground/70 leading-snug max-w-[90%]">
                    We build brands that matter. Fast, accessible, and beautiful web experiences for forward-thinking companies.
                </p>
            </motion.div>

            {/* Social Card Preview */}
            <motion.div
                className="mt-auto rounded-lg border border-border bg-card overflow-hidden shadow-sm"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
            >
                <div className="h-20 bg-gradient-to-br from-pink-500/10 via-purple-500/5 to-orange-500/10 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 to-transparent" />
                    <div className="w-8 h-8 rounded-lg bg-background/40 backdrop-blur-md flex items-center justify-center border border-white/10 shadow-sm z-10">
                        <span className="text-lg">✨</span>
                    </div>
                </div>
                <div className="p-3 bg-muted/30 border-t border-border">
                    <div className="text-[10px] font-bold text-foreground">The New Standard</div>
                    <div className="text-[9px] text-muted-foreground mt-0.5 line-clamp-1">
                        Discover how we are redefining digital brand presence...
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

const VISUALS = [<MarketingVisual />, <SaaSVisual />, <EcommerceVisual />, <DashboardVisual />];

// ── Section ───────────────────────────────────────────────────────────────────

export function UseCases() {
    return (
        <section id="use-cases" className="w-full px-4 py-24 bg-background border-t border-border overflow-hidden">
            <div className="mx-auto max-w-6xl flex flex-col gap-16">

                {/* Header */}
                <div className="grid md:grid-cols-2 gap-8 items-end">
                    <div className="flex flex-col gap-4">
                        <motion.p
                            className="font-mono text-xs uppercase tracking-[3px] text-muted-foreground"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4 }}
                        >
                            Casos de Uso
                        </motion.p>
                        <motion.h2
                            className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-tight"
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            Soluciones que{" "}
                            <span className="text-orange-400">escalan.</span>
                        </motion.h2>
                    </div>
                    <motion.p
                        className="text-sm text-muted-foreground leading-relaxed md:max-w-sm md:ml-auto"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                    >
                        Desde startups hasta empresas globales. Este stack proporciona los cimientos
                        de alto rendimiento necesarios para cualquier tipo de plataforma moderna.
                    </motion.p>
                </div>

                {/* Use case rows — Bento Grid style */}
                <div className="grid md:grid-cols-3 gap-4">
                    {USE_CASES_DATA.map((uc, i) => (
                        <motion.div
                            key={uc.number}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className={cn(
                                "group relative overflow-hidden rounded-2xl border border-border bg-card",
                                "hover:shadow-md transition-all duration-300",
                                uc.className
                            )}
                        >
                            <div className="h-full flex flex-col">
                                {/* Gradient glow */}
                                <div className={cn(
                                    "absolute inset-0 bg-gradient-to-br pointer-events-none opacity-40",
                                    uc.glow, "to-transparent"
                                )} />

                                {/* Header Content */}
                                <div className="p-6 md:p-8 flex flex-col gap-4 relative z-10">
                                    <div className="flex items-center justify-between">
                                        <div className={cn(
                                            "font-mono text-[9px] uppercase tracking-widest border px-2 py-0.5 rounded-full inline-flex",
                                            uc.tagStyle ?? "text-muted-foreground border-border"
                                        )}>
                                            {uc.tag}
                                        </div>
                                        <span className="font-mono text-[10px] text-muted-foreground/30">{uc.number}</span>
                                    </div>

                                    <div>
                                        <h3 className="text-xl md:text-2xl font-bold tracking-tight text-foreground leading-tight whitespace-pre-line mb-3">
                                            {uc.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed max-w-[90%]">
                                            {uc.description}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-1.5">
                                        {uc.highlights.map((h) => (
                                            <span
                                                key={h}
                                                className="font-mono text-[9px] text-muted-foreground border border-border bg-muted/30 px-2 py-0.5 rounded-md"
                                            >
                                                {h}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Visual Container - Pushed to bottom/right */}
                                <div className="relative mt-auto h-[240px] w-full bg-muted/5 border-t border-border/50 group-hover:border-border/80 transition-colors">
                                    {VISUALS[i]}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}