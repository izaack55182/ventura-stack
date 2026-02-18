import { motion, useScroll, useTransform, useMotionValueEvent, type MotionValue } from "motion/react";
import { Safari } from "@/components/ui/safari";
import { useState, useEffect, useRef, memo, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Loader2, AlertCircle, Zap, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CHART_DATA, LIVE_ROUTES, MINI_METRICS } from "../constants";

// ── Slow App — estado controlado por scroll ───────────────────────────────────

function LoadingSection({
    children,
    isLoading,
    delay = 0
}: {
    children: React.ReactNode;
    isLoading: boolean;
    delay?: number;
}) {
    // Si no ha empezado a cargar, no mostramos nada o mostramos un placeholder vacío?
    // Asumimos que isLoading true = spinner, isLoading false = content
    return (
        <div className="relative h-full">
            <div className={cn(
                "transition-opacity duration-500",
                isLoading ? "opacity-20 blur-sm pointer-events-none" : "opacity-100 blur-0"
            )}>
                {children}
            </div>
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="bg-background/80 backdrop-blur-sm rounded-lg p-3 shadow-lg flex flex-col items-center gap-2 border border-border animate-in fade-in zoom-in-95 duration-300">
                        <Loader2 className="w-5 h-5 text-primary animate-spin" />
                        <span className="text-[10px] font-medium text-muted-foreground">Loading data...</span>
                    </div>
                </div>
            )}
        </div>
    );
}

const SlowAppPreview = memo(function SlowAppPreview({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
    const [progress, setProgress] = useState(0);
    useMotionValueEvent(scrollProgress, "change", setProgress);

    const bundlingWidth = useTransform(scrollProgress, [0, 0.2], ["0%", "100%"]);

    const isBundling = progress < 0.2;
    const isMetricsLoading = progress < 0.4;
    const isChartLoading = progress < 0.6;
    const isRoutesLoading = progress < 0.8;

    const routes = [
        { method: "GET", path: "/", ms: "480ms" },
        { method: "GET", path: "/api/users", ms: "920ms" },
        { method: "POST", path: "/api/data", ms: "1200ms" },
    ];

    return (
        <div className="w-full h-full bg-muted/10 flex flex-col font-sans text-sm relative overflow-hidden">
            {/* Topbar */}
            <div className="bg-background/80 border-b border-border px-4 py-2 flex items-center justify-between shrink-0 z-30 relative backdrop-blur-sm">
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-md bg-muted flex items-center justify-center text-muted-foreground text-[10px] font-bold">N</div>
                    <span className="text-xs font-semibold text-muted-foreground">legacy-stack.app</span>
                </div>
                <Badge variant="secondary" className="text-[10px] px-2.5 py-0.5 h-auto">
                    Legacy Stack
                </Badge>
            </div>

            <div className="flex-1 p-3 flex flex-col gap-3 overflow-hidden">
                {/* Initial Bundling State */}
                {isBundling ? (
                    <div className="flex-1 flex flex-col items-center justify-center gap-4 animate-in fade-in duration-500">
                        <Loader2 className="w-8 h-8 text-muted-foreground animate-spin" />
                        <span className="text-xs text-muted-foreground font-medium">Bundling... please wait</span>
                        <div className="w-48 bg-muted rounded-full h-1.5 overflow-hidden">
                            <motion.div
                                className="h-full bg-muted-foreground/50 rounded-full"
                                style={{ width: bundlingWidth }}
                            />
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Metrics Section */}
                        <div className="h-[84px] shrink-0">
                            <LoadingSection isLoading={isMetricsLoading}>
                                <div className="grid grid-cols-4 gap-2 h-full">
                                    {[
                                        { label: "Req / sec", value: "1.2k" },
                                        { label: "P99 Latency", value: "920ms" },
                                        { label: "Cold Start", value: "4.2s" },
                                        { label: "Error Rate", value: "2.4%" },
                                    ].map((m) => (
                                        <div key={m.label} className="bg-card rounded-lg border border-border p-2.5 flex flex-col justify-between">
                                            <div className="text-[9px] text-muted-foreground mb-1">{m.label}</div>
                                            <div className="text-base font-bold text-muted-foreground leading-none">{m.value}</div>
                                            <div className="h-1 w-full bg-muted rounded-full mt-auto overflow-hidden">
                                                <div className="h-full bg-destructive/50 rounded-full w-1/4" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </LoadingSection>
                        </div>

                        <div className="grid grid-cols-2 gap-2 flex-1 min-h-0">
                            {/* Chart Section */}
                            <div className="h-full">
                                <LoadingSection isLoading={isChartLoading}>
                                    <div className="bg-card rounded-lg border border-border p-3 flex flex-col h-full">
                                        <div className="text-[10px] font-semibold text-muted-foreground mb-2">Requests · Last 12mo</div>
                                        <div className="flex items-end gap-1 flex-1">
                                            {[18, 22, 19, 25, 21, 28, 24, 30, 26, 29, 27, 31].map((val, i) => (
                                                <div key={i} className="flex-1 rounded-t-sm bg-muted" style={{ height: `${(val / 31) * 100}%` }} />
                                            ))}
                                        </div>
                                    </div>
                                </LoadingSection>
                            </div>

                            {/* Routes Section */}
                            <div className="h-full">
                                <LoadingSection isLoading={isRoutesLoading}>
                                    <div className="bg-card rounded-lg border border-border p-3 h-full overflow-hidden">
                                        <div className="text-[10px] font-semibold text-muted-foreground mb-2">Requests</div>
                                        <div className="flex flex-col gap-1.5">
                                            {routes.map((r, i) => (
                                                <div key={i} className="flex items-center gap-2 px-2 py-1 rounded-md border border-transparent hover:bg-muted/50">
                                                    <Badge variant="secondary" className="font-mono text-[9px] px-1.5 py-0 h-5 min-w-[32px] justify-center">
                                                        {r.method}
                                                    </Badge>
                                                    <span className="text-[10px] text-muted-foreground font-mono flex-1 truncate">{r.path}</span>
                                                    <span className="text-[10px] text-destructive font-medium">{r.ms}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </LoadingSection>
                            </div>
                        </div>
                    </>
                )}
            </div>

            <div className="bg-background/80 border-t border-border px-4 py-1.5 flex items-center gap-3 shrink-0 backdrop-blur-sm">
                {["Node 18", "Webpack", "Express"].map((tech) => (
                    <Badge key={tech} variant="outline" className="text-[9px] px-2 py-0 h-5 font-normal text-muted-foreground bg-muted/30">
                        {tech}
                    </Badge>
                ))}
                <div className="ml-auto flex items-center gap-1">
                    <Badge variant="destructive" className="text-[9px] px-2 py-0.5 h-auto gap-1">
                        <AlertCircle className="w-3 h-3" />
                        Slow
                    </Badge>
                </div>
            </div>
        </div>
    );
});

// ── Fast App — siempre lista ──────────────────────────────────────────────────

const FastAppPreview = memo(function FastAppPreview({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
    const [progress, setProgress] = useState(0);
    useMotionValueEvent(scrollProgress, "change", setProgress);

    // 0.0 → 0.02 = "Connecting..." (igual que el slow en start)
    // > 0.02 = Instant load!
    const isLoading = progress < 0.02;

    const maxVal = Math.max(...CHART_DATA);
    const [barHeights, setBarHeights] = useState(CHART_DATA.map(() => 0));
    const [activeRoute, setActiveRoute] = useState(0);

    // Solo animar barras si ya cargó
    useEffect(() => {
        if (!isLoading) {
            const t = setTimeout(() => setBarHeights(CHART_DATA), 100);
            return () => clearTimeout(t);
        } else {
            setBarHeights(CHART_DATA.map(() => 0));
        }
    }, [isLoading]);

    useEffect(() => {
        if (!isLoading) {
            const interval = setInterval(() => setActiveRoute((p) => (p + 1) % LIVE_ROUTES.length), 1600);
            return () => clearInterval(interval);
        }
    }, [isLoading]);

    return (
        <div className="w-full h-full bg-muted/20 flex flex-col font-sans text-sm relative overflow-hidden">
            {/* Overlay Loading State - Skeleton */}
            {isLoading && (
                <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] z-20 flex flex-col p-4 gap-4 animate-pulse">
                    <div className="flex items-center justify-between border-b border-border pb-3">
                        <div className="flex items-center gap-2">
                            <div className="h-5 w-6 bg-muted rounded-md" />
                            <div className="h-4 w-24 bg-muted rounded-md" />
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                        {[1, 2, 3, 4].map(i => <div key={i} className="h-20 bg-muted rounded-lg" />)}
                    </div>
                    <div className="flex-1 grid grid-cols-2 gap-3">
                        <div className="bg-muted rounded-lg h-full" />
                        <div className="bg-muted rounded-lg h-full" />
                    </div>
                </div>
            )}

            {/* Topbar */}
            <div className="bg-background border-b border-border h-12 px-4 flex items-center justify-between shrink-0 sticky top-0 z-10 transition-opacity duration-300"
                style={{ opacity: isLoading ? 0.5 : 1 }}>
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600 shadow-sm shadow-indigo-500/20 flex items-center justify-center text-white text-[10px] font-bold">
                        R
                    </div>
                    <span className="text-xs font-semibold text-foreground">your-app.com</span>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                    <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400">Turbo Mode</span>
                </div>
            </div>

            <div className="flex-1 p-4 flex flex-col gap-4 overflow-hidden"
                style={{ opacity: isLoading ? 0 : 1, transition: 'opacity 0.3s ease-out' }}>

                {/* Metrics */}
                <div className="grid grid-cols-4 gap-3">
                    {MINI_METRICS.map((m) => (
                        <Card key={m.label} className="shadow-sm border-border/60 bg-card rounded-lg overflow-hidden">
                            <CardContent className="p-3">
                                <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">
                                    {m.label}
                                </p>
                                <div className="flex items-baseline justify-between">
                                    <span className="text-xl font-bold tracking-tight text-foreground">{m.value}</span>
                                    <span className="text-[10px] font-medium text-emerald-500">+12%</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Chart + Routes */}
                <div className="grid grid-cols-2 gap-3 flex-1 min-h-0">
                    {/* Chart */}
                    <Card className="shadow-sm border-border/60 bg-card rounded-lg flex flex-col overflow-hidden">
                        <CardHeader className="p-3 pb-2 border-b border-border/50">
                            <CardTitle className="text-xs font-medium text-foreground">Throughput</CardTitle>
                        </CardHeader>
                        <CardContent className="p-3 flex items-end gap-1.5 flex-1 w-full box-border">
                            {CHART_DATA.map((val, i) => (
                                <div key={i} className="flex-1 bg-indigo-500/10 rounded-sm relative group h-full transition-all duration-500">
                                    <div
                                        className={cn(
                                            "absolute bottom-0 inset-x-0 transition-all duration-500 rounded-sm",
                                            i === 11 ? "bg-indigo-500" : "bg-indigo-500/80 group-hover:bg-indigo-600"
                                        )}
                                        style={{ height: `${((barHeights[i] || 0) / maxVal) * 100}%` }}
                                    />
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Live Activity (Routes) */}
                    <Card className="shadow-sm border-border/60 bg-card rounded-lg flex flex-col overflow-hidden">
                        <CardHeader className="p-3 pb-2 border-b border-border/50 bg-muted/5">
                            <CardTitle className="text-xs font-medium text-foreground flex items-center justify-between">
                                <span>Live Activity</span>
                                <Badge variant="secondary" className="text-[9px] h-4 px-1 rounded-sm font-normal text-muted-foreground">Real-time</Badge>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0 flex flex-col overflow-hidden">
                            {LIVE_ROUTES.map((r, i) => (
                                <div key={i} className={cn(
                                    "flex items-center justify-between px-3 py-2.5 border-b border-border/50 last:border-0 hover:bg-muted/50 transition-colors cursor-default text-xs group",
                                    i === activeRoute && "bg-indigo-500/5"
                                )}>
                                    <div className="flex items-center gap-2 min-w-0">
                                        <Badge
                                            variant="outline"
                                            className={cn(
                                                "font-mono text-[9px] h-4 px-1 rounded-sm border-muted-foreground/20",
                                                r.method === "GET"
                                                    ? "text-blue-500 bg-blue-500/5 border-blue-200 dark:border-blue-900"
                                                    : "text-violet-500 bg-violet-500/5 border-violet-200 dark:border-violet-900"
                                            )}
                                        >
                                            {r.method}
                                        </Badge>
                                        <span className="font-mono text-muted-foreground truncate">{r.path}</span>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                        <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">{r.ms}</span>
                                        <div className={cn(
                                            "h-1.5 w-1.5 rounded-full shadow-[0_0_4px_rgba(0,0,0,0.1)]",
                                            r.status >= 400 ? "bg-red-500" : "bg-emerald-500"
                                        )} />
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Footer */}
            <div className="bg-background border-t border-border px-3 py-1.5 flex items-center justify-between text-[10px] text-muted-foreground sticky bottom-0 z-10">
                <div className="flex gap-2">
                    {["Bun 1.2", "RR7", "Workers"].map((tech) => (
                        <span key={tech} className="bg-muted/50 border border-border/50 px-1.5 py-0.5 rounded text-[9px] font-medium">
                            {tech}
                        </span>
                    ))}
                </div>
                <span className="ml-auto text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-1">
                    <Zap className="w-3 h-3 fill-current" />
                    Instant
                </span>
            </div>
        </div>
    );
});

// ── Section principal ─────────────────────────────────────────────────────────

export function DeveloperExperience() {
    const sectionRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    const clampedProgress = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);
    const [progressValue, setProgressValue] = useState(0);
    useMotionValueEvent(clampedProgress, "change", setProgressValue);

    const showStats = progressValue > 0.88;
    const statusLabel =
        progressValue < 0.3
            ? "bundling..."
            : progressValue < 0.6
                ? "loading..."
                : "ready (4.2s later)";

    const hintOpacity = useTransform(clampedProgress, [0.85, 0.9], [1, 0]);

    return (
        // h-[400vh] aumenta la duración del scroll
        <section ref={sectionRef} className="relative h-[400vh] w-full bg-background">
            <div className="sticky top-0 h-screen w-full px-4 flex items-center justify-center overflow-hidden">
                <div className="mx-auto max-w-7xl w-full flex flex-col gap-10">


                    {/* Header */}
                    <div className="flex flex-col items-center gap-3 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm"
                        >
                            The Edge Advantage
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6 }}
                            className="text-4xl md:text-5xl font-black tracking-tight text-foreground"
                        >
                            Performance that drives{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                                conversion.
                            </span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="max-w-xl text-base text-muted-foreground leading-relaxed"
                        >
                            We leverage Bun and Cloudflare Workers to eliminate delays.
                            Instant page loads mean better SEO, higher retention, and more sales for your business.
                        </motion.p>
                    </div>

                    {/* Two Safaris */}
                    <div className="grid lg:grid-cols-2 gap-8 items-start select-none">

                        {/* Left — Slow (scroll-driven) */}
                        <div className="flex flex-col gap-3 group/slow">
                            <div className="flex items-center gap-2 px-1">
                                <span className="text-sm font-semibold text-muted-foreground">Legacy Stack</span>
                                <Badge variant="destructive" className="text-[10px] px-2 py-0.5 h-auto">
                                    Slow
                                </Badge>
                                <span className="ml-auto text-[10px] text-muted-foreground font-mono transition-all duration-300 opacity-0 group-hover/slow:opacity-100">
                                    {statusLabel}
                                </span>
                            </div>
                            <div className="opacity-90 transition-all duration-500 hover:opacity-100 hover:scale-[1.01]">
                                <Safari url="legacy-app.com" className="w-full grayscale-[10%] shadow-lg">
                                    <SlowAppPreview scrollProgress={clampedProgress} />
                                </Safari>
                            </div>
                        </div>

                        {/* Right — Fast */}
                        <div className="flex flex-col gap-3 group/fast">
                            <div className="flex items-center gap-2 px-1">
                                <span className="text-sm font-semibold text-foreground">Your Stack</span>
                                <Badge variant="default" className="text-[10px] px-2 py-0.5 h-auto bg-emerald-500 hover:bg-emerald-600 border-0 flex items-center gap-1">
                                    <CheckCircle2 className="w-2.5 h-2.5" />
                                    Recommended
                                </Badge>
                                <span className="ml-auto text-[10px] text-emerald-500 font-mono font-semibold opacity-0 group-hover/fast:opacity-100 transition-opacity">
                                    ⚡ instant
                                </span>
                            </div>
                            <div className="transition-all duration-500 hover:scale-[1.01]">
                                <Safari url="your-app.com" className="w-full shadow-2xl shadow-indigo-500/10 ring-1 ring-indigo-500/10 dark:shadow-indigo-500/5">
                                    <FastAppPreview scrollProgress={clampedProgress} />
                                </Safari>
                            </div>
                        </div>
                    </div>

                    {/* Scroll hint */}
                    <motion.div
                        className="absolute bottom-10 inset-x-0 flex justify-center pointer-events-none"
                        style={{ opacity: hintOpacity }}
                    >
                        <div className="flex flex-col items-center gap-2 text-xs text-muted-foreground bg-background/50 backdrop-blur-md px-4 py-2 rounded-full border border-border/50 shadow-sm">
                            Keep scrolling to compare
                        </div>
                    </motion.div>

                    {/* Stats section removed per user request */}
                </div>
            </div>
        </section>
    );
}
