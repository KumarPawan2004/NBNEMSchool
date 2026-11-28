import React from 'react';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'center' | 'left';
  className?: string;
  id?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  highlight,
  description,
  align = 'center',
  className = '',
  id,
}) => {
  const isCentered = align === 'center';

  return (
    <div
      className={`mb-5 sm:mb-7 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-xl'} ${className}`}
      id={id}
    >
      {badge && (
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100 mb-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
          {badge}
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl font-bold font-heading text-gray-900 tracking-tight leading-snug">
        {title}
        {highlight && <span className="text-blue-600 ml-1.5">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-1.5 text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
          {description}
        </p>
      )}
      <div
        className={`mt-2 h-0.5 w-12 bg-blue-600 rounded-full ${
          isCentered ? 'mx-auto' : ''
        }`}
        aria-hidden="true"
      />
    </div>
  );
};
