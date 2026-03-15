"use client";

import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section className="py-[100px] md:py-[120px] px-6 max-w-[1280px] mx-auto flex flex-col items-center justify-center text-center relative z-20 overflow-hidden w-full">
            {/* Cinematic Gradient Background Glow */}
            <div className="absolute inset-0 -z-10 pointer-events-none flex items-center justify-center overflow-hidden">
                <div className="w-[200vw] h-[200vw] sm:w-[1000px] sm:h-[1000px] bg-[radial-gradient(circle_at_center,rgba(255,122,24,0.35),transparent_60%)] blur-[80px] sm:blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="w-full relative z-10 py-20 flex flex-col items-center"
            >

                <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 sm:mb-8 relative z-10 uppercase">
                    Let&apos;s Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff7a18] to-[#ffaa55]">Together</span>
                </h2>

                <p className="text-lg sm:text-xl text-white/50 mb-10 sm:mb-12 max-w-xl relative z-10 font-light text-center px-4 sm:px-0">
                    Ready to elevate your brand&apos;s visual presence? Drop a message and let&apos;s discuss your next big project.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 items-center w-full justify-center relative z-10 mt-4">
                    <div className="relative group">
                        {/* Glowing Background Behind CTA Button */}
                        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#ff7a18] to-[#ffaa55] blur-[20px] opacity-60 group-hover:opacity-90 transition duration-500" />

                        <a
                            href="https://wa.me/918545890413?text=Hi%20Ayush,%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative block px-10 py-5 rounded-full bg-[#ff7a18] text-black font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all duration-300 w-full sm:w-auto text-center"
                        >
                            Start a Project
                        </a>
                    </div>
                </div>

                <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-10 mt-12 sm:mt-16 relative z-10">
                    {[
                        { name: 'Email', href: 'mailto:ayush.17k@gmail.com?subject=Project%20Inquiry' },
                        { name: 'Instagram', href: 'https://instagram.com/ayushrai.1' },
                        { name: 'WhatsApp', href: 'https://wa.me/918545890413?text=Hi%20Ayush,%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.' }
                    ].map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            target={link.name !== 'Email' ? '_blank' : undefined}
                            rel={link.name !== 'Email' ? 'noopener noreferrer' : undefined}
                            className="text-white/40 hover:text-[#ff7a18] transition-colors uppercase tracking-widest text-xs sm:text-sm font-semibold"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            </motion.div>

            <div className="mt-24 text-white/30 text-sm flex gap-4 w-full justify-center">
                {/* <span>&copy; {new Date().getFullYear()} </span>
                <span></span> */}
            </div>
        </section>
    );
}
