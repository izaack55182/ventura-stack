import { Hero } from "./hero";
import { Metrics } from "./metrics";
import { Features } from "./features";
import { Architecture } from "./architecture";
import { TerminalSection } from "./terminal-section";
import { DeveloperExperience } from "./developer-experience";
import { UseCases } from "./use-cases";
import { BackendChoice } from "./backend-choice";
import { DatabaseChoice } from "./database-choice";
import { CTA } from "./cta";


// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function Home() {
    return (
        <div className="relative w-full flex flex-col items-center bg-background">
            <Hero />
            <Metrics />
            <DeveloperExperience />
            <UseCases />
            <Features />
            <BackendChoice />
            <DatabaseChoice />
            <Architecture />
            <TerminalSection />
            <CTA />
        </div>
    );
}
