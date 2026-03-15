"use client";

import { useTransform, motion, MotionValue } from "framer-motion";

interface OverlayTextProps {
    scrollYProgress: MotionValue<number>;
}

export default function OverlayText({ scrollYProgress }: OverlayTextProps) {
    // Section 1: 0% - 30%
    const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.25, 0.3], [0, 1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

    // Section 2: 30% - 60%
    const opacity2 = useTransform(scrollYProgress, [0.3, 0.4, 0.55, 0.6], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.3, 0.6], [50, -50]);

    // Section 3: 60% - 90%
    const opacity3 = useTransform(scrollYProgress, [0.6, 0.7, 0.85, 0.9], [0, 1, 1, 0]);
    const x3 = useTransform(scrollYProgress, [0.6, 0.7], [100, 0]);
    const y3 = useTransform(scrollYProgress, [0.6, 0.9], [0, -30]);

    return (
        <div className="fixed inset-0 pointer-events-none z-10 flex flex-col items-center justify-center">
            {/* Intro */}
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="absolute flex flex-col items-center justify-center text-center"
            >
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-white mb-4">
                    Ayush Rai
                </h1>
                <p className="text-xl md:text-2xl text-white/70 font-light">
                    Creative Visual Designer
                </p>
            </motion.div>

            {/* Zoom Moment */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute left-5 md:left-32 top-1/2 -translate-y-1/2 max-w-[80vw] sm:max-w-sm"
            >
                <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter text-white leading-tight">
                    I build cinematic <br /> digital experiences
                </h2>
            </motion.div>

            {/* Side Profile */}
            <motion.div
                style={{ opacity: opacity3, x: x3, y: y3 }}
                className="absolute right-5 md:right-32 top-1/2 -translate-y-1/2 max-w-[80vw] sm:max-w-sm text-right"
            >
                <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter text-white leading-tight">
                    Bridging design <br /> and engineering
                </h2>
            </motion.div>
        </div>
    );
}
