"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import OverlayText from "@/components/OverlayText";

// V2 Redesign Components
import Showreel from "@/components/Showreel";
import CreativeServices from "@/components/CreativeServices";
import ShortForm from "@/components/ShortForm";
import GraphicDesign from "@/components/GraphicDesign";
import ProductShoots from "@/components/ProductShoots";
import Software from "@/components/Software";
import Contact from "@/components/Contact";
import FloatingWidgets from "@/components/FloatingWidgets";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  // We track the scroll progress of the first 400vh container.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Start tracking when the top of the container hits the top of the viewport
    // Stop tracking when the bottom of the container hits the bottom of the viewport
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-black min-h-screen text-white">
      {/* 
        This is our scroll tracking container for the cinematic sequence.
        It is 400vh tall to allow plenty of scroll room.
      */}
      <div ref={containerRef} className="relative h-[400vh]">
        {/* The canvas and text overlay stick to the screen while we scroll the 400vh container */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ScrollyCanvas scrollYProgress={scrollYProgress} />
          <OverlayText scrollYProgress={scrollYProgress} />
        </div>
      </div>

      {/* 
        V2 Redesign Sequence Flowing exactly in order under the scroll canvas
      */}
      <div className="relative z-20 flex flex-col pt-32 bg-[#0B0B0B]">
        {/* Cinematic grid backdrop strictly for the post-hero sections */}
        <div className="absolute inset-0 z-0 bg-grid-cinematic pointer-events-none" />

        <Showreel />
        <CreativeServices />
        <ShortForm />
        <GraphicDesign />
        <ProductShoots />
        <Software />
        <Contact />
      </div>

      {/* Persistent Floating Buttons */}
      <FloatingWidgets />
    </main>
  );
}
