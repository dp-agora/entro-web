/**
 * Button Component
 * Primary: #92D051 bg, #2F412B text
 * Secondary: #5575C4 bg, white text
 */

import { ReactNode, ButtonHTMLAttributes } from 'react';
import Link from 'next/link';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  className?: string;
}

const variantStyles = {
  primary: `
    bg-entro-primary-action text-entro-deep-green 
    hover:bg-[#a3dc6a] 
    focus:ring-2 focus:ring-entro-primary-action focus:ring-offset-2 focus:ring-offset-entro-deep-green
    font-semibold
  `,
  secondary: `
    bg-entro-blue text-white 
    hover:bg-[#6685d4] 
    focus:ring-2 focus:ring-entro-blue focus:ring-offset-2 focus:ring-offset-entro-deep-green
    font-medium
  `,
  ghost: `
    bg-transparent text-entro-off-white 
    hover:bg-entro-off-white/10
  `,
  outline: `
    bg-transparent border border-entro-off-white/30 text-entro-off-white 
    hover:border-entro-primary-action hover:text-entro-primary-action
  `,
};

const sizeStyles = {
  sm: 'px-4 py-2.5 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = `
    inline-flex items-center justify-center gap-2
    rounded-lg
    transition-all duration-200 ease-out
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedStyles}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedStyles} {...props}>
      {children}
    </button>
  );
}

export default Button;
