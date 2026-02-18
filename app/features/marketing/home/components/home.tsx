import { Hero } from "./hero";
import { Metrics } from "./metrics";
import { Features } from "./features";
import { Architecture } from "./architecture";
import { TerminalSection } from "./terminal-section";
import { DeveloperExperience } from "./developer-experience";
import { UseCases } from "./use-cases";
import { ServicesOverview } from "./services-overview";
import { BackendChoice } from "./backend-choice";
import { CTA } from "./cta";


// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function Home() {
    return (
        <div className="relative w-full flex flex-col items-center bg-background">
            <Hero />
            <Metrics />
            <Features />
            <DeveloperExperience />
            <Architecture />
            <UseCases />
            <ServicesOverview />
            <BackendChoice />
            <TerminalSection />
            <CTA />
        </div>
    );
}
