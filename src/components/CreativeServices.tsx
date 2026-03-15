"use client";

import { motion } from "framer-motion";
import { Film, MonitorPlay, PenTool, Image as ImageIcon, Camera, Smartphone } from "lucide-react";

export default function CreativeServices() {
    const services = [
        { icon: <Film size={28} />, title: "Video Editing" },
        { icon: <MonitorPlay size={28} />, title: "Motion Graphics" },
        { icon: <PenTool size={28} />, title: "Graphic Design" },
        { icon: <ImageIcon size={28} />, title: "Product Shoots" },
        { icon: <Camera size={28} />, title: "Photography" },
        { icon: <Smartphone size={28} />, title: "Social Media Content" },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 },
    };

    return (
        <section className="py-[100px] md:py-[120px] px-6 max-w-[1280px] mx-auto relative z-20 w-full">
            <div className="mb-12 sm:mb-16 border-l-4 border-[#ff7a18] pl-4 sm:pl-6">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white mb-4 uppercase"
                >
                    Creative Services
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    viewport={{ once: true }}
                    className="text-xl text-white/50 max-w-2xl font-light"
                >
                    End-to-end visual execution to elevate your brand presence.
                </motion.p>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {services.map((service, idx) => (
                    <motion.div
                        key={idx}
                        variants={itemVariants}
                        className="group relative bg-[#121212]/80 backdrop-blur-xl border border-white/5 rounded-2xl p-8 transition-all duration-500 hover:border-[#ff7a18]/50 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,122,24,0.1)] flex items-center gap-6"
                    >
                        <div className="w-16 h-16 rounded-full bg-black border border-white/10 flex items-center justify-center text-white/50 group-hover:text-[#ff7a18] group-hover:border-[#ff7a18]/30 transition-colors duration-300">
                            {service.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-[#ff7a18] transition-colors duration-300">
                            {service.title}
                        </h3>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
