import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
  };

type LinkButtonProps = BaseProps & {
  to: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#1E1C1A] text-[#FAF7F2] hover:bg-[#4A3728] border border-[#1E1C1A] hover:border-[#4A3728]',
  secondary:
    'bg-transparent text-[#1E1C1A] border border-[#1E1C1A]/30 hover:border-[#1E1C1A] hover:bg-[#F3EDE2]',
  ghost:
    'bg-transparent text-[#4A3728] hover:text-[#1E1C1A] underline-offset-4 hover:underline px-0',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs tracking-[0.14em]',
  md: 'px-6 py-3 text-xs tracking-[0.16em]',
  lg: 'px-8 py-3.5 text-xs tracking-[0.18em]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  to,
  ...rest
}: ButtonProps | LinkButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 uppercase font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B58E4C] disabled:opacity-50 disabled:cursor-not-allowed';
  const classes = `${base} ${variantClasses[variant]} ${variant === 'ghost' ? '' : sizeClasses[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
