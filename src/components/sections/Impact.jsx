import React from 'react';

const Impact = () => {
    return (
        <section id="impact" className="py-24 md:py-32 bg-[#001a14] relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#053b48]/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                {/* Header */}
                <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-2 h-2 bg-white opacity-90" />
                        <span className="text-white uppercase tracking-[0.15em] text-[11px] font-bold">BUILT ON SOLID GROUND</span>
                    </div>
                    
                    <h2 className="font-serif text-4xl md:text-6xl text-white text-center leading-[1.1] mb-8">
                        One Vision.<br />
                        Four Pathways to Impact.
                    </h2>
                    
                    <p className="max-w-3xl text-center text-white/70 text-lg font-light leading-relaxed">
                        The Institute of Trusted Leadership operates through an integrated ecosystem of specialized divisions, each designed to address different aspects of leadership development and organizational transformation.
                    </p>
                </div>

                {/* Cards Container */}
                <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[600px]">
                    
                    {/* Large Card (Luca) */}
                    <div className="lg:flex-[2] relative group overflow-hidden rounded-lg bg-[#00251e] border border-white/5 transition-all hover:border-white/10">
                        {/* Tag */}
                        <div className="absolute top-8 left-0 z-20 bg-[#004e8c] px-6 py-2">
                             <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                <span className="text-xs font-bold tracking-widest text-white uppercase">OPEN TO ALL</span>
                             </div>
                        </div>

                        {/* Image Area */}
                        <div className="h-[55%] w-full overflow-hidden bg-[#f0f0f0] relative">
                             {/* Mockup of the Luca website interface as seen in image */}
                             <div className="absolute inset-0 flex items-center justify-center">
                                <img 
                                    src="/assets/2.png" 
                                    alt="Luca The Leader" 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                             </div>
                        </div>

                        {/* Content Area */}
                        <div className="h-[45%] p-8 md:p-10 flex flex-col justify-between bg-gradient-to-b from-[#00251e] to-[#001a14]">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-3xl font-serif text-white mb-2">LUCA The Leader</h3>
                                    <p className="text-white/60 text-lg font-light mb-4">Where Leadership Awareness Begins</p>
                                </div>
                                <svg className="w-6 h-6 text-white transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19L19 5M19 5H9M19 5V15" />
                                </svg>
                            </div>
                            
                            <p className="text-white/50 text-sm leading-relaxed max-w-lg">
                                Our flagship CSR initiative bringing trusted leadership awareness to communities, organizations, and emerging leaders. Start your journey with free resources, assessments, and community connection.
                            </p>
                        </div>
                    </div>

                    {/* Vertical Cards Container */}
                    <div className="lg:flex-[1.8] flex flex-col md:flex-row gap-4">
                        
                        {/* Vertical Card 1 */}
                        <div className="flex-1 bg-[#051e2b] rounded-lg border border-white/5 p-6 relative group hover:bg-[#072636] transition-colors overflow-hidden min-h-[400px] lg:min-h-0">
                            <div className="absolute top-6 left-6 flex items-start">
                                 <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5 mr-2"></div>
                                 <span className="text-[10px] font-bold tracking-widest text-white/80 uppercase max-w-[100px] leading-relaxed">FOR ORGANIZATIONS</span>
                            </div>
                            
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity">
                                <div className="hidden lg:block w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
                            </div>

                            <div className="absolute bottom-10 left-10 lg:bottom-auto lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rotate-[-90deg] lg:w-[400px] flex flex-col items-start lg:items-center gap-2">
                                <h3 className="text-2xl lg:text-3xl font-serif text-white whitespace-nowrap">MARTINICH CONSULTING</h3>
                                <p className="text-white/60 text-sm tracking-wide font-light whitespace-nowrap">Strategic Leadership Partnerships</p>
                            </div>
                        </div>

                        {/* Vertical Card 2 */}
                        <div className="flex-1 bg-[#051e2b] rounded-lg border border-white/5 p-6 relative group hover:bg-[#072636] transition-colors overflow-hidden min-h-[400px] lg:min-h-0">
                            <div className="absolute top-6 left-6 flex items-start">
                                 <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5 mr-2"></div>
                                 <span className="text-[10px] font-bold tracking-widest text-white/80 uppercase max-w-[100px] leading-relaxed">FOR INDIVIDUALS & TEAMS</span>
                            </div>

                             <div className="absolute bottom-10 left-10 lg:bottom-auto lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rotate-[-90deg] lg:w-[400px] flex flex-col items-start lg:items-center gap-2">
                                <h3 className="text-2xl lg:text-3xl font-serif text-white whitespace-nowrap">MARTINICH INSTITUTE</h3>
                                <p className="text-white/60 text-sm tracking-wide font-light whitespace-nowrap">Learning That Transforms</p>
                            </div>
                        </div>

                         {/* Vertical Card 3 */}
                         <div className="flex-1 bg-[#051e2b] rounded-lg border border-white/5 p-6 relative group hover:bg-[#072636] transition-colors overflow-hidden min-h-[400px] lg:min-h-0">
                            <div className="absolute top-6 left-6 flex items-start">
                                 <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5 mr-2"></div>
                                 <span className="text-[10px] font-bold tracking-widest text-white/80 uppercase max-w-[100px] leading-relaxed">FOR RESEARCH & INNOVATION</span>
                            </div>

                             <div className="absolute bottom-10 left-10 lg:bottom-auto lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rotate-[-90deg] lg:w-[400px] flex flex-col items-start lg:items-center gap-2">
                                <h3 className="text-2xl lg:text-3xl font-serif text-white whitespace-nowrap">MARTINICH R&D</h3>
                                <p className="text-white/60 text-sm tracking-wide font-light whitespace-nowrap">Innovation Meets Insight</p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default Impact;
