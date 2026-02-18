import {
    Zap,
    Code2,
    Layers,
    GitBranch,
    Shield,
    Globe,
    type LucideIcon,
} from "lucide-react";

export interface ServiceItem {
    number: string;
    title: string;
    description: string;
    icon: LucideIcon;
    iconImage?: string;
    accent: string;
    border: string;
    glow: string;
    dot: string;
    tag: string;
    tagStyle: string;
    features: string[];
    cta: string;
}


export const STACK_PILLS = [
    { label: "React Router 7", color: "text-pink-400" },
    { label: "Bun", color: "text-orange-400" },
    { label: "Cloudflare Workers", color: "text-sky-400" },
    { label: "Zod", color: "text-violet-400" },
    { label: "TypeScript", color: "text-blue-400" },
    { label: "Shadcn/ui", color: "text-emerald-400" },
];

export const METRICS = [
    { value: 97, suffix: "", label: "Puntuación PageSpeed" },
    { value: 80, suffix: "ms", label: "Arranque en frío avg" },
    { value: 300, suffix: "+", label: "Ubicaciones Edge" },
    { value: 30, suffix: "s", label: "Despliegue a prod" },
];

// ── Feature Items (Remix Style) ────────────────────────────────────────────────

export const FEATURES = [
    {
        title: "React Router",
        desc: "El estándar para el enrutamiento en React. Validado por millones de instalaciones, ahora con capacidades full-stack.",
        hoverColor: "#ec4899", // pink-500
    },
    {
        title: "Bun Runtime",
        desc: "Instalaciones 25 veces más rápidas que npm. Un runtime de JS moderno con empaquetador y test runner integrados.",
        hoverColor: "#f97316", // orange-500

    },
    {
        title: "Cloudflare",
        desc: "Despliegue en red global. Ejecuta tu app cerca de tus usuarios con arranques de 0ms en 300+ ubicaciones.",
        hoverColor: "#0ea5e9", // sky-500

    },
    {
        title: "Shadcn/ui",
        desc: "Componentes reutilizables construidos con Radix UI y Tailwind CSS. Accesibles y de código abierto.",
        hoverColor: "#e5e5e5", // white/neutral

    },
    {
        title: "TypeScript",
        desc: "Seguridad de tipos de extremo a extremo. Detecta errores pronto y refactoriza con total confianza.",
        hoverColor: "#3b82f6", // blue-500
    },
    {
        title: "Magic UI",
        desc: "Componentes animados para dar vida a tu aplicación. Micro-interacciones que deleitan a los usuarios.",
        hoverColor: "#a855f7", // purple-500

    },
    {
        title: "Tailwind CSS",
        desc: "Framework de CSS enfocado en utilidades. Crea sitios modernos sin salir de tu HTML.",
        hoverColor: "#06b6d4", // cyan-500

    },
    {
        title: "Lucide Icons",
        desc: "Librería de iconos hermosa y consistente. De código abierto y preparada para tree-shaking.",
        hoverColor: "#f43f5e", // rose-500
    },
];

export const ARCHITECTURE_POINTS = [
    "300+ ubicaciones Edge de Cloudflare",
    "Almacenamiento KV · D1 · R2 integrado",
    "Seguridad DDoS & WAF nativa",
    "Respuestas <100ms en todo el mundo",
];

export const REQUEST_FLOW_STEPS = [
    { label: "Navegador", sub: "petición de usuario", color: "bg-muted", textColor: "text-foreground" },
    { label: "Cloudflare Edge", sub: "PoP más cercano — ~5ms", color: "bg-sky-500/10 border-sky-500/30", textColor: "text-sky-400" },
    { label: "Workers Runtime", sub: "aislamiento v8, sin arranque en frío", color: "bg-orange-500/10 border-orange-500/30", textColor: "text-orange-400" },
    { label: "RR7 Loader", sub: "fetch de datos, stream de HTML", color: "bg-pink-500/10 border-pink-500/30", textColor: "text-pink-400" },
    { label: "Respuesta", sub: "transmitida al cliente", color: "bg-emerald-500/10 border-emerald-500/30", textColor: "text-emerald-400" },
];

export const DX_ITEMS = [
    { icon: <Zap className="h-3.5 w-3.5" />, label: "HMR en <50ms" },
    { icon: <Code2 className="h-3.5 w-3.5" />, label: "Cero config TS" },
    { icon: <Layers className="h-3.5 w-3.5" />, label: "Rutas por archivo" },
    { icon: <GitBranch className="h-3.5 w-3.5" />, label: "bun run deploy" },
];

export const MINI_METRICS = [
    { label: "Req / seg", value: "142k", change: "+12%" },
    { label: "Latencia P99", value: "1.4ms", change: "-0.3ms" },
    { label: "Ubicaciones Edge", value: "310", change: "+5" },
    { label: "Tasa de Error", value: "0.01%", change: "-0.02%" },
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
        tag: "Marketing / Brand",
        title: "Tu marca personal,\nmás rápida que ninguna.",
        description:
            "Portfolios, landings y sitios corporativos optimizados al máximo. Animaciones fluidas, SEO técnico perfecto y tiempos de carga mínimos.",
        highlights: ["SEO Automático", "Imágenes optimizadas", "Core Web Vitals", "OG Cards dinámicas"],
        accent: "text-pink-400",
        border: "border-pink-400/20",
        glow: "from-pink-500/5",
        tagStyle: "border-pink-400/20 text-pink-400",
        dot: "bg-pink-400",
        className: "md:col-span-1",
    },
    {
        number: "02",
        tag: "SaaS Boilerplate",
        title: "Lanza tu producto\nen días, no meses.",
        description:
            "Auth, facturación, roles y rutas API configuradas desde el primer día. Olvida el setup y céntrate en construir lo que hace único a tu producto.",
        highlights: ["Auth lista", "Stripe billing", "Roles de acceso", "API Type-safe"],
        accent: "text-sky-400",
        border: "border-sky-400/20",
        glow: "from-sky-500/5",
        tagStyle: "border-sky-400/20 text-sky-400",
        dot: "bg-sky-400",
        className: "md:col-span-2",
    },
    {
        number: "03",
        tag: "E-commerce",
        title: "Vende globalmente a\nvelocidad de Edge.",
        description:
            "Cada página de producto, carrito y checkout corre en el Edge de Cloudflare. Tus clientes reciben respuestas en <100ms sin importar dónde estén.",
        highlights: ["310+ ubicaciones Edge", "0ms cold start", "HTML Streamed", "Cache Global KV"],
        accent: "text-orange-400",
        border: "border-orange-400/20",
        glow: "from-orange-500/5",
        tagStyle: "border-orange-400/20 text-orange-400",
        dot: "bg-orange-400",
        className: "md:col-span-1",
    },
    {
        number: "04",
        tag: "Dashboards Real-time",
        title: "Datos que se mueven tan\nrápido como tus usuarios.",
        description:
            "Los loaders de React Router 7 transmiten datos directamente desde Workers. Sin client waterfalls ni spinners de carga: solo dashboards instantáneos.",
        highlights: ["Streaming loaders", "WebSockets ready", "Live KV updates", "P99 < 2ms"],
        accent: "text-emerald-400",
        border: "border-emerald-400/20",
        glow: "from-emerald-500/5",
        tagStyle: "border-emerald-400/20 text-emerald-400",
        dot: "bg-emerald-400",
        className: "md:col-span-2",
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
        tag: "Ligero",
        name: "Hono",
        logoSrc: "/images/brands/hono.svg",
        logoColor: "text-orange-500",
        shadowColor: "rgba(249, 115, 22, 0.5)",
        tagline: "Hecho para el Edge.\nRápido por defecto.",
        description:
            "Hono corre nativamente en Cloudflare Workers. Sin adaptadores, sin sobrecarga: un router ultra rápido que se siente como Express pero no pesa casi nada.",
        highlights: [
            "Runtime nativo de Workers",
            "Bundle < 1kb",
            "0ms cold start",
            "TypeScript nativo",
            "Ecosistema de Middleware",
            "APIs de estándar Web",
        ],
        badge: "Recomendado",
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
        tagline: "Probado en batalla.\nNivel Enterprise.",
        description:
            "¿Ya usas Spring Boot o Quarkus? Conecta tus servicios Java existentes como APIs externas. Tus Workers actúan como capa de Edge — Java maneja la lógica compleja.",
        highlights: [
            "Spring Boot / Quarkus",
            "Ecosistema maduro",
            "Soporte a largo plazo",
            "Listo para Compliance",
            "Amigable con Microservicios",
            "Mismas habilidades de equipo",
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


export const SERVICES: ServiceItem[] = [
    {
        number: "01",
        title: "Arranque Instantáneo",
        description:
            "Cimientos de alto rendimiento que escalan con tus usuarios. Olvida las configuraciones complejas.",
        icon: Zap,
        iconImage: "/images/brands/hono.svg",
        accent: "text-orange-400",
        border: "border-orange-400/20",
        glow: "from-orange-500/5",
        dot: "bg-orange-400",
        tag: "Rápido",
        tagStyle: "bg-orange-500/10 text-orange-400 border-orange-500/20",
        features: ["Carga Instantánea", "Cero Mantenimiento", "Global Edge"],
        cta: "Ver documentación",
    },
    {
        number: "02",
        title: "Arquitectura Enterprise",
        description:
            "Sistemas modernos con arquitectura lista para el Edge. Fiable, seguro y distribuido globalmente.",
        icon: Shield,
        iconImage: "/images/brands/cloudflare.svg",
        accent: "text-sky-400",
        border: "border-sky-400/20",
        glow: "from-sky-500/5",
        dot: "bg-sky-400",
        tag: "Enterprise",
        tagStyle: "bg-sky-500/10 text-sky-400 border-sky-500/20",
        features: ["Seguridad Nativa", "Escalabilidad Infinita", "Tipado Total"],
        cta: "Explorar arquitectura",
    },
    {
        number: "03",
        title: "Optimizado para Web",
        description:
            "Storefronts y apps ultra rápidas optimizadas para SEO y conversión. Carga instantánea en cada dispositivo.",
        icon: Globe,
        iconImage: "/images/brands/reactrouter.svg",
        accent: "text-emerald-400",
        border: "border-emerald-400/20",
        glow: "from-emerald-500/5",
        dot: "bg-emerald-400",
        tag: "Conversión",
        tagStyle: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        features: ["SEO nativo", "Streaming de datos", "Core Web Vitals"],
        cta: "Ver ejemplos",
    },
];
