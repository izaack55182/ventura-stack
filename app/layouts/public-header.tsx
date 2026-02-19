// app/layouts/public-header.tsx
import { Link, useRouteLoaderData } from "react-router";
import { Home, Zap, Globe, Rocket, Layers, LayoutDashboard, Code2 } from "lucide-react";
import { Dock, DockIcon } from "@/components/ui/dock";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { ColorSchemeSwitch } from "@/components/color-scheme-switch";

export function Header() {
    const data = useRouteLoaderData("root") as { theme: any } | undefined;
    const theme = data?.theme ?? "light";

    return (
        <header className="fixed top-0 w-full z-50 px-6 py-14 flex items-center justify-between pointer-events-none">

            <div className="absolute left-1/2 -translate-x-1/2 pointer-events-auto">
                <TooltipProvider>
                    <Dock direction="middle" className="bg-background/60 backdrop-blur-xl border border-border/40 shadow-2xl rounded-full px-3">
                        {/* --- HOME --- */}
                        <DockIcon>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Link to="/" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-10")}>
                                        <Home className="size-5" />
                                    </Link>
                                </TooltipTrigger>
                                <TooltipContent side="bottom"><p>Inicio</p></TooltipContent>
                            </Tooltip>
                        </DockIcon>

                        <Separator orientation="vertical" className="h-6 mx-1" />

                        {/* --- DX --- */}
                        <DockIcon>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <a href="#developer-experience" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-10")}>
                                        <Code2 className="size-5" />
                                    </a>
                                </TooltipTrigger>
                                <TooltipContent side="bottom"><p>Experiencia DX</p></TooltipContent>
                            </Tooltip>
                        </DockIcon>

                        {/* --- CASOS DE USO --- */}
                        <DockIcon>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <a href="#use-cases" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-10")}>
                                        <Rocket className="size-5" />
                                    </a>
                                </TooltipTrigger>
                                <TooltipContent side="bottom"><p>Casos de Uso</p></TooltipContent>
                            </Tooltip>
                        </DockIcon>

                        {/* --- HERRAMIENTAS --- */}
                        <DockIcon>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <a href="#features" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-10")}>
                                        <Zap className="size-5" />
                                    </a>
                                </TooltipTrigger>
                                <TooltipContent side="bottom"><p>Stack Features</p></TooltipContent>
                            </Tooltip>
                        </DockIcon>

                        {/* --- SOBRE EL STACK --- */}
                        <DockIcon>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <a href="#backend" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-10")}>
                                        <Layers className="size-5" />
                                    </a>
                                </TooltipTrigger>
                                <TooltipContent side="bottom"><p>Backend & Data</p></TooltipContent>
                            </Tooltip>
                        </DockIcon>

                        {/* --- ARQUITECTURA --- */}
                        <DockIcon>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <a href="#architecture" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-10")}>
                                        <Globe className="size-5" />
                                    </a>
                                </TooltipTrigger>
                                <TooltipContent side="bottom"><p>Arquitectura</p></TooltipContent>
                            </Tooltip>
                        </DockIcon>

                        <Separator orientation="vertical" className="h-6 mx-1" />

                        {/* --- DASHBOARD --- */}
                        <DockIcon>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <div className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-10 opacity-50 cursor-not-allowed")}>
                                        <LayoutDashboard className="size-5 text-muted-foreground" />
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent side="bottom"><p>Próximamente</p></TooltipContent>
                            </Tooltip>
                        </DockIcon>

                        <Separator orientation="vertical" className="h-6 mx-1" />

                        {/* --- THEME --- */}
                        <DockIcon>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <div className="size-full flex items-center justify-center">
                                        <ColorSchemeSwitch preferredTheme={theme} />
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent side="bottom"><p>Tema</p></TooltipContent>
                            </Tooltip>
                        </DockIcon>

                    </Dock>
                </TooltipProvider>
            </div>


        </header>
    );
}