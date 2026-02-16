import { Link, Outlet, useRouteLoaderData } from "react-router";
import type { Theme } from "@/utils/theme.server";
import { SiteDock } from "@/components/ui/site-dock"; 
import { Button } from "@/components/ui/button"; // 1. Importamos el botón de Shadcn

export default function MarketingLayout() {
    const { theme } = useRouteLoaderData("root") as { theme: Theme };

    const logoSrc = theme === 'dark' 
        ? "/images/logo/codenity-long-dark.svg" 
        : "/images/logo/codenity-long-light.svg";

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
            
            <header className="px-6 h-20 flex items-center justify-between sticky top-0 z-40 pointer-events-none w-full max-w-7xl mx-auto">
                
                <Link 
                    to="/" 
                    className="pointer-events-auto flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                    <img
                        src={logoSrc}
                        alt="Codenity Logo"
                        className="h-10 md:h-12 w-auto object-contain" 
                    />
                </Link>

                {/* --- BOTONES SHADCN --- */}
                <nav className="pointer-events-auto flex items-center gap-2">
                    
                    <Button variant="ghost" asChild>
                        <Link to="/login">
                            Login
                        </Link>
                    </Button>

                    {/* Botón Get Started (Variant Default con sombra) */}
                    <Button asChild className="rounded-full px-6 shadow-md hover:shadow-lg transition-all">
                        <Link to="/register">
                            Get Started
                        </Link>
                    </Button>

                </nav>
            </header>

            {/* --- DOCK ARRIBA --- */}
            <SiteDock theme={theme} />

            {/* --- CONTENIDO PRINCIPAL --- */}
            <main className="flex-1 flex flex-col relative pt-4">
                <Outlet />
            </main>

            {/* --- FOOTER --- */}
            <footer className="py-6 text-center text-sm text-muted-foreground border-t border-border bg-muted/20">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>© 2026 Codenity Stack. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link to="/privacy" className="hover:underline">
                            Privacy
                        </Link>
                        <Link to="/terms" className="hover:underline">
                            Terms
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}