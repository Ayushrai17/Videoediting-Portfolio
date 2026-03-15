"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence, useSpring, useMotionValue } from "framer-motion";
import { MessageCircle, ArrowUp } from "lucide-react";

const WHATSAPP_LINK =
    "https://wa.me/918545890413?text=Hi%20Ayush,%20I%20checked%20your%20portfolio%20website%20and%20we%20need%20to%20discuss%20a%20project%20with%20you.";

export default function FloatingWidgets() {
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [showCTA, setShowCTA] = useState(false);
    const [isMobile, setIsMobile] = useState(true);

    // Magnetic motion values
    const magnetX = useMotionValue(0);
    const magnetY = useMotionValue(0);
    const smoothX = useSpring(magnetX, { stiffness: 200, damping: 20, mass: 0.5 });
    const smoothY = useSpring(magnetY, { stiffness: 200, damping: 20, mass: 0.5 });

    const btnRef = useRef<HTMLAnchorElement | null>(null);

    // Detect touch/pointer type once on mount
    useEffect(() => {
        setIsMobile(window.matchMedia("(pointer: coarse)").matches);
    }, []);

    // Scroll visibility
    useEffect(() => {
        const onScroll = () => {
            setShowScrollTop(window.scrollY > 500);
            // Showreel appears after the 400vh cinematic hero
            setShowCTA(window.scrollY > window.innerHeight * 3.5);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Magnetic: attract button slightly toward cursor (desktop only)
    const handleMouseMove = useCallback(
        (e: MouseEvent) => {
            if (isMobile || !btnRef.current) return;
            const rect = btnRef.current.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = e.clientX - cx;
            const dy = e.clientY - cy;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const RADIUS = 120;
            if (dist < RADIUS) {
                const strength = (1 - dist / RADIUS) * 0.35;
                magnetX.set(dx * strength);
                magnetY.set(dy * strength);
            } else {
                magnetX.set(0);
                magnetY.set(0);
            }
        },
        [isMobile, magnetX, magnetY]
    );

    useEffect(() => {
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [handleMouseMove]);

    const resetMagnet = useCallback(() => {
        magnetX.set(0);
        magnetY.set(0);
    }, [magnetX, magnetY]);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    return (
        <div className="fixed bottom-6 right-5 sm:right-6 z-50 flex flex-col gap-3 items-end pointer-events-none">

            {/* Scroll-to-Top */}
            <AnimatePresence>
                {showScrollTop && (
                    <motion.button
                        key="scroll-top"
                        initial={{ opacity: 0, y: 16, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 16, scale: 0.8 }}
                        transition={{ duration: 0.25 }}
                        onClick={scrollToTop}
                        aria-label="Scroll to top"
                        className="pointer-events-auto p-3 rounded-full
                            bg-[#0e0e0e]/80 backdrop-blur-md
                            border border-white/10
                            text-white/60 hover:text-white
                            hover:border-[#ff7a18]/50 hover:bg-[#ff7a18]/10
                            shadow-[0_8px_20px_rgba(0,0,0,0.5)]
                            transition-all duration-300"
                    >
                        <ArrowUp size={18} />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* WhatsApp CTA */}
            <AnimatePresence>
                {showCTA && (
                    <motion.a
                        key="cta"
                        ref={btnRef}
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Chat on WhatsApp"
                        // Entry / exit with springy overshoot
                        initial={{ opacity: 0, scale: 0.4, y: 24 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.4, y: 24 }}
                        transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                        // Magnetic offset — stays at 0 on mobile
                        style={{ x: smoothX, y: smoothY, pointerEvents: "auto" }}
                        onMouseLeave={resetMagnet}
                        className="group relative flex items-center justify-center
                            w-14 h-14 rounded-full
                            bg-gradient-to-br from-[#ff7a18] to-[#ffb347]
                            text-black
                            shadow-[0_8px_28px_rgba(255,122,24,0.4)]
                            hover:shadow-[0_12px_44px_rgba(255,122,24,0.75)]
                            transition-shadow duration-300"
                    >
                        {/* Gentle float bob */}
                        <motion.span
                            animate={{ y: [0, -5, 0] }}
                            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                            className="flex items-center justify-center w-full h-full"
                        >
                            {/* Pulse ring: always on mobile, on-hover on desktop */}
                            <span className="absolute inset-0 rounded-full
                                animate-ping
                                bg-[#ff7a18]/30
                                opacity-60 sm:opacity-0 sm:group-hover:opacity-60
                                transition-opacity duration-300"
                            />
                            <MessageCircle size={26} className="relative z-10 fill-current drop-shadow" />
                        </motion.span>
                    </motion.a>
                )}
            </AnimatePresence>
        </div>
    );
}
