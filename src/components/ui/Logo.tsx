/**
 * Entro Logo Component
 * Uses the official node-curve icon from /public/entro-icon.png
 */

import Image from 'next/image';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'full' | 'icon';
}

const sizeMap = {
  sm: { icon: 32, text: 'text-lg font-bold' },
  md: { icon: 42, text: 'text-xl font-bold' },
  lg: { icon: 52, text: 'text-2xl font-bold' },
};

export function Logo({
  className = '',
  size = 'md',
  variant = 'full'
}: LogoProps) {
  const { icon: iconSize, text: textSize } = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Official Entro Node-Curve Icon */}
      <Image
        src="/entro-icon.png"
        alt="Entro"
        width={iconSize}
        height={iconSize}
        className="object-contain"
        priority
      />

      {variant === 'full' && (
        <span className={`tracking-tight text-entro-off-white ${textSize}`}>
          Entro
        </span>
      )}
    </div>
  );
}

export default Logo;
