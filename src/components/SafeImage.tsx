import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  darkFallback?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  darkFallback = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-6 text-center ${
          darkFallback
            ? 'bg-gradient-to-br from-[#152D21] to-[#0B1912] text-[#C8D6CD]'
            : 'bg-gradient-to-br from-[#EAEFE7] to-[#DCE4D7] text-[#121C16]'
        } ${className}`}
      >
        <div
          className={`mb-3 flex h-11 w-11 items-center justify-center rounded-lg border ${
            darkFallback ? 'border-[#2B4B39] bg-[#1D3B2B]' : 'border-[#CBD4C5] bg-white'
          }`}
        >
          <Sparkles className="h-5 w-5 text-[#68C446]" aria-hidden="true" />
        </div>
        <p className="font-display text-sm font-semibold">{fallbackTitle || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
