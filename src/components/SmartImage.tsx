import React, { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ECEFE9] to-[#E1E6DC] text-[#5A635B] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="w-8 h-8 stroke-[1.5] text-[#1F4432]/60" />
        {fallbackTitle && (
          <span className="mt-2 font-display text-sm text-[#161B17] line-clamp-2">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};
