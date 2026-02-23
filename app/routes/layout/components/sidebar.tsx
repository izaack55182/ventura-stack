import { NavLink } from "react-router";
import { cn } from "@/lib/misc";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Logo from "./logo";

interface NavItem {
    label: string;
    href: string;
    icon: string;
}

const NAV_SECTIONS = [
    {
        title: "Overview",
        items: [
            { label: "Dashboard", href: "/c/dashboard", icon: "layout-dashboard" },
            { label: "Analytics", href: "/c/analytics", icon: "bar-chart-3" },
        ],
    },
    {
        title: "Management",
        items: [
            { label: "Usuarios", href: "/c/users", icon: "users" },
            { label: "Clientes", href: "/c/customers", icon: "contact-2" },
        ],
    },
    {
        title: "System",
        items: [
            { label: "Configuración", href: "/c/settings", icon: "settings" },
            { label: "Ayuda", href: "/c/help", icon: "help-circle" },
        ],
    },
];

export default function Sidebar() {
    return (
        <aside className="w-64 border-r border-border bg-card/10 backdrop-blur-xl flex flex-col h-full overflow-hidden shrink-0">
            {/* Header / Logo */}
            <div className="h-16 flex items-center px-6 border-b border-border/50">
                <Logo variant="long" className="w-28" redirect="/c/dashboard" />
            </div>

            {/* Navigation Sections */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-none">
                {NAV_SECTIONS.map((section) => (
                    <div key={section.title} className="space-y-2">
                        <h4 className="px-3 text-[10px] font-mono uppercase tracking-[2px] text-muted-foreground/50">
                            {section.title}
                        </h4>
                        <div className="space-y-1">
                            {section.items.map((item) => (
                                <NavLink
                                    key={item.href}
                                    to={item.href}
                                    end={item.href === "/c/dashboard"}
                                    className={({ isActive }) =>
                                        cn(
                                            "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-all ring-offset-background",
                                            isActive
                                                ? "bg-primary/10 text-primary shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]"
                                                : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                                        )
                                    }
                                >
                                    <Icon name={item.icon as any} className="size-4 shrink-0" />
                                    {item.label}
                                </NavLink>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer / User Profile */}
            <div className="p-4 border-t border-border/50 bg-muted/5">
                <div className="flex items-center gap-3 px-2 py-2">
                    <div className="size-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                        IZ
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate leading-none mb-1 text-foreground">Izaack</p>
                        <p className="text-[10px] text-muted-foreground truncate leading-none uppercase tracking-tighter">Admin Pro</p>
                    </div>
                    <Button variant="ghost" size="icon" className="size-8 text-muted-foreground hover:text-destructive transition-colors">
                        <Icon name="log-out" className="size-4" />
                    </Button>
                </div>
            </div>
        </aside>
    );
}
