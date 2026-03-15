"use client";

import { motion } from "framer-motion";

export default function GraphicDesign() {
    const designs = [
        {
            title: "Neon Cyberpunk Poster",
            category: "Poster Design",
            image: "/img1.jpg",
        },
        {
            title: "Minimalist Brand Identity",
            category: "Branding",
            image: "/img2.jpg",
        },
        {
            title: "Streetwear Campaign",
            category: "Social Media",
            image: "/img3.jpg",
        },
        {
            title: "Tech Event Thumbnail",
            category: "YouTube Design",
            image: "/img4.jpg",
        },
    ];

    return (
        <section className="py-[100px] md:py-[120px] px-6 max-w-[1280px] mx-auto relative z-20 w-full">
            <div className="mb-12 sm:mb-16 border-l-4 border-[#ff7a18] pl-4 sm:pl-6">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white uppercase"
                >
                    Graphic Design Work
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    viewport={{ once: true }}
                    className="mt-4 text-xl text-white/50 max-w-2xl font-light"
                >
                    Posters, Social Media Campaigns, and Complete Branding Assets.
                </motion.p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {designs.map((design, idx) => (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1, duration: 0.6 }}
                        viewport={{ once: true, margin: "-100px" }}
                        key={idx}
                        className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#121212] border border-white/5 box-border"
                    >
                        <img
                            src={design.image}
                            alt={design.title}
                            className="absolute inset-0 w-full h-full object-cover opacity-90"
                        />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
