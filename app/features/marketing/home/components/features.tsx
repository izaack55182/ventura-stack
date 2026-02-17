import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { FEATURES } from "../constants";
import { useState } from "react";
import { MorphingText } from "@/components/ui/morphing-text";
import { Safari } from "@/components/ui/safari";

export function Features() {
    const [activeIndex, setActiveIndex] = useState(0);

    // Extract technology names for morphing text
    const techNames = FEATURES.map((f) => f.title);

    // Sync color with morphing text index changes
    const handleIndexChange = (newIndex: number) => {
        setActiveIndex(newIndex);
    };

    const activeFeature = FEATURES[activeIndex];

    return (
        <section className="w-full px-4 py-24 bg-background">
            <div className="mx-auto max-w-7xl">
                {/* Section header */}
                <div className="mb-20 flex flex-col items-center gap-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm"
                    >
                        The Stack
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black tracking-tight text-foreground"
                    >
                        Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">scale</span>.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="max-w-2xl text-lg text-muted-foreground leading-relaxed"
                    >
                        We've chosen the most performant tools available to ensure your application
                        starts fast and stays fast, no matter where your users are.
                    </motion.p>
                </div>

                {/* Two Column Layout: Morphing Text + Safari */}
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Side: Morphing Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        {/* Main Headline with Morphing Text */}
                        <div className="space-y-6">
                            <h3 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-foreground">
                                Built with
                            </h3>
                            <div
                                className="min-h-[80px] md:min-h-[120px] flex items-start"
                            >
                                <MorphingText
                                    texts={techNames}
                                    className="!text-4xl md:!text-6xl lg:!text-7xl !h-20 md:!h-28 !leading-none !w-full !text-left !mx-0"
                                    style={{
                                        color: activeFeature?.hoverColor || "#ec4899",
                                        transition: "color 0.7s ease-in-out"
                                    }}
                                    onIndexChange={handleIndexChange}
                                />
                            </div>
                        </div>

                        <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg">
                            Create stunning applications that bring your ideas to life.
                            Elevate your user experience with modern tools and
                            cutting-edge technologies that captivate users and keep them
                            engaged.
                        </p>
                    </motion.div>

                    {/* Right Side: Safari Component */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <Safari url="magicui.design" className="w-full" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}