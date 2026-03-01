import React from 'react';

const Methodology = () => {
    return (
        <section className="py-24 md:py-32 bg-gradient-to-b from-[#020b14] to-[#041a2f] relative overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 relative z-10">
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row justify-between items-start mb-24 lg:mb-32 gap-12">
                    <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-serif text-white leading-[1.1]">
                        How We Transform<br />
                        Leadership
                    </h2>
                    <p className="text-white/80 text-lg md:text-xl font-light leading-relaxed max-w-xl pt-4">
                        Trusted leadership isn't built on theory alone. Our integrated approach combines
                        rigorous research, practical training to create lasting organizational change.
                    </p>
                </div>

                {/* Pillars Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative min-h-[600px]">
                    
                    {/* Pillar 1: Research & Insights */}
                    <div className="flex flex-col justify-start pt-0 group">
                        {/* Bar */}
                        <div className="w-full h-[500px] bg-gradient-to-b from-white/5 to-transparent mb-8 rounded-t-sm relative overflow-hidden hidden md:block">
                            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                        </div>
                        {/* Mobile Bar representation */}
                        <div className="w-full h-1 bg-white/10 mb-6 md:hidden"></div>

                        <h3 className="text-3xl font-serif text-white mb-6">Research & Insights</h3>
                        <ul className="space-y-3">
                            {['Evidence-based leadership models', 'Continuous innovation', 'Data-driven understanding'].map((item, i) => (
                                <li key={i} className="flex items-start text-white/60 font-light text-sm md:text-base">
                                    <span className="mr-3 text-blue-400 mt-1.5">•</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Pillar 2: Training & Development */}
                    <div className="flex flex-col justify-start md:pt-[150px] group">
                         {/* Bar */}
                         <div className="w-full h-[350px] bg-gradient-to-b from-white/5 to-transparent mb-8 rounded-t-sm relative overflow-hidden hidden md:block">
                            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                        </div>
                        {/* Mobile Bar representation */}
                        <div className="w-full h-1 bg-white/10 mb-6 md:hidden"></div>

                        <h3 className="text-3xl font-serif text-white mb-6">Training & Development</h3>
                        <ul className="space-y-3">
                            {['Practical skill-building', 'Certification programs', 'Organizational transformation'].map((item, i) => (
                                <li key={i} className="flex items-start text-white/60 font-light text-sm md:text-base">
                                    <span className="mr-3 text-blue-400 mt-1.5">•</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Pillar 3: Consulting & Implementation */}
                    <div className="flex flex-col justify-start md:pt-[300px] group">
                         {/* Bar */}
                         <div className="w-full h-[200px] bg-gradient-to-b from-white/5 to-transparent mb-8 rounded-t-sm relative overflow-hidden hidden md:block">
                            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                        </div>
                        {/* Mobile Bar representation */}
                        <div className="w-full h-1 bg-white/10 mb-6 md:hidden"></div>

                        <h3 className="text-3xl font-serif text-white mb-6">Consulting &<br />Implementation</h3>
                        <ul className="space-y-3">
                            {['Strategic partnership', 'Custom solutions', 'Measurable impact'].map((item, i) => (
                                <li key={i} className="flex items-start text-white/60 font-light text-sm md:text-base">
                                    <span className="mr-3 text-blue-400 mt-1.5">•</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Methodology;
