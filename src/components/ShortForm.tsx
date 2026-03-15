"use client";

import { motion } from "framer-motion";

export default function ShortForm() {
    const projects = [
        {
            type: "laptop",
            title: "Gaming Documentary",
            views: "",
            video: "/video3.mp4",
        },
        {
            type: "laptop",
            title: "Tech Video",
            views: "",
            video: "/video2.mp4",
        },
        {
            type: "mobile",
            title: "",
            views: "",
            video: "/video8.mp4",
        },
        {
            type: "laptop",
            title: "Russia Ukraine War",
            views: "",
            video: "/video7.mp4",
        },
        {
            type: "laptop",
            title: "Donald Trump Documentary",
            views: "",
            video: "/video5.mp4",
        },
    ];

    return (
        <section className="py-[100px] md:py-[120px] px-6 max-w-[1280px] mx-auto relative z-20 w-full">
            <div className="mb-12 sm:mb-16 border-l-4 border-[#ff7a18] pl-4 sm:pl-6 flex flex-col md:flex-row md:items-end gap-4 w-full">
                <div>
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white uppercase"
                    >
                        Video Editing Work
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="mt-4 text-xl text-white/50 max-w-xl font-light"
                    >
                        Viral cuts, rapid visual hooks, and social-first aesthetics.
                    </motion.p>
                </div>
            </div>

            {/* Desktop / Mobile Collage Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_minmax(300px,380px)_1fr] gap-6 lg:gap-8 auto-rows-min items-center">

                {/* 1. Top Left Laptop */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="relative w-full aspect-video rounded-[1.5rem] p-1 lg:p-1.5 bg-gradient-to-b from-[#444] to-[#111] shadow-[0_20px_40px_rgba(0,0,0,0.5)] lg:col-start-1 lg:row-start-1"
                >
                    <div className="relative w-full h-full rounded-[1.2rem] overflow-hidden bg-black border border-white/10">
                        <video
                            src={projects[0].video}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover opacity-90"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none" />
                        <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 z-10">
                            <h3 className="text-white font-bold text-base xs:text-lg mb-1">{projects[0].title}</h3>
                            <p className="text-white/60 text-xs sm:text-sm font-medium">{projects[0].views}</p>
                        </div>
                    </div>
                </motion.div>

                {/* 2. Bottom Left Laptop */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="relative w-full aspect-video rounded-[1.5rem] p-1 lg:p-1.5 bg-gradient-to-b from-[#444] to-[#111] shadow-[0_20px_40px_rgba(0,0,0,0.5)] lg:col-start-1 lg:row-start-2"
                >
                    <div className="relative w-full h-full rounded-[1.2rem] overflow-hidden bg-black border border-white/10">
                        <video
                            src={projects[1].video}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover opacity-90"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none" />
                        <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 z-10">
                            <h3 className="text-white font-bold text-base xs:text-lg mb-1">{projects[1].title}</h3>
                            <p className="text-white/60 text-xs sm:text-sm font-medium">{projects[1].views}</p>
                        </div>
                    </div>
                </motion.div>

                {/* 3. CENTER MOBILE (Spans 2 rows) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.7 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="relative w-full lg:max-w-[380px] mx-auto hidden lg:flex flex-col aspect-[9/16] rounded-[2.5rem] p-1.5 bg-gradient-to-b from-[#333] to-[#111] shadow-[0_30px_60px_rgba(0,0,0,0.6)] lg:col-start-2 lg:row-start-1 lg:row-span-2"
                >
                    <div className="relative w-full h-full rounded-[2.2rem] overflow-hidden bg-black border border-white/10">
                        <video
                            src={projects[2].video}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover opacity-90"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none" />
                        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />

                        {/* Dynamic Island */}
                        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-full z-10 border border-white/5 shadow-inner" />

                        <div className="absolute bottom-8 left-6 right-6 z-10 text-center">
                            <h3 className="text-white font-bold text-2xl leading-tight mb-2 drop-shadow-md">{projects[2].title}</h3>
                            <p className="text-white/60 text-base font-medium">{projects[2].views}</p>
                        </div>
                    </div>
                </motion.div>

                {/* Mobile Fallback for the center item */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="relative w-full lg:hidden aspect-[9/16] md:col-span-2 max-w-[400px] mx-auto rounded-[2rem] p-1 lg:p-1.5 bg-gradient-to-b from-[#333] to-[#111] shadow-2xl"
                >
                    <div className="relative w-full h-full rounded-[1.7rem] overflow-hidden bg-black border border-white/10">
                        <video
                            src={projects[2].video}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover opacity-90"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none" />
                        <div className="absolute bottom-6 left-5 right-5 z-10">
                            <h3 className="text-white font-bold text-lg mb-1">{projects[2].title}</h3>
                            <p className="text-white/60 text-sm font-medium">{projects[2].views}</p>
                        </div>
                    </div>
                </motion.div>

                {/* 4. Top Right Laptop */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="relative w-full aspect-video rounded-[1.5rem] p-1 lg:p-1.5 bg-gradient-to-b from-[#444] to-[#111] shadow-[0_20px_40px_rgba(0,0,0,0.5)] lg:col-start-3 lg:row-start-1"
                >
                    <div className="relative w-full h-full rounded-[1.2rem] overflow-hidden bg-black border border-white/10">
                        <video
                            src={projects[3].video}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover opacity-90"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none" />
                        <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 z-10 text-right">
                            <h3 className="text-white font-bold text-base xs:text-lg mb-1">{projects[3].title}</h3>
                            <p className="text-white/60 text-xs sm:text-sm font-medium">{projects[3].views}</p>
                        </div>
                    </div>
                </motion.div>

                {/* 5. Bottom Right Laptop */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="relative w-full aspect-video rounded-[1.5rem] p-1 lg:p-1.5 bg-gradient-to-b from-[#444] to-[#111] shadow-[0_20px_40px_rgba(0,0,0,0.5)] lg:col-start-3 lg:row-start-2"
                >
                    <div className="relative w-full h-full rounded-[1.2rem] overflow-hidden bg-black border border-white/10">
                        <video
                            src={projects[4].video}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover opacity-90"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none" />
                        <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 z-10 text-right">
                            <h3 className="text-white font-bold text-base xs:text-lg mb-1">{projects[4].title}</h3>
                            <p className="text-white/60 text-xs sm:text-sm font-medium">{projects[4].views}</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
