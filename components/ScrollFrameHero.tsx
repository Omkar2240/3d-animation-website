'use client';

import { useEffect, useRef, useState } from 'react';
import { TOTAL_FRAMES, getFrame, preloadFrames } from '@/lib/preloadFrames';
import { mapScrollToFrame } from '@/lib/scrollUtils';

const ScrollFrameHero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [loadProgress, setLoadProgress] = useState(0);
    const [currentFrame, setCurrentFrame] = useState(1);
    const requestRef = useRef<number>(null);

    // Preload frames on mount
    useEffect(() => {
        const loadImages = async () => {
            // We don't use 'await' for the loading to finish to set isLoading(false)
            // because preloadFrames resolves early (after 10 frames).
            // Instead, we watch the progress.
            await preloadFrames((loaded, total) => {
                const progress = Math.round((loaded / total) * 100);
                setLoadProgress(progress);

                if (loaded === total) {
                    // Small delay for smooth transition
                    setTimeout(() => {
                        setIsLoading(false);
                    }, 500);
                }
            });
        };
        loadImages();
    }, []);

    // Sync canvas size
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                const canvas = canvasRef.current;
                // Use window inner sizes or container sizes
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;

                // Redraw current frame after resize
                const img = getFrame(currentFrame);
                if (img) {
                    renderFrame(img, canvas);
                }
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial size

        return () => window.removeEventListener('resize', handleResize);
    }, [currentFrame]); // Re-bind if currentFrame changes (mostly for the redraw)

    const renderFrame = (img: HTMLImageElement | null, canvas: HTMLCanvasElement) => {
        if (!img || !canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // specialized 'cover' scaling for canvas
        const aspect = img.width / img.height;
        const canvasAspect = canvas.width / canvas.height;
        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasAspect > aspect) {
            drawWidth = canvas.width;
            drawHeight = canvas.width / aspect;
            offsetX = 0;
            offsetY = (canvas.height - drawHeight) / 2;
        } else {
            drawHeight = canvas.height;
            drawWidth = canvas.height * aspect;
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Initial render when loading finishes
    useEffect(() => {
        if (!isLoading && canvasRef.current) {
            const img = getFrame(currentFrame);
            if (img) {
                renderFrame(img, canvasRef.current);
            }
        }
    }, [isLoading, currentFrame]);

    // Scroll loop
    useEffect(() => {
        if (isLoading) return;

        const handleScroll = () => {
            if (!containerRef.current || !canvasRef.current) return;

            const container = containerRef.current;
            const rect = container.getBoundingClientRect();
            // const scrollHeight = container.scrollHeight - window.innerHeight; // Unused 

            // Calculate how far we are scrolled *into* the container logic
            // Since the container is very tall and the 'sticky' part is the canvas
            // But we are using the window scroll relative to the container's position in the document?
            // Actually, usually simpler: 
            // The container is 500vh tall.
            // The canvas is sticky inside it (top-0).
            // We calculate progress based on window.scrollY relative to the container's top and height.

            // More robust calculation:
            const scrollTop = -rect.top;
            const maxScroll = rect.height - window.innerHeight;

            let progress = scrollTop / maxScroll;
            progress = Math.max(0, Math.min(1, progress));

            const frameIndex = mapScrollToFrame(progress, TOTAL_FRAMES);

            // Only redraw if frame changed
            if (frameIndex !== currentFrame) {
                setCurrentFrame(frameIndex);
                // We don't render here directly, we let the currentFrame effect or the next loop handle it?
                // Actually the original code rendered here:
                const img = getFrame(frameIndex);
                if (img && canvasRef.current) {
                    renderFrame(img, canvasRef.current);
                }
            }
        };

        // Use passive scroll listener or rAF loop?
        // rAF loop is smoother if we decouple scroll read from render.
        // But for simplicity, let's trigger on scroll but throttled by rAF (effectively)

        let ticking = false;
        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });

        // Initial check in case we start scrolled down
        handleScroll();

        return () => window.removeEventListener('scroll', onScroll);
    }, [isLoading, currentFrame]);


    // Text Overlay Logic
    // Frames 1–25: Speed + Execution
    // Frames 26–40: Creative Output
    // Frames 41–181: Full Service

    const getTextContent = (frame: number) => {
        if (frame <= 47) {
            return {
                step: "01",
                total: "03",
                headline: "Speed + Execution",
                subtext: "We move fast, ship clean, and deliver on time."
            };
        } else if (frame <= 105) {
            return {
                step: "02",
                total: "03",
                headline: "Creative Output",
                subtext: "Motion, design, and visuals that grab attention instantly."
            };
        } else {
            return {
                step: "03",
                total: "03",
                headline: "Full Service",
                subtext: "Strategy → Design → Development → Launch. End-to-end."
            };
        }
    };

    const textData = getTextContent(currentFrame);

    // Opacity transition logic could be complex, but let's keep it simple with CSS transitions on the text changes
    // Or fade out/in near boundaries? For now, standard React update with CSS transition.

    return (
        <div ref={containerRef} className="relative h-[500vh] bg-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden">

                {/* Loader */}
                {isLoading && (
                    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black text-white">
                        <div className="text-2xl font-bold tracking-widest text-[#00f7ff]">
                            LOADING {loadProgress}%
                        </div>
                        <div className="mt-4 h-1 w-64 bg-gray-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-[#00f7ff] transition-all duration-300 ease-out"
                                style={{ width: `${loadProgress}%` }}
                            />
                        </div>
                    </div>
                )}

                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 block h-full w-full object-cover"
                />

                {/* Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />

                {/* Hero Content Overlay */}
                {!isLoading && (
                    <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 md:px-20 lg:px-32 transition-all duration-700">
                        <div className="max-w-4xl space-y-6">

                            {/* Progress Indicator */}
                            <div className="text-sm md:text-base font-mono text-[#00f7ff]/80 mb-2 tracking-widest">
                                {textData.step} / {textData.total}
                            </div>

                            {/* Headline */}
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter leading-tight drop-shadow-[0_0_15px_rgba(0,247,255,0.3)] transition-all duration-500 key={textData.headline}">
                                {textData.headline}
                            </h1>

                            {/* Subtext */}
                            <p className="text-lg md:text-2xl text-gray-300 font-light max-w-xl transition-all duration-500 delay-100 key={textData.subtext}">
                                {textData.subtext}
                            </p>

                            {/* CTA Buttons - Only show in last phase or always? "While the animation plays..." user implies overlays change. 
                   The user requirement "Hero section... CTA buttons" usually implies they are always accessible or appear at the end.
                   Let's put them here but maybe fade them in or keep them consistent.
                */}
                            <div className="pt-8 flex gap-4">
                                <button className="px-8 py-4 bg-[#00f7ff] text-black font-bold text-lg rounded-full hover:bg-white hover:shadow-[0_0_20px_rgba(0,247,255,0.6)] transition-all transform hover:scale-105">
                                    Book a Call
                                </button>
                                <button className="px-8 py-4 border border-white/30 backdrop-blur-md text-white font-bold text-lg rounded-full hover:bg-white/10 hover:border-white transition-all">
                                    View Work
                                </button>
                            </div>

                        </div>
                    </div>
                )}

                {/* Scroll Indicator */}
                {!isLoading && (
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50 text-sm font-mono">
                        SCROLL TO EXPLORE
                    </div>
                )}

            </div>
        </div>
    );
};

export default ScrollFrameHero;
