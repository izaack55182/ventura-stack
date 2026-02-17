import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RetroGrid } from "@/components/ui/retro-grid";
import { cn } from "@/lib/utils";
import { STACK_PILLS } from "../constants";

export function Hero() {
    return (
        <section className="relative flex min-h-svh w-full flex-col items-center justify-center pt-20 pb-12 px-4 text-center overflow-hidden">

            {/* Background grid with edge fade */}
            <RetroGrid className="opacity-40" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background z-[1]" />

            <div className="relative z-10 flex flex-col items-center gap-8 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700">

                {/* Version badge — single container */}
                <Badge
                    variant="secondary"
                    className="gap-2 rounded-full px-4 py-1.5 text-sm cursor-pointer hover:bg-muted transition-colors"
                >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_2px_rgba(52,211,153,0.5)]" />
                    v1.0.0 Alpha Public
                    <ArrowRight className="h-3 w-3" />
                </Badge>

                {/* Headline */}
                <h1 className="text-5xl md:text-7xl lg:text-[88px] font-extrabold tracking-tight leading-[0.95] text-foreground">
                    Build <span className="text-sky-400">faster</span>
                    <br />
                    at the <span className="text-emerald-400">edge.</span>
                </h1>

                {/* Subtext */}
                <p className="max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed -mt-2">
                    The ultimate full-stack foundation for your next big idea. Powered by{" "}
                    <span className="text-foreground font-medium">React Router 7</span>,{" "}
                    <span className="text-foreground font-medium">Bun</span>, and{" "}
                    <span className="text-foreground font-medium">Cloudflare Workers</span>.
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3">
                    <Button size="lg" className="h-11 px-7 rounded-md gap-2 text-sm font-medium">
                        Get Started
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        className="h-11 px-7 rounded-md text-sm font-medium"
                    >
                        View Documentation
                    </Button>
                </div>

                {/* Stack pills */}
                <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
                    {STACK_PILLS.map((pill) => (
                        <span
                            key={pill.label}
                            className={cn(
                                "inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/50 px-3 py-1 text-xs font-mono",
                                pill.color
                            )}
                        >
                            <span className="h-1 w-1 rounded-full bg-current opacity-70" />
                            {pill.label}
                        </span>
                    ))}
                </div>

            </div>
        </section>
    );
}