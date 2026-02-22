// app/routes.ts
import {
    type RouteConfig,
    route,
} from "@react-router/dev/routes";

// Importamos las rutas de las features
import { marketingRoutes } from "./features/marketing/routes";
import { authRoutes } from "./features/auth/routes";
import { erpRoutes } from "./features/erp/routes";

export default [
    // 1. PUBLIC / MARKETING
    ...marketingRoutes,

    // 2. AUTHENTICATION
    ...authRoutes,

    // 3. APPLICATION (ERP)
    ...erpRoutes,

    // 4. RESOURCE ROUTES
    route("resource/color-scheme", "routes/resource/color-scheme.tsx"),

    // 5. SYSTEM / ERRORS
    route("404", "routes/404.tsx"),
    route("500", "routes/500.tsx"),
    route("*", "routes/catch-all.tsx"),
] satisfies RouteConfig;