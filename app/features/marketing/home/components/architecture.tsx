import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ARCHITECTURE_POINTS, REQUEST_FLOW_STEPS } from "../constants";

export function Architecture() {
    return (
        <section className="w-full border-t border-border bg-muted/20 px-4 py-24">
            <div className="mx-auto max-w-6xl">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left: copy */}
                    <div className="flex flex-col gap-5">
                        <p className="font-mono text-xs uppercase tracking-[3px] text-muted-foreground">
                            Architecture
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-tight">
                            Your app lives{" "}
                            <span className="text-sky-400">at the edge.</span>
                        </h2>
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
                            Every route is a Cloudflare Worker. Requests never touch an origin server — they resolve at the node closest to your user, globally.
                        </p>
                        <ul className="flex flex-col gap-2 mt-2">
                            {ARCHITECTURE_POINTS.map((item) => (
                                <li key={item} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400 flex-shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <div className="pt-2">
                            <Button variant="outline" size="sm" className="gap-2 text-xs rounded-md">
                                <Globe className="h-3.5 w-3.5" />
                                Learn about edge deployment
                            </Button>
                        </div>
                    </div>

                    {/* Right: request flow diagram */}
                    <div className="rounded-xl border border-border bg-card p-6 font-mono text-xs">
                        <p className="text-muted-foreground mb-5 text-[10px] uppercase tracking-widest">
                            Request flow
                        </p>
                        {[...REQUEST_FLOW_STEPS].map((step, i, arr) => (
                            <div key={step.label} className="flex flex-col">
                                <div className={cn("flex items-center justify-between rounded-lg border px-4 py-3", step.color)}>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[10px] text-muted-foreground w-4">{String(i + 1).padStart(2, "0")}</span>
                                        <span className={cn("font-medium text-xs", step.textColor)}>{step.label}</span>
                                    </div>
                                    <span className="text-[10px] text-muted-foreground">{step.sub}</span>
                                </div>
                                {i < arr.length - 1 && (
                                    <div className="flex justify-center py-1 text-muted-foreground/40">↓</div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
