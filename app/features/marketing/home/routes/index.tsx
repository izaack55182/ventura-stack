import { getMeta } from '@/utils/misc'
import type { MetaFunction } from 'react-router'

// COMPONENTS
import Home from '../components/home'

export async function loader() {
	return {
		title: 'Codenity Stack | El Stack Open-Source para la Web Edge',
		description:
			'React Router v7, Hono, Cloudflare Workers y Bun en un solo stack. Builds 10x más rápidos, 0ms de cold start y despliegue en 300+ nodos globales.',
	}
}

export default function Index() {
	return <Home />
}

export const meta: MetaFunction<typeof loader> = ({ data, matches, location }: any) => {
	return getMeta({
		title: data?.title,
		description: data?.description,
		matches,
		pathname: location.pathname,
	})
}
