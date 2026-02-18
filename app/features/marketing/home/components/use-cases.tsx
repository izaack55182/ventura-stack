import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
    USE_CASES_DATA,
    ECOMMERCE_PRODUCTS,
    DASHBOARD_BARS
} from "../constants";

// ── Visuals ───────────────────────────────────────────────────────────────────

function SaaSVisual() {
    return (
        <div className="w-full h-full flex flex-col gap-2 p-4 font-mono text-xs">
            {/* Top bar */}
            <div className="flex items-center gap-1.5 mb-1">
                <span className="w-2 h-2 rounded-full bg-red-500/60" />
                <span className="w-2 h-2 rounded-full bg-yellow-500/60" />
                <span className="w-2 h-2 rounded-full bg-green-500/60" />
                <span className="ml-2 text-muted-foreground/40 text-[10px]">routes/_app.tsx</span>
            </div>
            {/* Fake code */}
            <div className="flex flex-col gap-1 text-[11px] leading-relaxed">
                <div><span className="text-purple-600 dark:text-purple-400">export</span> <span className="text-sky-600 dark:text-sky-400">async function</span> <span className="text-yellow-600 dark:text-yellow-300">loader</span><span className="text-neutral-500 dark:text-white/50">{"({ request }) {"}</span></div>
                <div className="pl-4"><span className="text-sky-600 dark:text-sky-400">const</span> <span className="text-neutral-900 dark:text-white/90">user</span> <span className="text-neutral-500 dark:text-white/50">= await</span> <span className="text-yellow-600 dark:text-yellow-300">requireAuth</span><span className="text-neutral-500 dark:text-white/50">(request)</span></div>
                <div className="pl-4"><span className="text-sky-600 dark:text-sky-400">const</span> <span className="text-neutral-900 dark:text-white/90">plan</span> <span className="text-neutral-500 dark:text-white/50">= await</span> <span className="text-yellow-600 dark:text-yellow-300">getBillingPlan</span><span className="text-neutral-500 dark:text-white/50">(user)</span></div>
                <div className="pl-4"><span className="text-purple-600 dark:text-purple-400">return</span> <span className="text-yellow-600 dark:text-yellow-300">json</span><span className="text-neutral-500 dark:text-white/50">{"({ user, plan })"}</span></div>
                <div className="text-neutral-500 dark:text-white/50">{"}"}</div>
            </div>
            {/* User card using Shadcn Card component for inner card too? Maybe keep as is for visual fidelity to original design unless asked to refactor ALL divs to cards */}
            <div className="mt-auto flex items-center gap-3 rounded-lg border border-border bg-muted/30 px-3 py-2">
                <div className="w-6 h-6 rounded-full bg-sky-500/30 border border-sky-500/40 flex items-center justify-center text-sky-400 text-[10px] font-bold">A</div>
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
        <div className="w-full h-full flex flex-col gap-2 p-4 font-mono text-xs">
            <div className="text-[10px] text-muted-foreground/50 uppercase tracking-widest mb-1">Product listing · 3 items</div>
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
                        <span className="text-[9px] text-muted-foreground/50 font-mono">{p.ms}</span>
                        <span className="text-[11px] text-foreground/90 font-semibold">{p.price}</span>
                    </div>
                </motion.div>
            ))}
            <div className="mt-auto flex items-center justify-between border-t border-border pt-2">
                <span className="text-[10px] text-muted-foreground/50">Total response time</span>
                <span className="text-[11px] text-orange-400 font-semibold">~23ms globally</span>
            </div>
        </div>
    );
}

function DashboardVisual() {
    return (
        <div className="w-full h-full flex flex-col gap-3 p-4 font-mono text-xs">
            <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground/50 uppercase tracking-widest">Live metrics</span>
                <span className="flex items-center gap-1.5 text-[10px] text-emerald-400">
                    <motion.span
                        className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                    />
                    streaming
                </span>
            </div>
            {/* Mini stats */}
            <div className="grid grid-cols-3 gap-2">
                {[
                    { label: "P99", value: "1.4ms", color: "text-emerald-400" },
                    { label: "RPS", value: "142k", color: "text-sky-400" },
                    { label: "Uptime", value: "99.99%", color: "text-emerald-400" },
                ].map((s) => (
                    <div key={s.label} className="rounded-md border border-border bg-muted/20 px-2 py-1.5 flex flex-col gap-0.5">
                        <span className="text-[9px] text-muted-foreground/50">{s.label}</span>
                        <span className={cn("text-[11px] font-semibold", s.color)}>{s.value}</span>
                    </div>
                ))}
            </div>
            {/* Bar chart */}
            <div className="flex-1 flex items-end gap-1">
                {DASHBOARD_BARS.map((h, i) => (
                    <motion.div
                        key={i}
                        className="flex-1 rounded-t-sm"
                        style={{ background: i === DASHBOARD_BARS.length - 1 ? "#34d399" : "rgba(52,211,153,0.2)" }}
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

// Map the constant data to the visual components
const USE_CASES = USE_CASES_DATA.map((item, i) => {
    let visual: React.ReactNode = null;
    if (i === 0) visual = <SaaSVisual />;
    else if (i === 1) visual = <EcommerceVisual />;
    else if (i === 2) visual = <DashboardVisual />;

    return {
        ...item,
        visual
    };
});

// ── Section ───────────────────────────────────────────────────────────────────

export function UseCases() {
    return (
        <section className="w-full border-t border-border px-4 py-24 bg-background">
            <div className="mx-auto max-w-6xl flex flex-col gap-16">

                {/* Header */}
                <div className="flex flex-col gap-4 max-w-xl">
                    <motion.p
                        className="font-mono text-xs uppercase tracking-[3px] text-muted-foreground"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                    >
                        What we build
                    </motion.p>
                    <motion.h2
                        className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-tight"
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        Solutions that{" "}
                        <span className="text-sky-400">s</span>
                        <span className="text-green-400">c</span>
                        <span className="text-yellow-400">a</span>
                        <span className="text-orange-400">l</span>
                        <span className="text-pink-400">e</span>
                        <span className="text-red-400">.</span>
                    </motion.h2>
                    <motion.p
                        className="text-sm text-muted-foreground leading-relaxed"
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                    >
                        From startups to global enterprises. We build scalable, custom solutions
                        using this exact high-performance foundation.
                    </motion.p>
                </div>

                {/* Cards */}
                <div className="flex flex-col gap-4">
                    {USE_CASES.map((uc, i) => (
                        <motion.div
                            key={uc.number}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <Card className={cn("group relative grid md:grid-cols-2 gap-0 overflow-hidden", uc.border)}>
                                {/* Gradient glow top-left */}
                                <div className={cn("absolute inset-0 bg-gradient-to-br pointer-events-none opacity-60", uc.glow, "to-transparent")} />

                                {/* Left: text */}
                                <div className="relative flex flex-col gap-5 p-8 md:p-10">
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-[10px] text-muted-foreground/50">{uc.number}</span>
                                        <span className={cn("font-mono text-[10px] uppercase tracking-widest", uc.accent)}>
                                            {uc.tag}
                                        </span>
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground leading-tight whitespace-pre-line">
                                        {uc.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {uc.description}
                                    </p>
                                    {/* Highlights */}
                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {uc.highlights.map((h) => (
                                            <Badge
                                                key={h}
                                                variant="outline"
                                                className="font-mono text-[10px] text-muted-foreground border-border bg-muted/30 px-2.5 py-1 rounded-md"
                                            >
                                                {h}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>

                                {/* Right: visual */}
                                <div className={cn(
                                    "relative border-l border-border bg-muted/10 min-h-[220px] md:min-h-0",
                                    "flex items-stretch"
                                )}>
                                    {uc.visual}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
