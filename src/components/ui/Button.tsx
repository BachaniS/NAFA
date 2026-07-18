'use client';

import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'retro';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  pixelCorners?: boolean;
  glow?: boolean;
  children: React.ReactNode;
  className?: string;
}

const ButtonComponent: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  pixelCorners = true,
  glow = true,
  children,
  className = '',
  ...props
}) => {
  const baseStyles =
    'relative inline-flex items-center justify-center font-sans font-bold uppercase tracking-wider transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#257bf4] focus:ring-offset-2 focus:ring-offset-[#1A1B26] select-none active:scale-[0.98] rounded-sm';

  const sizeStyles = {
    sm: 'text-xs sm:text-sm px-4 py-2.5',
    md: 'text-sm sm:text-base px-6 py-3.5',
    lg: 'text-base sm:text-lg px-8 py-4.5',
  };

  const variantStyles = {
    primary:
      'bg-[#257bf4] hover:bg-[#3B82F6] text-white border-2 border-[#3B82F6] shadow-md hover:shadow-glow-strong',
    secondary:
      'bg-[#161826] hover:bg-[#111827] text-white border-2 border-[#257bf4]/60 hover:border-[#257bf4] shadow-md',
    outline:
      'bg-transparent hover:bg-[#257bf4]/15 text-[#257bf4] hover:text-white border-2 border-[#257bf4] hover:shadow-glow',
    ghost:
      'bg-transparent hover:bg-white/10 text-white/90 hover:text-white border border-transparent',
    retro:
      'bg-[#257bf4] hover:bg-[#3B82F6] text-white border-2 border-white/80 font-pixel text-xs sm:text-sm px-6 py-3.5 hover:shadow-glow-strong',
  };

  const glowStyles = glow && variant === 'primary' ? 'shadow-glow' : '';

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${glowStyles} ${className}`;

  const renderCorners = pixelCorners && variant !== 'ghost' && (
    <>
      <span className="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 bg-[#257bf4] transition-all group-hover:scale-125 pointer-events-none" />
      <span className="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 bg-[#257bf4] transition-all group-hover:scale-125 pointer-events-none" />
      <span className="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-[#257bf4] transition-all group-hover:scale-125 pointer-events-none" />
      <span className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-[#257bf4] transition-all group-hover:scale-125 pointer-events-none" />
    </>
  );

  if (href) {
    return (
      <a href={href} className={`group ${combinedClasses}`}>
        {renderCorners}
        <span className="relative z-10 flex items-center gap-2.5">{children}</span>
      </a>
    );
  }

  return (
    <button className={`group ${combinedClasses}`} {...props}>
      {renderCorners}
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
    </button>
  );
};

export const Button = React.memo(ButtonComponent);
