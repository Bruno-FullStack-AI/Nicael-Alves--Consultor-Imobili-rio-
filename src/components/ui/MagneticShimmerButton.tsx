import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagneticShimmerButtonProps {
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: 'button' | 'submit';
  variant?: 'whatsapp' | 'gold' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children: React.ReactNode;
  external?: boolean;
  magneticStrength?: number;
  ariaLabel?: string;
}

export const MagneticShimmerButton: React.FC<MagneticShimmerButtonProps> = ({
  href,
  onClick,
  type = 'button',
  variant = 'whatsapp',
  size = 'md',
  className = '',
  children,
  external = true,
  magneticStrength = 0.22,
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * magneticStrength);
    y.set((e.clientY - centerY) * magneticStrength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sizeStyles = {
    sm: 'px-4 py-2.5 text-xs sm:text-sm rounded-xl gap-2',
    md: 'px-6 py-3.5 text-sm sm:text-base rounded-xl gap-2.5',
    lg: 'px-7 py-4 text-base rounded-2xl gap-3',
  }[size];

  const variantStyles = {
    whatsapp:
      'bg-[#25D366] hover:bg-[#20c45c] text-[#05180C] font-semibold shadow-[0_0_28px_rgba(37,211,102,0.32)] hover:shadow-[0_0_42px_rgba(37,211,102,0.52)] border border-[#5BF092]/50',
    gold:
      'bg-gradient-to-r from-[#D4AF37] via-[#E7C65A] to-[#F59E0B] text-[#0A0A0B] font-semibold shadow-[0_0_28px_rgba(212,175,55,0.28)] hover:shadow-[0_0_40px_rgba(212,175,55,0.48)] border border-[#FFF3C4]/50',
    glass:
      'bg-white/[0.05] hover:bg-white/[0.09] text-white font-medium backdrop-blur-md border border-white/15 hover:border-[#D4AF37]/50 shadow-[0_8px_32px_rgba(0,0,0,0.35)]',
  }[variant];

  const innerContent = (
    <>
      {/* Sweeping Light Shimmer Beam */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      >
        <span
          className={`absolute inset-y-0 -left-1/3 w-1/2 animate-shimmer-slide ${
            variant === 'glass'
              ? 'bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent'
              : 'bg-gradient-to-r from-transparent via-white/45 to-transparent'
          }`}
        />
      </span>

      {/* Top Subtle Specular Hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-70"
      />

      <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
    </>
  );

  const sharedClasses = `group relative inline-flex items-center justify-center overflow-hidden transition-all duration-300 active:scale-[0.98] cursor-pointer select-none ${sizeStyles} ${variantStyles} ${className}`;

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          onClick={onClick}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
};
