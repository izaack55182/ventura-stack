// app/routes/layout/components/public-header.tsx
import { Link, useRouteLoaderData } from "react-router";
import { Home, Info, CreditCard, LayoutDashboard } from "lucide-react";
import { Dock, DockIcon } from "@/components/ui/dock";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { ColorSchemeSwitch } from "@/components/color-scheme-switch";

export function Header() {
    // Obtenemos el theme del root para el ColorSchemeSwitch
    const data = useRouteLoaderData("root") as { theme: any } | undefined;
    const theme = data?.theme ?? "light";

    return (
        <header className="fixed top-0 w-full z-50 px-6 py-4 flex items-center justify-between pointer-events-none">
         

            <div className="absolute left-1/2 -translate-x-1/2 pointer-events-auto">
                <TooltipProvider>
                    <Dock direction="middle" className="bg-background/60 backdrop-blur-xl border border-border/40 shadow-2xl rounded-full px-3">
                        <DockIcon>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Link to="/" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-10")}>
                                        <Home className="size-5" />
                                    </Link>
                                </TooltipTrigger>
                                <TooltipContent side="bottom"><p>Home</p></TooltipContent>
                            </Tooltip>
                        </DockIcon>

                        <Separator orientation="vertical" className="h-6 mx-1" />

                        <DockIcon>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <div className="size-full flex items-center justify-center">
                                        <ColorSchemeSwitch preferredTheme={theme} />
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent side="bottom"><p>Theme</p></TooltipContent>
                            </Tooltip>
                        </DockIcon>
                    </Dock>
                </TooltipProvider>
            </div>

            <div className="pointer-events-auto hidden sm:block">
                <Link to="/login" className={cn(buttonVariants({ variant: "default" }), "rounded-full px-6")}>
                    Get Started
                </Link>
            </div>
        </header>
    );
}