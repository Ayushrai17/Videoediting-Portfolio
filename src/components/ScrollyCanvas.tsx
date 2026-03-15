"use client";

import { useEffect, useRef, useState } from "react";
import { useTransform, useMotionValueEvent, MotionValue } from "framer-motion";

const FRAME_COUNT = 75;

interface ScrollyCanvasProps {
    scrollYProgress: MotionValue<number>;
}

export default function ScrollyCanvas({ scrollYProgress }: ScrollyCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            let loadedCount = 0;

            for (let i = 0; i < FRAME_COUNT; i++) {
                const img = new Image();
                // Format: frame_00_delay-0.067s.png
                const indexStr = i.toString().padStart(2, "0");
                img.src = `/sequence/frame_${indexStr}_delay-0.067s.png`;

                await new Promise((resolve) => {
                    img.onload = () => {
                        loadedCount++;
                        if (loadedCount === FRAME_COUNT) {
                            setImagesLoaded(true);
                        }
                        resolve(null);
                    };
                    img.onerror = () => {
                        // Handle missing frames gracefully if needed
                        loadedCount++;
                        if (loadedCount === FRAME_COUNT) {
                            setImagesLoaded(true);
                        }
                        resolve(null);
                    };
                });
                loadedImages.push(img);
            }
            imagesRef.current = loadedImages;
        };

        loadImages();
    }, []);

    // Use Framer Motion to calculate the current frame
    const currentFrame = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    const drawImage = (index: number) => {
        if (!canvasRef.current || !imagesRef.current[index]) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = imagesRef.current[index];

        // Set canvas dimensions to window size
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Object-fit: cover logic
        const imgRatio = img.width / img.height;
        const canvasRatio = canvas.width / canvas.height;

        let drawWidth = canvas.width;
        let drawHeight = canvas.height;
        let offsetX = 0;
        let offsetY = 0;

        if (canvasRatio > imgRatio) {
            drawHeight = canvas.width / imgRatio;
            offsetY = (canvas.height - drawHeight) / 2;
        } else {
            drawWidth = canvas.height * imgRatio;
            offsetX = (canvas.width - drawWidth) / 2;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Listen to scroll changes to update canvas
    useMotionValueEvent(currentFrame, "change", (latest) => {
        const frameIndex = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor(latest)));
        // Use requestAnimationFrame for smooth drawing
        requestAnimationFrame(() => drawImage(frameIndex));
    });

    // Handle resize and initial draw
    useEffect(() => {
        if (imagesLoaded) {
            drawImage(0);

            const handleResize = () => {
                const frameIndex = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor(currentFrame.get())));
                requestAnimationFrame(() => drawImage(frameIndex));
            };

            window.addEventListener("resize", handleResize);
            return () => window.removeEventListener("resize", handleResize);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [imagesLoaded]);

    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10 bg-black">
            {!imagesLoaded && (
                <div className="absolute inset-0 flex items-center justify-center text-white/50 text-sm">
                    Loading sequence...
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="w-full h-full block"
            />
            {/* Dark overlay to make text more readable */}
            <div className="absolute inset-0 bg-black/40 pointer-events-none" />
        </div>
    );
}
