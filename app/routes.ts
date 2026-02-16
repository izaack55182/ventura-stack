// app/routes.ts
import {
    index,
    layout,
    type RouteConfig,
    route,
} from "@react-router/dev/routes";

// Importamos las rutas de las features (como en tu inspiración)
import { marketingRoutes } from "./features/marketing/routes";

export default [
    // 1. PUBLIC / MARKETING (Usando tu nueva estructura modular)
    ...marketingRoutes,

    // 2. AUTHENTICATION (Asegúrate que estos archivos existan en estas rutas)
    layout("routes/auth/layout.tsx", [
        route("login", "routes/auth/login.tsx"),
        route("register", "routes/auth/register.tsx"),
    ]),

    // 3. APPLICATION (ERP)
    layout("routes/erp/layout.tsx", [
        route("erp", "routes/erp/dashboard.tsx"),
        route("erp/settings", "routes/erp/settings.tsx"),
        route("erp/users", "routes/erp/users.tsx"),
        route("erp/inventory", "routes/erp/inventory.tsx"),
    ]),
] satisfies RouteConfig;