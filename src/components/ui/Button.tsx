/**
 * Button Component
 * Primary UI element for CTAs and actions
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
    bg-entro-green text-white 
    hover:bg-entro-green-dark 
    focus:ring-2 focus:ring-entro-green focus:ring-offset-2
  `,
    secondary: `
    bg-entro-charcoal text-white 
    hover:bg-entro-gray-800 
    focus:ring-2 focus:ring-entro-gray-600 focus:ring-offset-2
  `,
    ghost: `
    bg-transparent text-current 
    hover:bg-entro-gray-100 dark:hover:bg-entro-gray-900
  `,
    outline: `
    bg-transparent border-2 border-current 
    hover:bg-entro-gray-100 dark:hover:bg-entro-gray-900
  `,
};

const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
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
    font-medium rounded-lg
    transition-all duration-200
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
