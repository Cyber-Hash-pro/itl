import React, { useState } from 'react';

const NorthStar = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const content = [
        {
            subtitle: 'Vision',
            text: 'A world in which organizations are led by trust and committed to the continuous development of people and purpose.',
        },
        {
            subtitle: 'Purpose',
            text: 'To redefine leadership by rooting it deeply in trust and measurable impact.',
        },
        {
            subtitle: 'Direction',
            text: 'Guiding organizations through turbulent times with unwavering ethical grounding.',
        }
    ];

    return (
        <section
            id="approach"
            className="relative min-h-screen flex flex-col overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #053b48 0%, #022a22 40%, #001a14 100%)',
            }}
        >
            {/* Background glows matching Figma */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* Bright teal/green center-left glow */}
                <div
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        top: '10%',
                        left: '-10%',
                        width: '800px',
                        height: '800px',
                        background: 'radial-gradient(circle, rgba(0,180,160,0.15) 0%, transparent 60%)',
                        filter: 'blur(100px)',
                    }}
                />
                {/* Blue glow near top-left node */}
                <div
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        top: '20%',
                        left: '15%',
                        width: '400px',
                        height: '400px',
                        background: 'radial-gradient(circle, rgba(20,100,200,0.2) 0%, transparent 70%)',
                        filter: 'blur(80px)',
                    }}
                />
                {/* Subtle right dark area */}
                <div
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        top: '20%',
                        right: '-10%',
                        width: '600px',
                        height: '600px',
                        background: 'radial-gradient(circle, rgba(0,60,100,0.30) 0%, transparent 70%)',
                        filter: 'blur(120px)',
                    }}
                />
            </div>

            {/* Top bar: Scroll to Discover */}
            <div className="absolute top-0 left-0 w-full z-10 flex items-center justify-between px-8 md:px-16 py-8">
                <span className="text-white font-serif text-lg tracking-wide">Scroll to Discorver</span>
                <svg
                    className="text-white w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1}
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
            </div>

            {/* Main content */}
            <div className="relative z-10 flex-1 flex items-center">
                <div className="container mx-auto px-8 md:px-16">
                    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                        {/* Left side: Circular Diagram */}
                        <div className="w-full lg:w-1/2 flex justify-center py-12 relative">
                            {/* Make container slightly larger for better spacing */}
                            <div className="relative" style={{ width: '500px', height: '500px' }}>
                                {/* Dashed Circle - thinner, more subtle */}
                                <div
                                    className="absolute inset-0 rounded-full"
                                    style={{
                                        border: '1px dashed rgba(255,255,255,0.2)',
                                        transform: 'scale(0.9)', 
                                    }}
                                />

                                {/* Center Star - refined 3-point star shape */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none"
                                    style={{ width: '160px', height: '160px' }}
                                >
                                    <svg viewBox="0 0 100 100" fill="white" className="w-full h-full drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] filter brightness-125">
                                        {/* A sharp 3-point star */}
                                        <path d="M50 8 L54 46 L92 62 L54 58 L50 96 L46 58 L8 62 L46 46 Z" fill="white" />
                                    </svg>
                                </div>

                                {/* Nodes Orbiting */}
                                <div className="absolute inset-0">
                                    {/* Top Node (Eye) - Vision */}
                                    <div className="absolute left-1/2 -translate-x-1/2" style={{ top: '-50px' }}>
                                        <div
                                            className="rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 backdrop-blur-md border border-white/20"
                                            style={{
                                                width: '100px',
                                                height: '100px',
                                                background: activeIndex === 0 ? '#1070ca' : 'rgba(80, 95, 90, 0.4)',
                                                boxShadow: activeIndex === 0 ? '0 0 50px rgba(16, 112, 202, 0.6)' : 'inset 0 0 20px rgba(0,0,0,0.2)',
                                                transform: activeIndex === 0 ? 'scale(1.15)' : 'scale(1)',
                                            }}
                                            onClick={() => setActiveIndex(0)}
                                        >
                                            <svg className="text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                                style={{ width: '42px', height: '42px' }}
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Bottom Left Node (Target) - Purpose */}
                                    <div className="absolute" style={{ bottom: '18%', left: '8%', transform: 'translate(-20%, 20%)' }}>
                                         <div
                                            className="rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 backdrop-blur-md border border-white/20"
                                            style={{
                                                width: '100px',
                                                height: '100px',
                                                background: activeIndex === 1 ? '#1070ca' : 'rgba(80, 95, 90, 0.4)',
                                                boxShadow: activeIndex === 1 ? '0 0 50px rgba(16, 112, 202, 0.6)' : 'inset 0 0 20px rgba(0,0,0,0.2)',
                                                transform: activeIndex === 1 ? 'scale(1.15)' : 'scale(1)',
                                            }}
                                            onClick={() => setActiveIndex(1)}
                                        >
                                             {/* Target Icon - using SVG for consistency */}
                                            <svg className="text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '38px', height: '38px' }}>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Bottom Right Node (Cup) - Direction */}
                                    <div className="absolute" style={{ bottom: '18%', right: '8%', transform: 'translate(20%, 20%)' }}>
                                        <div
                                            className="rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 backdrop-blur-md border border-white/20"
                                            style={{
                                                width: '100px',
                                                height: '100px',
                                                background: activeIndex === 2 ? '#1070ca' : 'rgba(80, 95, 90, 0.4)',
                                                boxShadow: activeIndex === 2 ? '0 0 50px rgba(16, 112, 202, 0.6)' : 'inset 0 0 20px rgba(0,0,0,0.2)',
                                                transform: activeIndex === 2 ? 'scale(1.15)' : 'scale(1)',
                                            }}
                                            onClick={() => setActiveIndex(2)}
                                        >
                                            <img src='/assets/trophy.svg' alt='trophy' className="brightness-0 invert" style={{ width: '38px', height: '38px', opacity: 1 }} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right side: Text Content */}
                        <div className="w-full lg:w-1/2 flex flex-col justify-center">
                            {/* Label */}
                            <div className="mb-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-white opacity-90" />
                                    <span className="text-white uppercase tracking-[0.15em] text-[11px] font-bold">WHAT DRIVES US</span>
                                </div>
                            </div>

                            {/* Title */}
                            <div className="mb-10">
                                <h2
                                    className="font-serif text-white font-normal tracking-wide"
                                    style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', lineHeight: '1.1' }}
                                >
                                    Our North Star
                                </h2>
                            </div>

                            {/* Dynamic content */}
                            <div className="min-h-[180px]">
                                <h3
                                    className="font-serif italic text-white mb-6"
                                    style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2rem)' }}
                                >
                                    {content[activeIndex].subtitle}
                                </h3>
                                <p
                                    className="text-white/60 font-sans leading-relaxed max-w-md"
                                    style={{ fontSize: 'clamp(0.875rem, 1.2vw, 1rem)', lineHeight: '1.85' }}
                                >
                                    {content[activeIndex].text}
                                </p>
                            </div>

                            {/* Pagination indicator */}
                            <div className="flex items-center gap-4 mt-8">
                                <span className="text-white text-sm font-bold tracking-widest font-sans">{activeIndex + 1}/3</span>
                                <div
                                    className="relative rounded-full overflow-hidden"
                                    style={{ width: '80px', height: '4px', background: 'rgba(255,255,255,0.1)' }}
                                >
                                    <div
                                        className="absolute top-0 left-0 h-full rounded-full transition-all duration-500"
                                        style={{
                                            width: `${((activeIndex + 1) / 3) * 100}%`,
                                            background: '#1570d5',
                                        }}
                                    />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default NorthStar;
