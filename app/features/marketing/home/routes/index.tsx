import type { MetaFunction } from 'react-router'
// COMPONENTS
import { createDomain, getMeta } from '@/lib/misc'
import Home from '../components/home'

export async function loader({ request }: { request: Request }) {
	const origin = createDomain(request)
	return { title: 'Codenity Stack - Engineering Precision', origin }
}

export default function Index() {
	return (
		<>
			<Home />
		</>
	)
}

export const meta: MetaFunction<typeof loader> = ({ data }) => {
	const origin = data?.origin ?? 'https://codenity-stack.pages.dev'
	const description =
		'Build high-performance digital experiences with precision engineering. The ultimate stack for modern web applications.'

	return getMeta({
		title: data?.title,
		description,
		origin,
	})
}
