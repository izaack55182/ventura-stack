// CORE
import { Outlet, type MetaFunction } from 'react-router'
import type { Route } from '@/rr/routes/layout/+types/layout-public'

// UTILS

// COMPONENTS
import { Layout } from '@/layouts/public-layout'



export default function PublicLayout() {
	return (
		<Layout>
			<Outlet />
		</Layout>
	)
}

export const meta: MetaFunction<typeof loader> = ({ data }) => {
	return [{ title: data?.meta.title }]
}
