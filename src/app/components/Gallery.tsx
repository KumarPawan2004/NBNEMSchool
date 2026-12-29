import React, { useState, useMemo, useRef } from 'react';
import { Maximize2, Camera } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { ImageLightbox } from './ImageLightbox';
import { galleryData, galleryCategories, GalleryCategory } from '../data/gallery';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredImages = useMemo(() => {
    if (selectedCategory === 'All') return galleryData;
    return galleryData.filter((img) => img.category === selectedCategory);
  }, [selectedCategory]);

  const openLightbox = (index: number, triggerEl: HTMLButtonElement) => {
    lastTriggerRef.current = triggerEl;
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    lastTriggerRef.current?.focus();
  };

  return (
    <section
      id="gallery"
      aria-label="Campus Life Gallery"
      className="section-padding bg-white border-b border-school-border scroll-mt-16"
    >
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <SectionHeading
            badge="Campus Life"
            title="Campus Gallery"
            description="Learning, sports, ICT lab sessions, and school events in Chanho."
            align="left"
            className="mb-0 sm:mb-0"
          />

          <p className="text-xs text-school-muted font-light shrink-0" role="status" aria-live="polite">
            Showing {filteredImages.length} of {galleryData.length} photos
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-6" role="group" aria-label="Filter gallery by category">
          {galleryCategories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-3.5 py-2 rounded-md border transition-colors duration-150 active:scale-[0.98] min-h-[38px] ${
                  isSelected
                    ? 'bg-school-primary text-white border-school-primary font-semibold'
                    : 'bg-white text-school-body border-school-border font-normal hover:border-school-primary hover:text-school-primary'
                }`}
                aria-pressed={isSelected}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Consistent 4:3 Image Grid */}
        {filteredImages.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredImages.map((image, index) => (
              <figure key={image.id} className="text-left group">
                <button
                  type="button"
                  onClick={(e) => openLightbox(index, e.currentTarget)}
                  className="relative block w-full aspect-[4/3] overflow-hidden rounded-lg border border-school-border bg-slate-100 cursor-pointer interactive-btn text-left"
                  aria-label={`Open ${image.title} in fullscreen preview`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <span
                    className="absolute top-2 right-2 p-1.5 rounded-md bg-slate-900/75 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </span>
                </button>
                <figcaption className="mt-2">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-school-primary">
                    {image.category}
                  </p>
                  <p className="text-xs font-semibold text-school-heading leading-snug mt-0.5 line-clamp-1">
                    {image.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-school-surface rounded-lg border border-dashed border-school-border">
            <Camera className="w-8 h-8 text-school-muted mx-auto mb-2" strokeWidth={1.75} />
            <p className="text-sm font-semibold text-school-heading">No photos in this category</p>
          </div>
        )}
      </div>

      <ImageLightbox
        isOpen={lightboxOpen}
        currentIndex={lightboxIndex}
        images={filteredImages}
        onClose={closeLightbox}
        onNavigate={(newIndex) => setLightboxIndex(newIndex)}
      />
    </section>
  );
};
