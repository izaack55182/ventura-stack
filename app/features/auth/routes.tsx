import { layout, route } from '@react-router/dev/routes'

export const authRoutes = [
    layout('features/auth/components/layout.tsx', [
        route('login', 'features/auth/components/login.tsx'),
        route('register', 'features/auth/components/register.tsx'),
    ]),
]
