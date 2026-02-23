import type { MetaFunction } from 'react-router'
// COMPONENTS
import Home from '../components/home'

export async function loader() {
	return { title: 'Codenity Stack - Home' }
}

export default function Index() {
	return (
		<>
			<Home />
		</>
	)
}

export const meta: MetaFunction<typeof loader> = ({ data }) => {
	const title = data?.title ?? 'Codenity Stack - Engineering Precision'
	const description =
		'Build high-performance digital experiences with precision engineering. The ultimate stack for modern web applications.'

	return [
		{ title },
		{ name: 'description', content: description },
		// Open Graph
		{ property: 'og:title', content: title },
		{ property: 'og:description', content: description },
		{ property: 'og:url', content: 'https://codenity-stack.pages.dev/' }, // Replace with real URL
		// Twitter
		{ name: 'twitter:title', content: title },
		{ name: 'twitter:description', content: description },
	]
}
