import type { Route } from "./+types/home";
import { Link } from "react-router";
import { ArrowRight, Rocket, Zap, Palette } from "lucide-react"; // Iconos reales de Lucide

// Componentes UI
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RetroGrid } from "@/components/ui/retro-grid";
import { WordFadeIn } from "@/components/ui/word-fade-in";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { MagicCard } from "@/components/ui/magic-card";
import { useTheme } from "next-themes"; // O tu hook de tema personalizado

export function meta(_args: Route.MetaArgs) {
    return [
        { title: "Codenity Stack - Home" },
        { name: "description", content: "Welcome to Codenity Stack!" },
    ];
}

export default function Home() {
    // Necesario para que MagicCard sepa si brillar en blanco o negro
    // Si usas otro sistema de temas, ajusta esta línea.
    const { theme } = useTheme(); 

    return (
        <div className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col items-center justify-center overflow-hidden bg-background">
            
            {/* 1. BACKGROUND: Retro Grid le da ese toque técnico de fondo */}
            <RetroGrid />

            <div className="z-10 container mx-auto px-4 py-20 text-center flex flex-col items-center gap-8">
                
                {/* Hero Section */}
                <div className="space-y-6 max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    
                    {/* Badge Animado */}
                    <Badge variant="secondary" className="px-4 py-1.5 rounded-full text-sm border-primary/20 bg-primary/10 text-primary backdrop-blur-sm">
                        <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse shadow-[0_0_10px_2px_rgba(var(--primary),0.5)]"></span>
                        v1.0.0 Alpha Public
                    </Badge>

                    {/* Título con Efecto */}
                    <div className="pointer-events-none whitespace-pre-wrap bg-gradient-to-b from-foreground to-foreground/30 bg-clip-text text-center text-5xl font-bold leading-none tracking-tighter text-transparent sm:text-7xl dark:from-white dark:to-slate-900/10">
                         Build faster with
                         <br />
                         <WordFadeIn 
                            words="Codenity Stack" 
                            className="text-primary mt-2"
                            delay={0.2} 
                         />
                    </div>

                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl leading-relaxed">
                        The ultimate foundation for your next big idea. Powered by 
                        <span className="font-semibold text-foreground"> React Router 7</span>, 
                        <span className="font-semibold text-foreground"> Bun</span>, and 
                        <span className="font-semibold text-foreground"> Magic UI</span>.
                    </p>

                    {/* Botones de Acción */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 items-center">
                        
                        {/* Shimmer Button para el CTA principal */}
                        <div className="relative group">
                            <ShimmerButton className="shadow-2xl">
                                <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white dark:from-white dark:to-slate-900/10 lg:text-lg">
                                    Get Started
                                </span>
                            </ShimmerButton>
                        </div>

                        {/* Botón Shadcn secundario */}
                        <Button variant="outline" size="lg" className="h-12 px-8 rounded-full border-primary/20 hover:bg-primary/5 hover:text-primary transition-all">
                            View Documentation
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                </div>

                {/* Features Grid con Magic Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mt-20 text-left">
                    {[
                        {
                            title: "React Router 7",
                            desc: "Modern file-based routing with loaders/actions built-in.",
                            icon: <Rocket className="h-8 w-8 text-orange-500" />,
                        },
                        {
                            title: "Bun Runtime",
                            desc: "Ultra-fast JavaScript runtime & package manager.",
                            icon: <Zap className="h-8 w-8 text-yellow-400" />,
                        },
                        {
                            title: "Shadcn & Magic UI",
                            desc: "Beautifully designed components that you can copy and paste.",
                            icon: <Palette className="h-8 w-8 text-blue-500" />,
                        },
                    ].map((item, index) => (
                        <MagicCard
                            key={index}
                            className="cursor-pointer flex-col items-start justify-center p-8 shadow-2xl transition-all hover:scale-[1.02]"
                            gradientColor={theme === "dark" ? "#262626" : "#D9D9D955"}
                        >
                            <div className="mb-4 rounded-full bg-primary/10 p-3 w-fit">
                                {item.icon}
                            </div>
                            <h3 className="font-bold text-xl mb-2 text-foreground">
                                {item.title}
                            </h3>
                            <p className="text-muted-foreground">
                                {item.desc}
                            </p>
                        </MagicCard>
                    ))}
                </div>
            </div>
        </div>
    );
}