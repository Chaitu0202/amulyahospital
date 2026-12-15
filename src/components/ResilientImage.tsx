import React, { useEffect, useState } from 'react';
import { Stethoscope } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  fallbackSrc,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}) => {
  const [activeSrc, setActiveSrc] = useState<string>(src);
  const [triedFallback, setTriedFallback] = useState<boolean>(false);
  const [failed, setFailed] = useState<boolean>(false);

  useEffect(() => {
    setActiveSrc(src);
    setTriedFallback(false);
    setFailed(false);
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (!triedFallback && fallbackSrc && fallbackSrc !== activeSrc) {
      setTriedFallback(true);
      setActiveSrc(fallbackSrc);
      return;
    }
    setFailed(true);
  };

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EBF3F0] via-[#F4F7F5] to-[#FAF9F6] text-[#0F3D3E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full bg-[#0F3D3E]/10 flex items-center justify-center mb-3">
          <Stethoscope className="w-6 h-6 text-[#0F3D3E]" />
        </div>
        <p className="font-serif text-base font-semibold text-[#1A2421]">
          {fallbackTitle || alt}
        </p>
        {fallbackSubtitle && (
          <p className="text-xs text-[#52605C] mt-1 max-w-[220px]">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
      loading="lazy"
    />
  );
};
