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
    { label: "Magic UI", color: "text-violet-400" },
    { label: "TypeScript", color: "text-blue-400" },
    { label: "shadcn/ui", color: "text-emerald-400" },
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
