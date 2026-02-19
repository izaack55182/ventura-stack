import { cn } from "@/lib/utils";

// Torres de fondo — solo dots grises estáticos
const TOWERS = [
    { height: 20, delay: 0 },
    { height: 28, delay: 0.3 },
    { height: 16, delay: 0.8 },
    { height: 42, delay: 0.1 },
    { height: 24, delay: 0.5 },
    { height: 48, delay: 0.2 },
    { height: 18, delay: 1.1 },
    { height: 32, delay: 0.6 },
    { height: 40, delay: 0.4 },
    { height: 22, delay: 0.9 },
    { height: 46, delay: 0.15 },
    { height: 14, delay: 0.7 },
    { height: 26, delay: 0.35 },
    { height: 36, delay: 1.2 },
    { height: 44, delay: 0.55 },
    { height: 17, delay: 0.85 },
    { height: 34, delay: 0.25 },
    { height: 15, delay: 1.0 },
    { height: 25, delay: 0.45 },
    { height: 38, delay: 0.65 },
];

// Luces naranjas flotantes — posición relativa a cada torre
const LIGHTS = [
    { col: 0, delay: 0, duration: 8.0, size: 4 },
    { col: 2, delay: 0.8, duration: 8.2, size: 5 },
    { col: 4, delay: 0.5, duration: 7.8, size: 4 },
    { col: 5, delay: 0.2, duration: 8.5, size: 6 },
    { col: 7, delay: 1.1, duration: 7.9, size: 4 },
    { col: 8, delay: 0.4, duration: 8.3, size: 5 },
    { col: 10, delay: 0.15, duration: 8.1, size: 6 },
    { col: 11, delay: 0.9, duration: 7.7, size: 4 },
    { col: 13, delay: 1.4, duration: 8.4, size: 5 },
    { col: 15, delay: 0.6, duration: 8.0, size: 4 },
    { col: 16, delay: 0.3, duration: 7.6, size: 5 },
    { col: 18, delay: 1.8, duration: 8.6, size: 4 },
];

function DotTower({ height }: { height: number }) {
    return (
        <div className="flex flex-col-reverse items-center gap-[4px] flex-1">
            {Array.from({ length: height }).map((_, i) => (
                <div
                    key={i}
                    className="w-[3px] h-[3px] rounded-full flex-shrink-0 bg-neutral-300 dark:bg-white/20"
                    style={{ opacity: Math.max(0.06, 1 - (i / height) * 0.88) }}
                />
            ))}
        </div>
    );
}

export function EdgeActivity() {
    const totalCols = TOWERS.length;

    return (
        <div className="relative w-full h-full min-h-[420px] rounded-2xl border border-border/40 bg-neutral-100 dark:bg-[#080808] overflow-hidden">

            {/* Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#f5f5f5_95%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_40%,#080808_95%)] pointer-events-none z-20" />

            {/* Top fade */}
            <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-neutral-100 to-transparent dark:from-[#080808] pointer-events-none z-20" />

            {/* Bottom glow line */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent z-10" />

            {/* Torres de dots — fondo */}
            <div className="absolute bottom-8 left-4 right-4 flex items-end justify-between z-0">
                {TOWERS.map((t, i) => (
                    <DotTower key={i} height={t.height} />
                ))}
            </div>

            {/* Luces naranjas flotantes — encima */}
            <div className="absolute bottom-8 left-4 right-4 flex items-end justify-between z-10 pointer-events-none">
                {TOWERS.map((tower, colIndex) => {
                    const light = LIGHTS.find((l) => l.col === colIndex);
                    if (!light) return <div key={colIndex} className="flex-1" />;

                    // Cada dot ocupa ~7px (3px dot + 4px gap)
                    const riseHeight = tower.height * 7;

                    return (
                        <div key={colIndex} className="flex-1 flex justify-center relative">
                            <div
                                style={{
                                    position: "absolute",
                                    bottom: 0,
                                    animationName: "none",
                                    animation: `float-light-${colIndex} ${light.duration}s ease-in-out ${light.delay}s infinite`,
                                }}
                            >
                                {/* Halo */}
                                <div
                                    className="rounded-full bg-orange-500/20 dark:bg-orange-400/30 blur-md absolute"
                                    style={{
                                        width: light.size * 6,
                                        height: light.size * 6,
                                        top: "50%",
                                        left: "50%",
                                        transform: "translate(-50%, -50%)",
                                    }}
                                />
                                {/* Core */}
                                <div
                                    className="rounded-full bg-orange-500 dark:bg-orange-400 relative z-10"
                                    style={{
                                        width: light.size,
                                        height: light.size,
                                        boxShadow: `0 0 ${light.size * 3}px ${light.size}px rgba(249,115,22,0.8)`,
                                    }}
                                />
                            </div>
                            {/* Keyframe único por columna con su propia altura */}
                            <style>{`
                                @keyframes float-light-${colIndex} {
                                    0%   { transform: translateY(0px);              opacity: 0; }
                                    8%   { opacity: 1; }
                                    25%  { transform: translateY(-${riseHeight}px); opacity: 1; }
                                    75%  { transform: translateY(-${riseHeight}px); opacity: 1; }
                                    90%  { transform: translateY(-${riseHeight}px); opacity: 0; }
                                    100% { transform: translateY(0px);              opacity: 0; }
                                }
                            `}</style>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}