import { Link, useRouteLoaderData } from "react-router";
import { Icon } from "@/components/ui/icon";
import { Dock, DockIcon } from "@/components/ui/dock";
import { buttonVariants } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/misc";
import { ColorSchemeSwitch } from "@/components/color-scheme-switch";

export function MobileNavigation() {
    const data = useRouteLoaderData("root") as { theme: any } | undefined;
    const theme = data?.theme ?? "light";

    return (
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto md:hidden w-auto max-w-[90vw]">
            <TooltipProvider>
                <Dock
                    direction="middle"
                    iconSize={32}
                    iconMagnification={50}
                    iconDistance={80}
                    className="bg-background/80 backdrop-blur-2xl border border-border/40 shadow-2xl rounded-full px-4 pt-5 pb-4 gap-2"
                >
                    {/* --- HOME --- */}
                    <DockIcon>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Link to="/" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-8")}>
                                    <Icon name="house" size="sm" className="text-foreground" />
                                </Link>
                            </TooltipTrigger>
                            <TooltipContent side="top"><p>Inicio</p></TooltipContent>
                        </Tooltip>
                    </DockIcon>

                    <DockIcon>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <a href="#features" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-8")}>
                                    <Icon name="zap" size="sm" className="text-foreground" />
                                </a>
                            </TooltipTrigger>
                            <TooltipContent side="top"><p>Herramientas</p></TooltipContent>
                        </Tooltip>
                    </DockIcon>

                    {/* --- ARQUITECTURA --- */}
                    <DockIcon>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <a href="#architecture" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-8")}>
                                    <Icon name="globe" size="sm" className="text-foreground" />
                                </a>
                            </TooltipTrigger>
                            <TooltipContent side="top"><p>Arquitectura</p></TooltipContent>
                        </Tooltip>
                    </DockIcon>

                    {/* --- CASOS DE USO --- */}
                    <DockIcon>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <a href="#use-cases" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-8")}>
                                    <Icon name="rocket" size="sm" className="text-foreground" />
                                </a>
                            </TooltipTrigger>
                            <TooltipContent side="top"><p>Casos de Uso</p></TooltipContent>
                        </Tooltip>
                    </DockIcon>

                    <DockIcon>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <a href="#backend" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-8")}>
                                    <Icon name="info" size="sm" className="text-foreground" />
                                </a>
                            </TooltipTrigger>
                            <TooltipContent side="top"><p>Sobre el Stack</p></TooltipContent>
                        </Tooltip>
                    </DockIcon>

                    {/* --- DASHBOARD --- */}
                    <DockIcon magnification={60} distance={100}>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <div className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-8 opacity-50 cursor-not-allowed")}>
                                    <Icon name="layout-dashboard" size="sm" />
                                </div>
                            </TooltipTrigger>
                            <TooltipContent side="top"><p>Próximamente</p></TooltipContent>
                        </Tooltip>
                    </DockIcon>

                    {/* --- THEME --- */}
                    <DockIcon>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <div className="size-full flex items-center justify-center">
                                    <ColorSchemeSwitch preferredTheme={theme} />
                                </div>
                            </TooltipTrigger>
                            <TooltipContent side="top"><p>Tema</p></TooltipContent>
                        </Tooltip>
                    </DockIcon>

                </Dock>
            </TooltipProvider>
        </nav>
    );
}
