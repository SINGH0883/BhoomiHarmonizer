import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  icon,
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-150 rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)] disabled:opacity-50 disabled:cursor-not-allowed select-none gap-2 cursor-pointer';

  const variants = {
    primary: 'bg-[var(--primary)] !text-white font-semibold hover:bg-[var(--primary-hover)] active:scale-[0.98]',
    secondary: 'bg-surface text-text border border-border hover:bg-surface-2 active:scale-[0.98]',
    ghost: 'bg-transparent text-text hover:bg-surface-2 active:scale-[0.98]',
    danger: 'bg-danger text-white hover:opacity-90 active:scale-[0.98]',
    outline: 'border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary-soft)] active:scale-[0.98]',
  };

  const sizes = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-9 px-4 text-xs sm:text-sm',
    lg: 'h-11 px-5 text-sm sm:text-base',
  };

  return (
    <button
      className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
};
