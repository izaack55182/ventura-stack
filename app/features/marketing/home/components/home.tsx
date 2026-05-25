import { Architecture } from './architecture'
import { BatteriesIncluded } from './batteries-included'
import { CTA } from './cta'
import { DeveloperExperience } from './developer-experience'
import { Features } from './features'
import { Hero } from './hero'
import { OrbitSection } from './orbit-section'
import { TerminalSection } from './terminal-section'
import { UseCases } from './use-cases'

// ─── COMPONENT ───────────────────────────────────────────────────────────────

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
