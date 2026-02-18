import {
    Zap,
    Code2,
    Layers,
    GitBranch,
} from "lucide-react";

export const STACK_PILLS = [
    { label: "React Router 7", color: "text-pink-400" },
    { label: "Bun", color: "text-orange-400" },
    { label: "Cloudflare Workers", color: "text-sky-400" },
    { label: "Zod", color: "text-violet-400" },
    { label: "TypeScript", color: "text-blue-400" },
    { label: "Shadcn/ui", color: "text-emerald-400" },
];

export const METRICS = [
    { value: 97, suffix: "", label: "PageSpeed score" },
    { value: 80, suffix: "ms", label: "Avg cold start" },
    { value: 300, suffix: "+", label: "Edge locations" },
    { value: 30, suffix: "s", label: "Deploy to prod" },
];

// ── Feature Items (Remix Style) ────────────────────────────────────────────────

export const FEATURES = [
    {
        title: "React Router",
        desc: "The standard for React routing. Validated by millions of installs, now with full-stack capabilities.",
        hoverColor: "#ec4899", // pink-500
    },
    {
        title: "Bun Runtime",
        desc: "25x faster installs than npm. A modern JavaScript runtime with a built-in bundler, test runner, and more.",
        hoverColor: "#f97316", // orange-500

    },
    {
        title: "Cloudflare",
        desc: "Global edge network deployment. Run your app close to users with 0ms cold starts and 300+ locations.",
        hoverColor: "#0ea5e9", // sky-500

    },
    {
        title: "Shadcn/ui",
        desc: "Re-usable components built with Radix UI and Tailwind CSS. Accessible, customizable, and open source.",
        hoverColor: "#e5e5e5", // white/neutral

    },
    {
        title: "TypeScript",
        desc: "End-to-end type safety from database to UI. Catch errors early and refactor with confidence.",
        hoverColor: "#3b82f6", // blue-500
    },
    {
        title: "Magic UI",
        desc: "Animated components to make your application feel alive. Micro-interactions that delight users.",
        hoverColor: "#a855f7", // purple-500

    },
    {
        title: "Tailwind CSS",
        desc: "Utility-first CSS framework. Build modern websites without ever leaving your HTML.",
        hoverColor: "#06b6d4", // cyan-500

    },
    {
        title: "Lucide Icons",
        desc: "Beautiful & consistent icon library. Open source, customizable, and tree-shakable.",
        hoverColor: "#f43f5e", // rose-500
    },
];

export const ARCHITECTURE_POINTS = [
    "300+ Cloudflare edge locations",
    "KV · D1 · R2 storage built-in",
    "DDoS & WAF always-on",
    "Sub-100ms response from anywhere",
];

export const REQUEST_FLOW_STEPS = [
    { label: "Browser", sub: "user request", color: "bg-muted", textColor: "text-foreground" },
    { label: "Cloudflare Edge", sub: "nearest PoP — ~5ms", color: "bg-sky-500/10 border-sky-500/30", textColor: "text-sky-400" },
    { label: "Workers Runtime", sub: "v8 isolate, no cold start", color: "bg-orange-500/10 border-orange-500/30", textColor: "text-orange-400" },
    { label: "RR7 Loader", sub: "fetch data, stream HTML", color: "bg-pink-500/10 border-pink-500/30", textColor: "text-pink-400" },
    { label: "Response", sub: "streamed to client", color: "bg-emerald-500/10 border-emerald-500/30", textColor: "text-emerald-400" },
];

export const DX_ITEMS = [
    { icon: <Zap className="h-3.5 w-3.5" />, label: "HMR in <50ms" },
    { icon: <Code2 className="h-3.5 w-3.5" />, label: "Zero TS config" },
    { icon: <Layers className="h-3.5 w-3.5" />, label: "File-based routes" },
    { icon: <GitBranch className="h-3.5 w-3.5" />, label: "bun run deploy" },
];

export const MINI_METRICS = [
    { label: "Req / sec", value: "142k", change: "+12%" },
    { label: "P99 Latency", value: "1.4ms", change: "-0.3ms" },
    { label: "Edge Regions", value: "310", change: "+5" },
    { label: "Error Rate", value: "0.01%", change: "-0.02%" },
];

export const CHART_DATA = [38, 52, 45, 61, 55, 72, 68, 80, 74, 88, 82, 95];

export const LIVE_ROUTES = [
    { method: "GET", path: "/", ms: "0.4ms", status: 200 },
    { method: "GET", path: "/api/users", ms: "1.1ms", status: 200 },
    { method: "POST", path: "/api/deploy", ms: "2.3ms", status: 201 },
    { method: "GET", path: "/dashboard", ms: "0.8ms", status: 200 },
];

export const USE_CASES_DATA = [
    {
        number: "01",
        tag: "SaaS Boilerplate",
        title: "Launch your product\nin days, not months.",
        description:
            "Auth, billing, roles, and API routes are wired up from day one. Skip the setup and go straight to building what makes your product unique.",
        highlights: ["Auth ready", "Stripe billing", "Role-based access", "Type-safe API"],
        accent: "text-sky-400",
        border: "border-sky-400/20",
        glow: "from-sky-500/5",
    },
    {
        number: "02",
        tag: "E-commerce",
        title: "Sell globally with\nedge-speed checkout.",
        description:
            "Every product page, cart, and checkout runs at the Cloudflare edge. Your customers get sub-100ms responses regardless of where they are.",
        highlights: ["310+ edge locations", "0ms cold start", "Streamed HTML", "Global KV cache"],
        accent: "text-orange-400",
        border: "border-orange-400/20",
        glow: "from-orange-500/5",
    },
    {
        number: "03",
        tag: "Real-time Dashboards",
        title: "Data that moves as\nfast as your users.",
        description:
            "React Router 7 loaders stream data directly from Workers. No client waterfalls, no loading spinners — just instant, live dashboards.",
        highlights: ["Streaming loaders", "WebSockets ready", "Live KV updates", "P99 < 2ms"],
        accent: "text-emerald-400",
        border: "border-emerald-400/20",
        glow: "from-emerald-500/5",
    },
];

export const ECOMMERCE_PRODUCTS = [
    { name: "Wireless Headphones", price: "$129", badge: "Edge cached", ms: "8ms" },
    { name: "Mechanical Keyboard", price: "$249", badge: "KV hit", ms: "3ms" },
    { name: "USB-C Hub Pro", price: "$79", badge: "Streamed", ms: "12ms" },
];

export const DASHBOARD_BARS = [40, 65, 50, 80, 55, 90, 70, 85, 60, 95, 75, 100];

export const BACKEND_OPTIONS = [
    {
        id: "hono",
        tag: "Lightweight",
        name: "Hono",
        logoSrc: "/images/brands/hono.svg",
        logoColor: "text-orange-500",
        shadowColor: "rgba(249, 115, 22, 0.5)",
        tagline: "Built for the edge.\nFast by default.",
        description:
            "Hono runs natively on Cloudflare Workers. No adapters, no overhead — just a tiny, blazing-fast router that feels like Express but weighs almost nothing.",
        highlights: [
            "Native Workers runtime",
            "< 1kb bundle",
            "0ms cold start",
            "Full TypeScript",
            "Middleware ecosystem",
            "Web standard APIs",
        ],
        badge: "Recommended",
        badgeStyle: "bg-orange-500/10 text-orange-400 border-orange-500/20",
        accent: "text-orange-400",
        border: "border-orange-400/20",
        ring: "ring-orange-400/30",
        glow: "from-orange-500/5",
        dot: "bg-orange-400",
    },
    {
        id: "java",
        tag: "Enterprise",
        name: "Java / Spring",
        logoSrc: "/images/brands/java.svg",
        logoColor: "text-sky-500",
        shadowColor: "rgba(14, 165, 233, 0.5)",
        tagline: "Battle-tested.\nEnterprise-grade.",
        description:
            "Already running Spring Boot or Quarkus? Connect your existing Java services as external APIs. Your Workers act as the edge layer — Java handles the heavy business logic.",
        highlights: [
            "Spring Boot / Quarkus",
            "Mature ecosystem",
            "Long-term support",
            "Compliance ready",
            "Microservices friendly",
            "Existing team skills",
        ],
        badge: "Enterprise",
        badgeStyle: "bg-sky-500/10 text-sky-400 border-sky-500/20",
        accent: "text-sky-400",
        border: "border-sky-400/20",
        ring: "ring-sky-400/30",
        glow: "from-sky-500/5",
        dot: "bg-sky-400",
    },
];
