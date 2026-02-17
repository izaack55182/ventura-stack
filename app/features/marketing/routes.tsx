import { layout, route, index } from '@react-router/dev/routes'

export const marketingRoutes = [
    // HOME ROUTES
    // HOME ROUTES
    layout('routes/layout/layout-public.tsx', [
        index('features/marketing/home/routes/index.tsx'),
        route('about', 'features/marketing/about/routes/index.tsx'),
        route('pricing', 'features/marketing/pricing/routes/index.tsx'),
    ]),


]
