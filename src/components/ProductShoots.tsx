"use client";

import { motion } from "framer-motion";

export default function ProductShoots() {
    const images = [
        "/img5.jpg", // Headphone
        "/img6.jpg", // Shoe
        "/img7.jpg", // Watch
        "/img8.jpg", // Cosmetics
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
                    Product Shoots
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    viewport={{ once: true }}
                    className="mt-4 text-xl text-white/50 max-w-xl font-light"
                >
                    Commercial aesthetic photography elevating product perception.
                </motion.p>
            </div>

            {/* Elegant Side-by-Side Gallery Layout */}
            <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
                {images.map((src, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1, duration: 0.7 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="group relative overflow-hidden rounded-2xl bg-[#121212] cursor-pointer border border-white/5 box-border aspect-[3/4]"
                    >
                        <img
                            src={src}
                            alt={`Product Shoot ${idx + 1}`}
                            className="absolute inset-0 w-full h-full object-cover opacity-80 transition-all duration-1000 group-hover:scale-105 group-hover:opacity-100"
                        />

                        {/* Elegant Hover Glow Border (Replaces text overlay) */}
                        <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#ff7a18]/50 rounded-2xl transition-colors duration-500 pointer-events-none" />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
