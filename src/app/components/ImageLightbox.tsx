import React, { useState, useEffect, useCallback, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';
import { GalleryImage } from '../types';

interface ImageLightboxProps {
  isOpen: boolean;
  currentIndex: number;
  images: GalleryImage[];
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  isOpen,
  currentIndex,
  images,
  onClose,
  onNavigate,
}) => {
  const currentImage = images[currentIndex];
  const total = images.length;
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    } else {
      setImgLoaded(false);
    }
  }, [currentImage?.src]);

  const handlePrev = useCallback(() => {
    if (total === 0) return;
    onNavigate((currentIndex - 1 + total) % total);
  }, [currentIndex, total, onNavigate]);

  const handleNext = useCallback(() => {
    if (total === 0) return;
    onNavigate((currentIndex + 1) % total);
  }, [currentIndex, total, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    setTimeout(() => closeBtnRef.current?.focus(), 20);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || !currentImage) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image preview: ${currentImage.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/92 p-4 md:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Bar */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-10">
        <div
          className="px-3 py-1.5 rounded-md bg-slate-900 border border-slate-700 text-xs font-medium tabular-nums"
          role="status"
          aria-live="polite"
        >
          {currentIndex + 1} / {total}
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close image preview (Escape)"
          className="p-2.5 rounded-md bg-slate-900 border border-slate-700 hover:bg-slate-800 text-white interactive-btn min-w-[42px] min-h-[42px] flex items-center justify-center"
        >
          <X className="w-5 h-5" strokeWidth={1.75} />
        </button>
      </div>

      {/* Previous */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous image (Left arrow)"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 rounded-md bg-slate-900 border border-slate-700 hover:bg-slate-800 text-white interactive-btn z-10 min-w-[42px] min-h-[42px] flex items-center justify-center"
      >
        <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
      </button>

      {/* Next */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next image (Right arrow)"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 rounded-md bg-slate-900 border border-slate-700 hover:bg-slate-800 text-white interactive-btn z-10 min-w-[42px] min-h-[42px] flex items-center justify-center"
      >
        <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
      </button>

      {/* Image & Caption */}
      <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center select-none">
        <div className="relative w-full max-w-3xl min-h-[220px] sm:min-h-[340px] flex items-center justify-center rounded-lg overflow-hidden">
          {!imgLoaded && !imgError && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-slate-800 animate-pulse rounded-lg border border-slate-700"
            />
          )}
          {imgError ? (
            <div className="flex flex-col items-center justify-center gap-2 text-slate-300 py-16">
              <ImageOff className="w-7 h-7" strokeWidth={1.75} aria-hidden="true" />
              <span className="text-xs font-light">Image unavailable</span>
            </div>
          ) : (
            <img
              ref={imgRef}
              src={currentImage.src}
              alt={currentImage.alt}
              decoding="async"
              onLoad={() => setImgLoaded(true)}
              onError={() => {
                setImgError(true);
                setImgLoaded(false);
              }}
              className={`max-h-[68vh] sm:max-h-[72vh] w-auto max-w-full object-contain rounded-lg border border-slate-700 transition-opacity duration-300 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>
        <div className="mt-4 text-center max-w-2xl px-4">
          <h3 className="text-white text-sm sm:text-base font-bold font-heading">
            {currentImage.title}
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm font-light mt-1">
            {currentImage.caption}
          </p>
        </div>
      </div>
    </div>
  );
};
