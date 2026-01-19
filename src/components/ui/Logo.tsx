/**
 * Entro Logo Component
 * Node-curve icon representing connected growth
 */

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'full' | 'icon';
}

const sizeMap = {
  sm: { icon: 24, text: 'text-lg' },
  md: { icon: 32, text: 'text-xl' },
  lg: { icon: 40, text: 'text-2xl' },
};

export function Logo({ 
  className = '', 
  size = 'md', 
  variant = 'full' 
}: LogoProps) {
  const { icon: iconSize, text: textSize } = sizeMap[size];

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Node-Curve Icon SVG */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Growth curve path */}
        <path
          d="M6 34C6 34 12 28 20 20C28 12 34 6 34 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-entro-green"
        />
        {/* Node points */}
        <circle cx="8" cy="32" r="4" fill="currentColor" className="text-entro-green" />
        <circle cx="20" cy="20" r="4" fill="currentColor" className="text-entro-green" />
        <circle cx="32" cy="8" r="4" fill="currentColor" className="text-entro-green" />
        {/* Connection lines (subtle) */}
        <path
          d="M12 28L16 24"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="text-entro-gray-400"
        />
        <path
          d="M24 16L28 12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="text-entro-gray-400"
        />
      </svg>

      {variant === 'full' && (
        <span className={`font-semibold tracking-tight ${textSize}`}>
          Entro
        </span>
      )}
    </div>
  );
}

export default Logo;
