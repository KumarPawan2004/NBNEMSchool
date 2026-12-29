import React, { useState, useEffect, useRef } from 'react';
import { ImageOff } from 'lucide-react';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  eager?: boolean;
  decoding?: 'async' | 'sync' | 'auto';
  objectPosition?: 'center' | 'top';
}

export const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  eager = false,
  decoding = 'async',
  objectPosition = 'center',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Reset state if image src changes (e.g. navigating inside Lightbox)
  useEffect(() => {
    setHasError(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const positionClass = objectPosition === 'top' ? 'object-top' : 'object-center';

  return (
    <div className={`relative w-full h-full overflow-hidden bg-slate-100 ${containerClassName}`}>
      {/* Skeleton placeholder shown while loading */}
      {!loaded && !hasError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-slate-200 animate-pulse"
        />
      )}

      {/* Fallback when image fails to load */}
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-slate-100 text-school-muted p-3 text-center"
        >
          <ImageOff className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          <span className="text-[11px] font-light">Image unavailable</span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding={decoding}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setHasError(true);
            setLoaded(false);
          }}
          className={`w-full h-full object-cover ${positionClass} transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  );
};
