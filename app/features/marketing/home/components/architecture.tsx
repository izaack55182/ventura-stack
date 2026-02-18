import { Globe as GlobeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ARCHITECTURE_POINTS } from "../constants";
import { Globe } from "@/components/ui/globe";

export function Architecture() {
    return (
        <section className="w-full border-t border-border bg-muted/20 px-4 py-24 overflow-hidden">
            <div className="mx-auto max-w-6xl">
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* Left: copy */}
                    <div className="flex flex-col gap-5 z-10">
                        <p className="font-mono text-xs uppercase tracking-[3px] text-muted-foreground">
                            Global Edge Network
                        </p>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
                            Your app lives{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                                at the edge.
                            </span>
                        </h2>
                        <p className="text-base text-muted-foreground leading-relaxed max-w-sm">
                            Every route is a Cloudflare Worker. Requests never touch an origin
                            server—they resolve at the node closest to your user.
                        </p>
                        <ul className="flex flex-col gap-3 mt-4">
                            {ARCHITECTURE_POINTS.map((item) => (
                                <li key={item} className="flex items-center gap-3 text-sm text-foreground/80">
                                    <div className="h-1.5 w-1.5 rounded-full bg-orange-500 flex-shrink-0 shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <div className="pt-4">
                            <Button variant="outline" size="sm" className="gap-2 text-xs rounded-full h-8 px-4 bg-background/50 backdrop-blur-sm hover:bg-background/80">
                                <GlobeIcon className="h-3.5 w-3.5" />
                                Explore the network
                            </Button>
                        </div>
                    </div>

                    {/* Right: Globe */}
                    <div className="relative h-[400px] w-full md:h-[600px] flex items-center justify-center -my-10 md:-my-20 opacity-100 transition-opacity duration-1000">
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/0 to-background/0 h-40 z-20 pointer-events-none" />
                        <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/10 via-transparent to-transparent rounded-full blur-3xl opacity-20" />
                        <Globe className="scale-[1.5] md:scale-[1.2]" />
                    </div>

                </div>
            </div>
        </section>
    );
}
