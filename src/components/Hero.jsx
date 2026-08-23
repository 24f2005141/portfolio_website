import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Mouse } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [framesLoaded, setFramesLoaded] = useState(false);

    const frameCount = 192; // Total frames generated
    const imageSequence = useRef([]);
    const playhead = useRef({ frame: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        // Initial Render
        const renderFrame = (index) => {
            const img = imageSequence.current[index];
            if (img && ctx) {
                // Calculate crop/scale to fill screen (object-cover equivalent for canvas)
                const canvasRatio = canvas.width / canvas.height;
                const imgRatio = img.width / img.height;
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
            }
        };

        // Resize handling
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            renderFrame(playhead.current.frame);
        };
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        const initScrollTrigger = () => {
            ScrollTrigger.create({
                trigger: containerRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.5,
                onUpdate: (self) => {
                    const maxFrame = imageSequence.current.filter(img => img !== null).length - 1;
                    const targetFrame = Math.floor(self.progress * maxFrame);

                    if (playhead.current.frame !== targetFrame) {
                        playhead.current.frame = targetFrame;
                        renderFrame(playhead.current.frame);
                    }
                }
            });

            // Draw first frame immediately
            renderFrame(0);
        };

        // Frame preloading and caching
        const loadImages = () => {
            let loadedCount = 0;

            for (let i = 1; i <= frameCount; i++) {
                const img = new Image();
                const frameNumber = String(i).padStart(4, '0');
                img.src = `/frames/frame_${frameNumber}.webp?v=1`;

                img.onload = () => {
                    imageSequence.current[i - 1] = img;
                    loadedCount++;

                    if (loadedCount === 30) {
                        setFramesLoaded(true);
                        initScrollTrigger();
                    }
                };

                img.onerror = () => {
                    // If frame doesn't exist, stop trying to load
                    imageSequence.current[i - 1] = null;
                };
            }
        };

        loadImages();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            ScrollTrigger.getAll().forEach(st => st.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="relative h-[800vh] w-full bg-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden">

                {/* Canvas for WebP Sequence */}
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full object-cover saturate-125 z-0"
                />

                {/* Poster Fallback (Fades out when first batch loads) */}
                {!framesLoaded && (
                    <img
                        src="/video-poster.webp"
                        alt="Hero Poster"
                        className="absolute inset-0 w-full h-full object-cover saturate-125 z-0 transition-opacity duration-1000"
                    />
                )}

                {/* Overlays */}
                <div className="absolute inset-0 bg-black/10 z-10 pointers-events-none" />
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, transparent 50%, rgba(0,0,0,0.4) 100%)' }} />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent z-10" />

                {/* Content */}
                <div className="absolute inset-0 z-20 flex flex-col justify-between p-6 md:p-12 text-white pointers-events-none">

                    {/* Top Right: Links */}
                    <div className="flex flex-col items-end gap-2 p-4 auto-pointer-events">
                        <a href="#" className="hover:text-blue-400 transition-colors uppercase tracking-widest text-sm font-medium pointer-events-auto">LinkedIn</a>
                        <a href="#" className="hover:text-blue-400 transition-colors uppercase tracking-widest text-sm font-medium pointer-events-auto">Email</a>
                    </div>

                    {/* Bottom Content */}
                    <div className="flex flex-col md:flex-row justify-between items-end gap-8 pb-8">
                        <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-bold font-['Syne'] leading-none uppercase tracking-tighter">
                            AI/ML<br />Engineer
                        </h1>

                        <div className="flex flex-col items-end text-right md:text-left md:items-start max-w-xs">
                            <p className="font-['Satoshi'] text-lg text-white/80 mb-6">
                                Building intelligent systems and immersive experiences driven by data and design.
                            </p>
                            <div className="flex items-center gap-2 animate-bounce">
                                <Mouse className="w-5 h-5 md:hidden" />
                                <ArrowDown className="w-5 h-5 hidden md:block" />
                                <span className="text-sm tracking-wider uppercase">Scroll Setup</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Hero;
