"use client";

import { motion } from "framer-motion";

export default function Showreel() {
    return (
        <section className="px-6 max-w-[1600px] mx-auto relative z-20 flex flex-col items-center">
            <div className="text-center mb-16 max-w-2xl">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-white mb-4 sm:mb-6 uppercase"
                >
                    Showreel
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    viewport={{ once: true }}
                    className="text-xl text-white/50 font-light"
                >
                    A cinematic collection of my best work.
                </motion.p>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative w-full aspect-video rounded-[24px] overflow-hidden bg-[#121212] border border-white/5 shadow-[0_0_80px_rgba(255,122,24,0.15)]"
            >
                {/* Cinematic Video Element */}
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                >
                    <source src="/video4.mp4" type="video/mp4" />
                </video>

                {/* Overlay Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none" />


            </motion.div>

            {/* Categories */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="flex flex-wrap justify-center gap-4 mt-12"
            >
                {["Video Editing", "Motion Graphics", "Content Creation"].map((tag) => (
                    <span
                        key={tag}
                        className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium tracking-wide uppercase shadow-sm"
                    >
                        {tag}
                    </span>
                ))}
            </motion.div>
        </section>
    );
}
