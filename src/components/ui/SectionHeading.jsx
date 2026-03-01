import React from 'react';

const SectionHeading = ({ subtitle, title, description, centered = false, className = '' }) => {
    return (
        <div className={`flex flex-col ${centered ? 'items-center text-center' : 'items-start text-left'} ${className}`}>
            {subtitle && (
                <span className="text-itl-gold tracking-[0.2em] text-sm md:text-xs font-semibold uppercase mb-4 opacity-90 animate-fade-in-up">
                    {subtitle}
                </span>
            )}
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                {title}
            </h2>
            {description && (
                <p className="text-itl-text-light/80 text-lg md:text-xl max-w-2xl font-light leading-relaxed animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                    {description}
                </p>
            )}
        </div>
    );
};

export default SectionHeading;
