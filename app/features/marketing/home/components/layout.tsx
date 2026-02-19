import { Link, Outlet, useRouteLoaderData } from "react-router";
import type { Theme } from "@/lib/theme.server";
import { Button } from "@/components/ui/button";

import { Footer } from "./footer";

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

            </header>

            {/* --- CONTENIDO PRINCIPAL --- */}
            <main className="flex-1 flex flex-col relative pt-4">
                <Outlet />
            </main>

            {/* --- FOOTER --- */}
            <Footer />
        </div>
    );
}