import React from 'react';

const Hero = () => {
    return (
        <section className="relative min-h-[100vh] flex flex-col justify-end bg-transparent pb-16">
            {/* Background Gradient Effect - SVG-based from Figma */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                {/* Green glow SVG - full width, anchored to bottom */}
                <img
                    src="/assets/v2.svg"
                    alt=""
                    className="absolute bottom-0 left-0 w-full h-auto pointer-events-none opacity-70"
                    style={{ transform: 'translateY(40%)' }}
                />
                {/* Blue glow SVG - full width, anchored to bottom-right */}
                <img
                    src="/assets/v1.svg"
                    alt=""
                    className="absolute bottom-0 right-0 w-full h-auto pointer-events-none opacity-60"
                    style={{ transform: 'translateY(35%)' }}
                />
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10 w-full flex flex-col h-full mt-32 md:mt-48">

                <div className="mb-6">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-white opacity-90" />
                        <span className="text-white/80 text-[9px] font-bold tracking-[0.2em] uppercase">Built on solid ground</span>
                    </div>
                </div>

                <div className="mb-8 md:mb-16 relative">
                    <h1 className="text-4xl md:text-6xl lg:text-[5rem] xl:text-[5.5rem] font-serif text-white leading-[1.1] tracking-normal mb-8">
                        Building Leaders – <br />
                        <span className="text-white/50 italic font-light">the</span> World Can Trust.
                    </h1>
                </div>

                <div className="flex justify-end flex-grow mb-16 relative mt-12 md:mt-24">
                    <p className="text-white/90 text-xs md:text-[13px] font-sans max-w-[420px] leading-[1.8] text-right">
                        Where purpose meets people. Where organizations<br className="hidden md:block" />
                        transform through trusted leadership, continuous<br className="hidden md:block" />
                        learning, & human responsibility.
                    </p>
                </div>

                <div className="w-full h-[1px] bg-white/10 mb-6" />

                <div className="flex items-center justify-between text-white/60 text-[11px] font-serif tracking-widest relative">
                    <span>Scroll to Discover</span>
                    <span className="text-xs">↓</span>
                </div>

            </div>
        </section>
    );
};

export default Hero;
