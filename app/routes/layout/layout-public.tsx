// CORE
import { Outlet } from 'react-router'

// COMPONENTS
import { Layout } from '@/layouts/public-layout'

export default function PublicLayout() {
	return (
		<Layout>
			<Outlet />
		</Layout>
	)
}
