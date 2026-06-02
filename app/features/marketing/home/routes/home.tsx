import { getMeta } from '@/utils/misc'
import type { MetaFunction } from 'react-router'
import { Architecture } from '../components/architecture'
import { BatteriesIncluded } from '../components/batteries-included'
import { CTA } from '../components/cta'
import { DeveloperExperience } from '../components/developer-experience'
import { Features } from '../components/features'
import { Hero } from '../components/hero'
import { OrbitSection } from '../components/orbit-section'
import { TerminalSection } from '../components/terminal-section'
import { UseCases } from '../components/use-cases'

export async function loader() {
	return {
		title: 'Codenity Stack',
		description:
			'El Stack Open-Source para la Web Edge',
	}
}

export default function Home() {
	return (
		<>
			<Hero />
			<DeveloperExperience />
			<UseCases />
			<Features />
			<OrbitSection />
			<BatteriesIncluded />
			<Architecture />
			<TerminalSection />
			<CTA />
		</>
	)
}

export const meta: MetaFunction<typeof loader> = ({ data, matches, location }: any) => {
	return getMeta({
		title: data?.title,
		description: data?.description,
		matches,
		pathname: location.pathname,
	})
}
