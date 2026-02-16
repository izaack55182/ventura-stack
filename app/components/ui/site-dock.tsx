import React from "react";
import { Link } from "react-router"; 
import { Home, Info, CreditCard, LayoutDashboard } from "lucide-react";

import { Dock, DockIcon } from "@/components/ui/dock";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

import { ColorSchemeSwitch } from "@/components/color-scheme-switch";
import type { Theme } from "@/utils/theme.server";

interface SiteDockProps {
  theme: Theme;
}

export function SiteDock({ theme }: SiteDockProps) {
  return (
    // CAMBIO 1: 'top-6' en lugar de 'bottom-6'
    <div className="fixed left-1/2 -translate-x-1/2 z-50">
      <TooltipProvider>
        <Dock direction="middle" className="bg-background/60 backdrop-blur-xl border border-border/40 shadow-2xl rounded-full px-3">
          
          {/* --- HOME --- */}
          <DockIcon>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  to="/"
                  className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-10")}
                >
                  <Home className="size-5" />
                </Link>
              </TooltipTrigger>
              {/* CAMBIO 2: side="bottom" para que el texto salga abajo */}
              <TooltipContent side="bottom"><p>Home</p></TooltipContent>
            </Tooltip>
          </DockIcon>

          {/* --- ABOUT --- */}
          <DockIcon>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  to="/about"
                  className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-10")}
                >
                  <Info className="size-5" />
                </Link>
              </TooltipTrigger>
              <TooltipContent side="bottom"><p>About</p></TooltipContent>
            </Tooltip>
          </DockIcon>

          {/* --- PRICING --- */}
          <DockIcon>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  to="/pricing"
                  className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-10")}
                >
                  <CreditCard className="size-5" />
                </Link>
              </TooltipTrigger>
              <TooltipContent side="bottom"><p>Pricing</p></TooltipContent>
            </Tooltip>
          </DockIcon>

          <Separator orientation="vertical" className="h-6 mx-1" />

          {/* --- DASHBOARD --- */}
          <DockIcon>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  to="/erp"
                  className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full size-10")}
                >
                  <LayoutDashboard className="size-5 text-blue-500" />
                </Link>
              </TooltipTrigger>
              <TooltipContent side="bottom"><p>Dashboard</p></TooltipContent>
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
              <TooltipContent side="bottom"><p>Theme</p></TooltipContent>
            </Tooltip>
          </DockIcon>

        </Dock>
      </TooltipProvider>
    </div>
  );
}