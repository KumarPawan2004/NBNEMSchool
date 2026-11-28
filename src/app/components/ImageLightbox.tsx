import React, { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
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

  const handlePrev = useCallback(() => {
    if (total === 0) return;
    const newIndex = (currentIndex - 1 + total) % total;
    onNavigate(newIndex);
  }, [currentIndex, total, onNavigate]);

  const handleNext = useCallback(() => {
    if (total === 0) return;
    const newIndex = (currentIndex + 1) % total;
    onNavigate(newIndex);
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

    // Lock body scroll when modal is open
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleKeyDown);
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
      aria-label="Image gallery fullscreen preview"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-8 animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Top Bar with Counter and Close Button */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-10">
        <div className="bg-black/50 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium tracking-wide border border-white/10">
          <span className="font-bold text-blue-400">{currentIndex + 1}</span> / {total}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image lightbox (Escape)"
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 text-white transition-all focus:outline-none focus:ring-2 focus:ring-white/50"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation: Previous */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous image (Left arrow)"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-black/80 text-white transition-all border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 z-10 active:scale-95"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Navigation: Next */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next image (Right arrow)"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-black/80 text-white transition-all border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 z-10 active:scale-95"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Image Container */}
      <div className="max-w-5xl max-h-[85vh] flex flex-col items-center justify-center relative select-none">
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          className="max-h-[70vh] sm:max-h-[75vh] w-auto max-w-full object-contain rounded-lg shadow-2xl transition-transform duration-300"
        />
        {/* Caption */}
        <div className="mt-4 text-center max-w-2xl px-4">
          <h3 className="text-white text-base sm:text-lg font-semibold font-heading">
            {currentImage.title}
          </h3>
          <p className="text-gray-300 text-xs sm:text-sm mt-1">
            {currentImage.caption}
          </p>
        </div>
      </div>
    </div>
  );
};
