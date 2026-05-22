import { Architecture } from './architecture'
import { BackendChoice } from './backend-choice'
import { CTA } from './cta'
import { DatabaseChoice } from './database-choice'
import { DeveloperExperience } from './developer-experience'
import { Features } from './features'
import { Hero } from './hero'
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
			<BackendChoice />
			<DatabaseChoice />
			<Architecture />
			<TerminalSection />
			<CTA />
		</>
	)
}
