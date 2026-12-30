import { useState } from 'react';
import { Home } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  mobileSrc?: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  mobileSrc,
  alt,
  className = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#2B2520] text-white/75 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Home className="w-7 h-7 stroke-[1.5] mb-2 opacity-60" aria-hidden="true" />
        <p className="text-xs leading-relaxed max-w-xs">{alt}</p>
      </div>
    );
  }

  const img = (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );

  if (mobileSrc) {
    return (
      <picture className="block w-full h-full">
        <source media="(max-width: 639px)" srcSet={mobileSrc} />
        {img}
      </picture>
    );
  }

  return img;
}
