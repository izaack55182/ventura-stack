import { Hero } from "./hero";
import { Metrics } from "./metrics";
import { Features } from "./features";
import { Architecture } from "./architecture";
import { TerminalSection } from "./terminal-section";



// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function Home() {
    return (
        <div className="relative w-full flex flex-col items-center overflow-hidden bg-background">
            <Hero />
            <Metrics />
            <Features />
            <Architecture />
            <TerminalSection />
        </div>
    );
}