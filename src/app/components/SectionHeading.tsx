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
  align = 'left',
  className = '',
  id,
}) => {
  const isCentered = align === 'center';

  return (
    <div
      className={`mb-6 sm:mb-8 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'} ${className}`}
      id={id}
    >
      {badge && (
        <p className="text-[11px] font-semibold uppercase tracking-widest text-school-primary mb-1.5">
          {badge}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl font-bold font-heading text-school-heading tracking-tight leading-snug">
        {title}
        {highlight && <span className="text-school-primary ml-1.5">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-2 text-sm text-school-body leading-relaxed font-light">
          {description}
        </p>
      )}
      <div
        className={`mt-3 h-0.5 w-10 bg-school-primary ${isCentered ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
    </div>
  );
};
