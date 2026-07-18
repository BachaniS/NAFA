import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'retro' | 'outline' | 'success' | 'warning';
  size?: 'sm' | 'md';
  pulse?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  pulse = false,
  className = '',
}) => {
  const baseStyles =
    'inline-flex items-center font-sans font-bold uppercase tracking-wider select-none rounded-sm transition-colors';

  const sizeStyles = {
    sm: 'text-xs px-3 py-1',
    md: 'text-xs sm:text-sm px-4 py-1.5',
  };

  const variantStyles = {
    primary: 'bg-[#257bf4]/20 text-[#257bf4] border border-[#257bf4]/60 shadow-glow-sm',
    secondary: 'bg-white/10 text-white/90 border border-white/20 shadow-glow-sm',
    accent: 'bg-[#3B82F6] text-white border border-white/40 shadow-glow-sm',
    retro: 'bg-[#161826] text-[#257bf4] border border-[#257bf4] font-pixel text-[11px] py-1.5 px-3.5',
    outline: 'bg-transparent text-white/90 border border-white/30',
    success: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 font-bold',
    warning: 'bg-amber-500/20 text-amber-300 border border-amber-500/50 font-bold',
  };

  const pulseStyle = pulse ? 'animate-pulse' : '';

  return (
    <span className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${pulseStyle} ${className}`}>
      {pulse && (
        <span className="w-2 h-2 mr-2 rounded-full bg-[#257bf4] animate-ping inline-block flex-shrink-0" />
      )}
      <span>{children}</span>
    </span>
  );
};
