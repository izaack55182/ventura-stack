
import { layout, prefix, route, type RouteConfig } from '@react-router/dev/routes'

// Importamos las rutas de las features
import { marketingRoutes } from "./features/marketing/routes";
import { securityRoutes } from "./features/security/routes";
import { coreRoutes } from "./features/core/routes";
import { crmRoutes } from "./features/crm/routes";
import { userRoutes } from "./features/user/routes";
import { settingsRoutes } from "./features/settings/routes";
import { accountingRoutes } from "./features/accounting/routes";
import { inventoryRoutes } from "./features/inventory/routes";
import { invoicingRoutes } from "./features/invoicing/routes";
import { analyticsRoutes } from "./features/analytics/routes";

export default [
    // 1. PUBLIC / MARKETING
    ...marketingRoutes,

    // 2. AUTHENTICATION (SECURITY)
    ...securityRoutes,

    // 3. APPLICATION (CENTRALIZED)
    ...prefix("c", [
        layout("routes/layout/layout-app.tsx", [
            ...coreRoutes,
            ...crmRoutes,
            ...userRoutes,
            ...settingsRoutes,
            ...accountingRoutes,
            ...inventoryRoutes,
            ...invoicingRoutes,
            ...analyticsRoutes,
        ])
    ]),

    // 4. RESOURCE ROUTES
    route("resource/color-scheme", "routes/resource/color-scheme.tsx"),

    // 5. SYSTEM / ERRORS
    route("404", "routes/404.tsx"),
    route("500", "routes/500.tsx"),
    route("*", "routes/catch-all.tsx"),
] satisfies RouteConfig;