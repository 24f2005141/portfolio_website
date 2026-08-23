import { useEffect, useRef, useState } from 'react';
import { Send, Play, Pause, Volume2, VolumeX, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const tools = [
    { name: "Framer", src: "/framer_logo_icon_169149.webp", invert: false },
    { name: "Spline", src: "/spline_logo.webp", invert: false },
    { name: "Antigravity", src: "/antigravity.webp", invert: false },
    { name: "Ollama", src: "/ollama-icon.webp", invert: true },
    { name: "Groq", src: "/groq_logo.webp", invert: false },
    { name: "GitHub", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", invert: true },
    { name: "Unreal", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unrealengine/unrealengine-original.svg", invert: true },
    { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", invert: false }
];

const wallpapers = [
    "/wall1.webp",
    "/wall2.webp",
    "/wall3.webp",
    "/wall4.webp",
    "/wall5.webp",
    "/wall6.webp",
    "/wall7.webp"
];

const BentoGrid = () => {
    const gridRef = useRef(null);
    const audioRef = useRef(null);
    const videoRef = useRef(null);

    const [isMuted, setIsMuted] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [msgSent, setMsgSent] = useState(false);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.bento-card');
            gsap.set(cards, { y: 50, opacity: 0 });

            ScrollTrigger.batch(cards, {
                onEnter: batch => gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    stagger: { each: 0.15, grid: [3, 2] },
                    duration: 0.8,
                    ease: "power3.out",
                    overwrite: true
                }),
                onLeaveBack: batch => gsap.set(batch, { opacity: 0, y: 50, overwrite: true })
            });
        }, gridRef);

        return () => ctx.revert();
    }, []);

    const handleMsgSubmit = (e) => {
        e.preventDefault();
        setMsgSent(true);
        setTimeout(() => setMsgSent(false), 3000);
    };

    const toggleMute = () => {
        setIsMuted(!isMuted);
    };

    const togglePlay = () => {
        if (isPlaying) {
            audioRef.current?.pause();
        } else {
            audioRef.current?.play().catch(e => console.log(e));
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <section className="relative w-full max-w-7xl mx-auto px-4 py-24 z-30 font-['Satoshi'] text-white">
            <div
                ref={gridRef}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[200px]"
            >

                {/* 1. Wallpaper Gallery */}
                <div className="bento-card col-span-1 md:col-span-5 row-span-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl shadow-lg hover:shadow-blue-500/20 overflow-hidden relative group">
                    <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent z-10 pointer-events-none" />
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent z-10 pointer-events-none" />
                    <div className="w-full h-full flex items-center overflow-hidden">
                        <div className="flex animate-slide-horizontal w-max items-center gap-4 py-4 pr-4">
                            {[...wallpapers, ...wallpapers].map((src, i) => (
                                <img
                                    key={i}
                                    src={src}
                                    alt="Wallpaper"
                                    className="w-48 h-64 md:h-80 object-cover rounded-2xl shadow-md flex-shrink-0 bg-neutral-800"
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* 2. Intro Card */}
                <div className="bento-card col-span-1 md:col-span-7 row-span-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl shadow-lg hover:shadow-blue-500/20 p-8 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />

                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold font-['Syne'] mb-4">Hi, I'm Nishant.</h2>
                        <p className="text-white/70 text-lg md:text-xl max-w-lg leading-relaxed">
                            I specialize in bridging the gap between sophisticated ML models and beautiful, performant user interfaces.
                        </p>
                    </div>

                    <div className="mt-8 relative z-20 flex overflow-hidden">
                        <form onSubmit={handleMsgSubmit} className={`flex group bg-black/40 border border-white/10 rounded-full p-1 pl-6 backdrop-blur-sm max-w-md transition-all focus-within:border-white/30 transform transition-transform duration-500 ${msgSent ? '-translate-x-full opacity-0' : 'translate-x-0 opacity-100'}`}>
                            <input
                                required
                                type="text"
                                placeholder="Send me a message..."
                                className="bg-transparent flex-1 outline-none text-white placeholder-white/40"
                            />
                            <button
                                type="submit"
                                className="bg-white text-black p-3 rounded-full hover:bg-white/90 transition-transform active:scale-95"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </form>

                        {/* Success Message */}
                        <div className={`absolute left-0 top-0 bottom-0 flex items-center gap-2 text-green-400 font-medium transition-transform duration-500 ${msgSent ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
                            <CheckCircle className="w-6 h-6" /> Message Sent!
                        </div>
                    </div>
                </div>

                {/* 3. Tools Marquee */}
                <div className="bento-card col-span-1 md:col-span-6 row-span-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl shadow-lg hover:shadow-blue-500/20 overflow-hidden relative flex flex-col justify-center">
                    <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black/80 to-transparent z-10 pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black/80 to-transparent z-10 pointer-events-none" />

                    <div className="flex animate-marquee w-max items-center gap-12 px-6">
                        {[...tools, ...tools, ...tools].map((tool, i) => (
                            <div key={i} className="flex items-center gap-3">
                                {tool.src && (
                                    <img src={tool.src} alt={tool.name} className={`w-8 h-8 object-contain ${tool.invert ? 'filter invert' : ''}`} onError={(e) => { e.target.style.display = 'none'; }} />
                                )}
                                <span className="text-2xl font-bold font-['Syne'] text-white/50 lowercase tracking-widest">{tool.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 4. Profile Picture */}
                <div className="bento-card col-span-1 md:col-span-2 row-span-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl auto-rows-max shadow-lg hover:shadow-blue-500/20 overflow-hidden group relative">
                    <img
                        src="/mine_pic.webp"
                        alt="Profile"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 bg-neutral-800"
                        onError={(e) => e.target.src = "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400"}
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />
                    <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, transparent 50%, rgba(0,0,0,0.8) 100%)' }} />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-blue-500/30 to-transparent transition-opacity duration-500 pointer-events-none" />
                </div>

                {/* 5. Video Card */}
                <div className="bento-card col-span-1 md:col-span-4 row-span-2 bg-black border border-white/10 rounded-3xl shadow-lg hover:shadow-blue-500/20 overflow-hidden relative group">
                    <video
                        ref={videoRef}
                        autoPlay
                        loop
                        muted={isMuted}
                        playsInline
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 bg-neutral-800"
                    >
                        <source src="/carchase.mp4" type="video/mp4" />
                        <source src="https://cdn.coverr.co/videos/coverr-driving-through-a-city-at-night-5465/1080p.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                    <button onClick={toggleMute} className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md p-2 rounded-full border border-white/10 cursor-pointer hover:bg-white/10 transition-colors z-20">
                        {isMuted ? <VolumeX className="w-5 h-5 text-white" /> : <Volume2 className="w-5 h-5 text-white" />}
                    </button>
                    <div className="absolute bottom-6 left-6 pointer-events-none">
                        <p className="font-['Syne'] font-bold text-lg tracking-wide uppercase">Creative Labs</p>
                    </div>
                </div>

                {/* 6. Music Player */}
                <div className="bento-card col-span-1 md:col-span-6 row-span-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl shadow-lg hover:shadow-blue-500/20 p-6 flex flex-row items-center justify-between overflow-hidden relative group">
                    <div className="absolute right-0 top-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-colors duration-500 z-0 pointer-events-none" />

                    <audio ref={audioRef} src="/NEFFEX_-_Best_of_Me_(mp3.pm).mp3" loop />

                    <div className="flex items-center gap-4 z-10 w-full overflow-hidden">
                        <div className="w-16 h-16 rounded-xl overflow-hidden shadow-md relative bg-neutral-800 flex-shrink-0">
                            <img
                                src="/songpic.webp"
                                alt="Album Art"
                                className={`w-full h-full object-cover ${isPlaying ? 'animate-[spin_10s_linear_infinite]' : ''}`}
                                onError={(e) => e.target.src = "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=200"}
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none">
                                <div className="w-4 h-4 bg-white/10 backdrop-blur-sm rounded-full border border-white/30" />
                            </div>
                        </div>

                        <div className="flex flex-col flex-1 min-w-0 pr-4">
                            <h4 className="font-bold text-white text-lg leading-tight truncate">Best of Me</h4>
                            <p className="text-white/60 text-sm font-medium">NEFFEX</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-6 z-10 flex-shrink-0">
                        <div className={`flex items-end gap-[2px] h-8 opacity-70 group-hover:opacity-100 transition-opacity ${isPlaying ? '' : 'paused-bars'}`}>
                            {Array.from({ length: 15 }).map((_, i) => (
                                <div
                                    key={i}
                                    className={`w-1 bg-white rounded-full ${isPlaying ? 'animate-music-bar-1' : 'h-1'}`}
                                    style={{ animationDelay: `${(i * 0.1) % 1}s`, animationDuration: `${0.4 + (i * 0.05) % 0.4}s` }}
                                />
                            ))}
                        </div>

                        <button onClick={togglePlay} className="bg-white/10 hover:bg-white/20 p-4 rounded-full border border-white/10 transition-colors backdrop-blur-md z-20 cursor-pointer">
                            {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
                        </button>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default BentoGrid;
