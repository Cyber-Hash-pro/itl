import React from 'react';

const Solution = () => {
    return (
        <section className="py-32 bg-gradient-to-b from-[#051c14] to-black relative">
            <div className="container mx-auto px-6 md:px-12 relative z-10">

                {/* Top Pagination Indicators */}
                <div className="flex items-center justify-center gap-4 text-white font-sans text-sm md:text-base font-bold mb-32 select-none w-full max-w-2xl mx-auto">
                    <span>01</span>
                    <div className="flex-grow h-[2px] bg-white/30" style={{ backgroundImage: 'linear-gradient(to right, rgba(200,200,200,0.5) 50%, transparent 50%)', backgroundSize: '6px 2px', backgroundRepeat: 'repeat-x', backgroundColor: 'transparent' }} />
                    <span>02</span>
                    <div className="flex-grow h-[2px] bg-white/30" style={{ backgroundImage: 'linear-gradient(to right, rgba(200,200,200,0.5) 50%, transparent 50%)', backgroundSize: '6px 2px', backgroundRepeat: 'repeat-x', backgroundColor: 'transparent' }} />
                    <span>03</span>
                </div>

                {/* Heading Area */}
                <div className="flex flex-col items-center justify-center mb-32 text-center">
                    <div className="mb-8">
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-white opacity-90" />
                            <span className="text-white uppercase tracking-[0.1em] text-[10px] font-bold">THE SOLUTION</span>
                        </div>
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-[4rem] font-serif text-white mb-8 tracking-wide">
                        <span className="italic font-light text-white/90">This is</span> Why We Exist
                    </h2>
                    <p className="text-white/60 font-sans text-[13px] md:text-sm max-w-2xl mx-auto leading-[1.8]">
                        Trust transforms everything engagement, innovation, performance, & culture.
                        The Institute of Trusted Leadership scales this impact through research-backed
                        methods, turning trusted leadership into the global standard.
                    </p>
                </div>

                {/* Pillars Grid */}
                <div className="relative max-w-5xl mx-auto h-auto md:h-[600px] flex flex-col md:flex-row justify-between pb-12">

                    {/* Bottom dashed line spanning all columns */}
                    <div className="hidden md:block absolute bottom-0 left-0 right-0 h-[2px] opacity-20" style={{ backgroundImage: 'linear-gradient(to right, rgba(255,255,255,1) 50%, transparent 50%)', backgroundSize: '8px 2px', backgroundRepeat: 'repeat-x' }} />

                    {/* Column 1 */}
                    <div className="w-full md:w-1/3 relative flex flex-col md:absolute md:top-[250px] md:left-0 pr-4 mb-16 md:mb-0">
                        <div className="flex items-start gap-6">
                            <span className="font-serif text-[6rem] text-white/50 leading-none -mt-4">1</span>
                            <div>
                                <h3 className="font-serif text-xl tracking-wide text-white mb-4">ITL APPROACH</h3>
                                <p className="text-white/50 text-[11px] leading-relaxed pr-8">
                                    Evidence-based methodology combining research, training, and consulting to build trusted leaders.
                                </p>
                            </div>
                        </div>
                        {/* Vertical fade line */}
                        <div className="hidden md:block w-[2px] h-[150px] bg-gradient-to-b from-white/30 to-white/0 absolute -bottom-[150px] left-[70px]" />
                    </div>

                    {/* Column 2 */}
                    <div className="w-full md:w-1/3 relative flex flex-col md:absolute md:top-[80px] md:left-1/3 px-2 mb-16 md:mb-0">
                        <div className="flex items-start gap-6">
                            <span className="font-serif text-[6rem] text-white/50 leading-none -mt-4">2</span>
                            <div>
                                <h3 className="font-serif text-xl tracking-wide text-white mb-4">OUR ECOSYSTEM</h3>
                                <p className="text-white/50 text-[11px] leading-relaxed pr-8">
                                    Four integrated divisions delivering comprehensive leadership solutions from awareness to transformation.
                                </p>
                            </div>
                        </div>
                        {/* Vertical fade line */}
                        <div className="hidden md:block w-[2px] h-[320px] bg-gradient-to-b from-white/30 to-white/0 absolute -bottom-[320px] left-[70px]" />
                    </div>

                    {/* Column 3 */}
                    <div className="w-full md:w-1/3 relative flex flex-col md:absolute md:top-[200px] md:right-0 pl-4 mb-0">
                        <div className="flex items-start gap-6">
                            <span className="font-serif text-[6rem] text-white/50 leading-none -mt-4">3</span>
                            <div>
                                <h3 className="font-serif text-xl tracking-wide text-white mb-4">GLOBAL IMPACT</h3>
                                <p className="text-white/50 text-[11px] leading-relaxed pr-4">
                                    UN SDG-aligned programs ensuring every initiative creates measurable social value.
                                </p>
                            </div>
                        </div>
                        {/* Vertical fade line */}
                        <div className="hidden md:block w-[2px] h-[200px] bg-gradient-to-b from-white/30 to-white/0 absolute -bottom-[200px] left-[85px]" />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Solution;
