import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { Zap } from "lucide-react";
import { FEATURES, MINI_METRICS, CHART_DATA, LIVE_ROUTES } from "../constants";
import { useState, useEffect, memo } from "react";
import { MorphingText } from "@/components/ui/morphing-text";
import { Safari } from "@/components/ui/safari";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// ── Mini App Preview (va dentro del Safari) ──────────────────────────────────

// ── Mini App Preview (va dentro del Safari) ──────────────────────────────────


const AppPreview = memo(function AppPreview() {
    const [barHeights, setBarHeights] = useState(CHART_DATA.map(() => 0));
    const [activeRoute, setActiveRoute] = useState(0);

    useEffect(() => {
        const t = setTimeout(() => setBarHeights(CHART_DATA), 400);
        return () => clearTimeout(t);
    }, []);

    useEffect(() => {
        const interval = setInterval(
            () => setActiveRoute((p) => (p + 1) % LIVE_ROUTES.length),
            1800
        );
        return () => clearInterval(interval);
    }, []);

    const maxVal = Math.max(...CHART_DATA);

    return (
        <div className="w-full h-full bg-muted/20 flex flex-col font-sans text-sm pb-2">
            {/* Topbar - styled like a shadcn dashboard header */}
            <div className="bg-background border-b border-border h-12 px-4 flex items-center justify-between shrink-0 sticky top-0 z-10">
                {/* Logo/Team switcher mock */}
                <div className="flex items-center gap-2">
                    <div className="h-5 w-5 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-bold text-[10px]">
                        C
                    </div>
                    <span className="font-medium text-foreground text-xs">Codenity Inc.</span>
                    <span className="text-muted-foreground/30 text-xs">/</span>
                    <span className="font-medium text-foreground text-xs">Platform</span>
                </div>
                {/* Nav */}
                <div className="flex gap-4 text-xs font-medium text-muted-foreground">
                    <span className="text-foreground border-b-2 border-primary py-3.5">Overview</span>
                    <span className="hover:text-foreground transition-colors py-3.5 border-b-2 border-transparent">Deployments</span>
                    <span className="hover:text-foreground transition-colors py-3.5 border-b-2 border-transparent">Settings</span>
                </div>
                {/* User */}
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                    <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400">v2.4.0 Live</span>
                </div>
            </div>

            <div className="flex-1 p-4 flex flex-col gap-4 overflow-hidden">
                {/* Metrics Row */}
                <div className="grid grid-cols-4 gap-3">
                    {MINI_METRICS.map((m) => (
                        <Card key={m.label} className="shadow-sm border-border/60 bg-card rounded-lg overflow-hidden">
                            <CardContent className="p-3">
                                <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">
                                    {m.label}
                                </p>
                                <div className="flex items-baseline justify-between">
                                    <span className="text-xl font-bold tracking-tight">{m.value}</span>
                                    <span className={cn(
                                        "text-[10px] font-medium",
                                        m.change.startsWith("+") ? "text-emerald-500" : "text-emerald-500"
                                    )}>
                                        {m.change}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Charts / Lists Row */}
                <div className="grid grid-cols-7 gap-3 flex-1 min-h-0">
                    {/* Main Chart (span 4) */}
                    <Card className="col-span-4 shadow-sm border-border/60 bg-card rounded-lg flex flex-col overflow-hidden">
                        <CardHeader className="p-3 pb-2 border-b border-border/50">
                            <CardTitle className="text-xs font-medium text-foreground">Traffic Overview</CardTitle>
                        </CardHeader>
                        <CardContent className="p-3 flex items-end gap-1.5 flex-1 w-full box-border">
                            {CHART_DATA.map((val, i) => (
                                <div key={i} className="flex-1 bg-muted/40 hover:bg-muted/60 transition-colors rounded-sm relative group h-full">
                                    <div
                                        className={cn(
                                            "absolute bottom-0 inset-x-0 transition-all duration-700 rounded-sm",
                                            i === 11 ? "bg-primary" : "bg-primary/80 group-hover:bg-primary"
                                        )}
                                        style={{ height: `${((barHeights[i] ?? 0) / maxVal) * 100}%` }} />
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Live List (span 3) */}
                    <Card className="col-span-3 shadow-sm border-border/60 bg-card rounded-lg flex flex-col overflow-hidden">
                        <CardHeader className="p-3 pb-2 border-b border-border/50 bg-muted/5">
                            <CardTitle className="text-xs font-medium text-foreground flex items-center justify-between">
                                <span>Live Requests</span>
                                <Badge variant="secondary" className="text-[9px] h-4 px-1 rounded-sm font-normal text-muted-foreground">Real-time</Badge>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0 flex flex-col overflow-hidden">
                            {LIVE_ROUTES.map((r, i) => (
                                <div key={i} className={cn(
                                    "flex items-center justify-between px-3 py-2.5 border-b border-border/50 last:border-0 hover:bg-muted/50 transition-colors cursor-default text-xs group",
                                    i === activeRoute && "bg-primary/5"
                                )}>
                                    <div className="flex items-center gap-2 min-w-0">
                                        <Badge
                                            variant="outline"
                                            className={cn(
                                                "font-mono text-[9px] h-4 px-1 rounded-sm border-muted-foreground/20",
                                                r.method === "GET" ? "text-blue-500 bg-blue-500/5 border-blue-200 dark:border-blue-900" : "text-violet-500 bg-violet-500/5 border-violet-200 dark:border-violet-900"
                                            )}
                                        >
                                            {r.method}
                                        </Badge>
                                        <span className="font-mono text-muted-foreground truncate">{r.path}</span>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                        <span className="font-mono text-[10px] text-muted-foreground group-hover:text-foreground transition-colors">{r.ms}</span>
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
                <span>Updated just now</span>
                <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1">
                        <div className="h-1 w-1 rounded-full bg-emerald-500" />
                        Systems Operational
                    </span>
                </div>
            </div>
        </div>
    );
});

// ── Main Section ──────────────────────────────────────────────────────────────

export function Features() {
    const [activeIndex, setActiveIndex] = useState(0);

    const techNames = FEATURES.map((f) => f.title);

    const handleIndexChange = (newIndex: number) => {
        setActiveIndex(newIndex);
    };

    const activeFeature = FEATURES[activeIndex];

    return (
        <section className="w-full px-4 py-24 bg-background">
            <div className="mx-auto max-w-7xl">
                {/* Section header */}
                <div className="mb-20 flex flex-col items-center gap-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm"
                    >
                        The Stack
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black tracking-tight text-foreground"
                    >
                        Built for{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
                            scale
                        </span>
                        .
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="max-w-2xl text-lg text-muted-foreground leading-relaxed"
                    >
                        We've chosen the most performant tools available to ensure your
                        application starts fast and stays fast, no matter where your users
                        are.
                    </motion.p>
                </div>

                {/* Two Column Layout */}
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Morphing Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-2"
                    >
                        <div className="space-y-2">
                            <h3 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-foreground">
                                Built with
                            </h3>
                            <div className="min-h-[80px] md:min-h-[120px] flex items-start">
                                <MorphingText
                                    texts={techNames}
                                    className="!text-4xl md:!text-6xl lg:!text-7xl !h-20 md:!h-28 !leading-none !w-full !text-left !mx-0"
                                    style={{
                                        color:
                                            activeFeature?.hoverColor || "#ec4899",
                                        transition: "color 0.7s ease-in-out",
                                    }}
                                    onIndexChange={handleIndexChange}
                                />
                            </div>
                        </div>

                        <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg">
                            Create stunning applications that bring your ideas to life.
                            Elevate your user experience with modern tools and
                            cutting-edge technologies that captivate users and keep them
                            engaged.
                        </p>
                    </motion.div>

                    {/* Right: Safari con App Preview */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <Safari
                            url="my-app.workers.dev"
                            className="w-full"
                        >
                            <AppPreview />
                        </Safari>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}