import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { CheckCircle2, Zap, Shield, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const SERVICES = [
    {
        title: "MVPs & Startups",
        description: "Launch your idea in weeks, not months. High-performance foundations that scale with your users.",
        icon: Zap,
        color: "text-orange-400",
        bg: "bg-orange-400/10"
    },
    {
        title: "Enterprise Solutions",
        description: "Modernize legacy systems with edge-ready architecture. Reliable, secure, and globally distributed.",
        icon: Shield,
        color: "text-sky-400",
        bg: "bg-sky-400/10"
    },
    {
        title: "E-commerce & Storefronts",
        description: "Blazing fast storefronts optimized for SEO and conversion. Instant page loads on every device.",
        icon: Globe,
        color: "text-emerald-400",
        bg: "bg-emerald-400/10"
    }
];

export function ServicesOverview() {
    return (
        <section className="w-full px-4 py-24 bg-muted/30 border-y border-border/50">
            <div className="mx-auto max-w-6xl flex flex-col gap-16">

                <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm"
                    >
                        Work with us
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold tracking-tight text-foreground"
                    >
                        Build your next big idea <br />
                        <span className="text-muted-foreground">with the experts.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-muted-foreground text-sm leading-relaxed"
                    >
                        We don't just build the stack; we use it to deliver premium
                        digital products for companies worldwide.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {SERVICES.map((s, i) => (
                        <motion.div
                            key={s.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                        >
                            <Card className="h-full bg-background border-border/60 hover:border-primary/50 transition-colors group">
                                <CardContent className="p-8 flex flex-col gap-6">
                                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110", s.bg)}>
                                        <s.icon className={cn("w-6 h-6", s.color)} />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <h3 className="text-lg font-bold text-foreground">{s.title}</h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {s.description}
                                        </p>
                                    </div>
                                    <div className="mt-auto pt-4 flex flex-col gap-2">
                                        {["Instant Loading", "Zero Maintenance", "Global Edge"].map(feature => (
                                            <div key={feature} className="flex items-center gap-2 text-[11px] text-muted-foreground font-medium">
                                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                                                {feature}
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
