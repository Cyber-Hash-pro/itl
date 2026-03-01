import React from 'react';

const Founder = () => {
    return (
        <section id="about" className="bg-[#051c14] relative">
            <div className="w-full">
                <div className="grid grid-cols-1 md:grid-cols-2">

                    {/* Top Left: Title */}
                    <div className="p-10 md:p-16 lg:p-24 xl:px-32 xl:py-24 flex flex-col justify-center border-b border-[#23352c] md:border-r bg-gradient-to-br from-[#06100c] to-[#040e0a]">
                        <div className="mb-6 xl:mb-10">
                            <div className="flex items-center gap-2">
                                <div className="w-1 h-1 bg-white opacity-90" />
                                <span className="text-white uppercase tracking-[0.1em] text-[9px] md:text-[10px] font-bold">MEET OUR FOUNDER</span>
                            </div>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-[4rem] xl:text-[4.5rem] font-serif text-white leading-[1.1] tracking-wide whitespace-nowrap">
                            Leslie Martinich
                        </h2>
                    </div>

                    {/* Top Right: Image */}
                    <div className="h-[350px] md:h-auto border-b border-[#23352c] relative overflow-hidden">
                        <img
                            src="/assets/1.png"
                            alt="Leslie Martinich"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Bottom Left: Description */}
                    <div className="p-10 md:p-16 lg:p-24 xl:px-32 xl:py-28 flex flex-col justify-center border-b md:border-b-0 border-[#23352c] md:border-r relative overflow-hidden">
                        {/* Gradient background matching screenshot */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#1b3d32] to-[#0a2a20] pointer-events-none" />
                        <div className="relative z-10 space-y-6 text-white/90 font-sans max-w-sm">
                            <p className="text-[13px] md:text-sm leading-[1.8]">
                                Leslie Martinich is a leadership expert with 20+ years of experience who founded the Institute of Trusted Leadership to address the global crisis of trust in organizations.
                            </p>
                            <p className="text-[13px] md:text-sm leading-[1.8]">
                                Through evidence-based, practical approaches, her work develops leaders, transforms cultures, and scales trusted leadership worldwide.
                            </p>
                        </div>
                    </div>

                    {/* Bottom Right: Link */}
                    <div className="p-10 md:p-16 lg:p-24 xl:px-32 xl:py-28 flex flex-col justify-end xl:justify-start relative overflow-hidden">
                        {/* Gradient background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#0a2a20] to-[#0f3d4c] pointer-events-none" />
                        <div className="relative z-10 mt-auto xl:mt-0 xl:pt-4">
                            <a href="#about-leslie" className="font-serif text-[2.5rem] md:text-[3rem] tracking-wide text-white flex items-center gap-4 hover:text-white/80 transition-colors group">
                                <span>Meet Leslie</span>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-90 mt-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                                    <path d="M7 17L17 7" />
                                    <path d="M7 7h10v10" />
                                </svg>
                            </a>
                        </div>
                    </div>

                </div>
            </div>

            {/* Top border indicating section break, colored to match screenshot */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#0dbb61] via-[#0dbb61] to-[#0bc670] opacity-[0.85] w-full" />

        </section>
    );
};

export default Founder;
