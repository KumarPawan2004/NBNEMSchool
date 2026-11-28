import React, { useState, useMemo } from 'react';
import { Maximize2, Camera } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { ImageLightbox } from './ImageLightbox';
import { galleryData, galleryCategories, GalleryCategory } from '../data/gallery';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredImages = useMemo(() => {
    if (selectedCategory === 'All') return galleryData;
    return galleryData.filter((img) => img.category === selectedCategory);
  }, [selectedCategory]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section
      id="gallery"
      aria-label="Campus Life Gallery"
      className="py-6 sm:py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-14"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading - Compact */}
        <SectionHeading
          badge="Campus Life & Facilities"
          title="Moments at"
          highlight="Nav Bharat Nirman"
          description="A glimpse into academic learning, sports competitions, digital literacy in the ICT lab, and campus life at Chanho."
        />

        {/* Client-Side Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-5 sm:mb-6">
          {galleryCategories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-normal px-3 py-1 rounded-full transition-colors ${
                  isSelected
                    ? 'bg-blue-600 text-white font-semibold shadow-2xs'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                aria-pressed={isSelected}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Image Grid - Compact */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative rounded-lg overflow-hidden bg-gray-100 border border-gray-200 shadow-soft hover:shadow-soft-md transition-all aspect-4/3 cursor-pointer"
              onClick={() => openLightbox(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openLightbox(index);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View image: ${image.title}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2.5 flex flex-col justify-between text-white">
                <div className="flex justify-end">
                  <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xs font-bold leading-tight line-clamp-1">{image.title}</h3>
                  <p className="text-[10px] text-gray-300 font-light line-clamp-1">{image.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
            <Camera className="w-8 h-8 text-gray-400 mx-auto mb-1.5" />
            <p className="text-xs text-gray-600">No photos in this category</p>
          </div>
        )}
      </div>

      <ImageLightbox
        isOpen={lightboxOpen}
        currentIndex={lightboxIndex}
        images={filteredImages}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIndex) => setLightboxIndex(newIndex)}
      />
    </section>
  );
};
