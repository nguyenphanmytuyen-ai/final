import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'cyan' | 'gold' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  icon,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#0B1124] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100 min-h-[44px] min-w-0 max-w-full whitespace-normal';

  const sizeStyles = {
    sm: 'text-caption px-3 py-1.5 gap-1.5',
    md: 'text-caption px-3.5 py-2 gap-1.5',
    lg: 'text-body px-5 py-2.5 gap-2',
  };

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 hover:from-indigo-400 hover:via-violet-400 hover:to-purple-400 text-white shadow-[0_6px_20px_rgba(99,102,241,0.32)] border border-indigo-300/35',
    cyan:
      'bg-gradient-to-r from-teal-500 to-sky-500 hover:from-teal-400 hover:to-sky-400 text-slate-950 font-bold shadow-[0_6px_20px_rgba(45,212,191,0.28)] border border-teal-200/50',
    gold:
      'bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-bold shadow-[0_6px_20px_rgba(251,191,36,0.3)] border border-amber-200/70',
    secondary:
      'bg-[#172242]/90 hover:bg-[#1E2C54] text-slate-100 border border-indigo-200/20 hover:border-cyan-300/45 shadow-sm',
    danger:
      'bg-rose-600/90 hover:bg-rose-500 text-white border border-rose-300/35 shadow-md shadow-rose-950/40',
    ghost:
      'bg-transparent hover:bg-indigo-300/10 text-slate-200 hover:text-white',
  };

  return (
    <button
      data-variant={variant}
      className={`ui-button ${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin shrink-0 h-4 w-4 text-current" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      ) : (
        icon && <span className="shrink-0">{icon}</span>
      )}
      <span className="ui-button-label">{children}</span>
    </button>
  );
};
