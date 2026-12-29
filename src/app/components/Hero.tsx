import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { schoolConfig } from '../data/school';

export const Hero: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 64;
      const targetPosition = element.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      aria-label="Welcome and Introduction"
      className="min-h-[calc(100dvh-64px)] flex flex-col justify-between pt-20 pb-5 bg-school-surface border-b border-school-border"
    >
      <div className="container-custom px-4 sm:px-6 lg:px-8 w-full my-auto py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Official Brand & Intro */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-white border border-school-border p-1 shrink-0 flex items-center justify-center">
                <img
                  src={schoolConfig.logo}
                  alt={`${schoolConfig.name} official emblem`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-left">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-school-primary">
                  {schoolConfig.board} • Est. {schoolConfig.established}
                </p>
                <p className="text-xs text-school-muted font-light">
                  Rajiv Nagar, Chatwal, Chanho, Ranchi
                </p>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-bold font-heading text-school-heading tracking-tight leading-[1.18] mb-3">
              Nav Bharat Nirman
              <span className="block text-school-primary mt-0.5">English Medium School</span>
            </h1>

            <p className="text-sm text-school-body font-light leading-relaxed mb-6 max-w-xl">
              {schoolConfig.vision} Classes offered from {schoolConfig.classesOffered} with Hindi and Sanskrit language instruction.
            </p>

            {/* Primary CTA */}
            <div className="flex items-center gap-3 mb-8">
              <a
                href="#classes"
                onClick={(e) => handleScrollTo(e, 'classes')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-school-primary text-white font-semibold text-xs sm:text-sm hover:bg-school-primary-hover interactive-btn min-h-[42px]"
              >
                <span>Explore Classes</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>

            {/* Clean Typographic Stat Row (No boxed rounded cards) */}
            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 pt-5 border-t border-school-border">
              <div className="text-left">
                <span className="text-xl sm:text-2xl font-bold font-heading text-school-heading tabular-nums block">{schoolConfig.studentStats.total}</span>
                <span className="text-xs text-school-muted font-light">Students</span>
              </div>
              <div className="text-left">
                <span className="text-xl sm:text-2xl font-bold font-heading text-school-heading tabular-nums block">{schoolConfig.facultyStats.total}</span>
                <span className="text-xs text-school-muted font-light">Teachers</span>
              </div>
              <div className="text-left">
                <span className="text-xl sm:text-2xl font-bold font-heading text-school-heading tabular-nums block">Prep–X</span>
                <span className="text-xs text-school-muted font-light">{schoolConfig.board}</span>
              </div>
              <div className="text-left">
                <span className="text-xl sm:text-2xl font-bold font-heading text-school-heading tabular-nums block">{schoolConfig.classrooms}</span>
                <span className="text-xs text-school-muted font-light">Classrooms</span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Campus Photo Frame */}
          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-lg border border-school-border bg-white">
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=900&auto=format&fit=crop&q=80"
                  alt="Nav Bharat Nirman English Medium School campus building in Chanho"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
              <figcaption className="px-4 py-3 text-left border-t border-school-border bg-white">
                <p className="text-xs font-semibold text-school-heading">
                  Rural Campus • Two Private Building Blocks
                </p>
                <p className="text-[11px] text-school-muted font-light mt-0.5">
                  Solar power, library, playground, and ICT computer lab.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="w-full text-center pt-2">
        <a
          href="#about"
          onClick={(e) => handleScrollTo(e, 'about')}
          className="inline-flex flex-col items-center gap-0.5 text-school-muted hover:text-school-primary transition-colors duration-150 py-1 px-3 rounded-md interactive-btn"
          aria-label="Scroll to About section"
        >
          <span className="font-light tracking-wider text-[10px] uppercase">About School</span>
          <ChevronDown className="w-4 h-4 text-school-primary" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};
