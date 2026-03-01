import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = 'inline-flex items-center justify-center px-6 py-3 font-medium rounded-full transition-all duration-300 ease-out hover:scale-105 active:scale-95 text-sm md:text-base tracking-wide';

    const variants = {
        primary: 'bg-itl-green text-white hover:bg-opacity-90 shadow-lg shadow-itl-green/30',
        secondary: 'bg-white text-itl-green hover:bg-gray-50 shadow-md',
        outline: 'border-2 border-itl-green text-itl-green hover:bg-itl-green hover:text-white',
        ghost: 'text-white hover:text-white/80 hover:bg-white/10'
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
