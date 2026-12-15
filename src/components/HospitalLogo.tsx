import React, { useEffect, useState } from 'react';

interface HospitalLogoProps {
  src: string;
  alt?: string;
  className?: string;
  variant?: 'light' | 'dark';
}

export const HospitalLogo: React.FC<HospitalLogoProps> = ({
  src,
  alt = 'Amulya Hospital',
  className = 'h-10 sm:h-12 w-auto object-contain',
  variant = 'light',
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!failed) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  // Faithful geometric fallback matching Amulya Hospital's teal & coral-warm colors
  return (
    <div className="inline-flex items-center gap-2.5 shrink-0">
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="10" fill={variant === 'dark' ? '#FFFFFF' : '#0F3D3E'} />
        <path
          d="M20 9V31M9 20H31"
          stroke="#D95D39"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="20" cy="20" r="3.5" fill={variant === 'dark' ? '#0F3D3E' : '#FFFFFF'} />
      </svg>
      <div className="leading-none">
        <span
          className={`block font-serif text-lg font-bold tracking-tight whitespace-nowrap ${
            variant === 'dark' ? 'text-white' : 'text-[#0F3D3E]'
          }`}
        >
          Amulya Hospital
        </span>
        <span
          className={`block text-[11px] font-medium tracking-wide whitespace-nowrap mt-0.5 ${
            variant === 'dark' ? 'text-white/80' : 'text-[#D95D39]'
          }`}
        >
          ELURU
        </span>
      </div>
    </div>
  );
};
