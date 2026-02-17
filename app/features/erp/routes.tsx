import { layout, route } from '@react-router/dev/routes'

export const erpRoutes = [
    layout('features/erp/components/layout.tsx', [
        route('erp', 'features/erp/components/dashboard.tsx'),
        route('erp/settings', 'features/erp/components/settings.tsx'),
        route('erp/users', 'features/erp/components/users.tsx'),
        route('erp/inventory', 'features/erp/components/inventory.tsx'),
    ]),
]
