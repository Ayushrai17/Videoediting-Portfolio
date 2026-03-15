"use client";

import { motion } from "framer-motion";

export default function Software() {
    const tools = [
        { name: "DaVinci Resolve", level: 95 },
        { name: "After Effects", level: 90 },
        { name: "Premiere Pro", level: 85 },
        { name: "Photoshop", level: 88 },
        { name: "Illustrator", level: 75 },
        { name: "Lightroom", level: 92 },
        { name: "Figma", level: 80 },
        { name: "CapCut", level: 98 },
    ];

    return (
        <section className="py-[100px] md:py-[120px] px-6 max-w-[1280px] mx-auto relative z-20 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 w-full">
                {/* Left Intro Panel */}
                <div>
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white uppercase border-l-4 border-[#ff7a18] pl-4 sm:pl-6 mb-6 sm:mb-8 leading-tight"
                    >
                        Software Proficiency
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-xl text-white/50 leading-relaxed font-light mb-8 max-w-lg"
                    >
                        A high-end toolkit built for performance. From cinematic color grading to rapid social exports, equipped with the industry standards.
                    </motion.p>
                </div>

                {/* Right Bars Panel */}
                <div className="flex flex-col justify-center space-y-8">
                    {tools.map((tool, idx) => (
                        <div key={idx} className="w-full group">
                            <div className="flex justify-between items-end mb-3">
                                <span className="font-bold tracking-wide text-white/80 group-hover:text-white transition-colors duration-300">{tool.name}</span>
                                <span className="text-[#ff7a18] font-mono text-sm tracking-widest">{tool.level}%</span>
                            </div>
                            <div className="h-3 w-full bg-[#1a1a1a] rounded-full overflow-hidden border border-white/5 shadow-inner">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${tool.level}%` }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 1.5, ease: "easeOut", delay: idx * 0.1 }}
                                    className="h-full bg-gradient-to-r from-[#ff7a18]/40 via-[#ff7a18]/80 to-[#ff7a18] rounded-full relative group-hover:shadow-[0_0_15px_rgba(255,122,24,0.5)] transition-shadow duration-500"
                                >
                                    {/* Subtle animated shine effect over the progress bar */}
                                    <div className="absolute top-0 bottom-0 left-0 right-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full -translate-x-full animate-[shimmer_2s_infinite]" />
                                </motion.div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
