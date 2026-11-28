import React from 'react';
import { ArrowRight, Award, ChevronDown } from 'lucide-react';
import { schoolConfig } from '../data/school';

export const Hero: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 60;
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
      className="relative min-h-[calc(100vh-60px)] flex flex-col justify-between pt-16 sm:pt-20 pb-4 sm:pb-6 bg-gradient-to-b from-blue-50/80 via-white to-white border-b border-gray-100 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-2 sm:py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Column: Heading & Information */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-blue-200 text-[11px] font-semibold text-blue-800 shadow-2xs mb-3">
              <Award className="w-3.5 h-3.5 text-blue-600" />
              <span>Est. {schoolConfig.established} • Rajiv Nagar, Chanho, Ranchi</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-gray-900 tracking-tight leading-tight mb-2.5">
              {schoolConfig.name}
            </h1>

            <p className="text-xs sm:text-sm text-blue-700 font-semibold mb-3">
              Co-Educational English Medium School • {schoolConfig.classesOffered}
            </p>

            {/* Description */}
            <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed mb-5 max-w-xl">
              {schoolConfig.vision} Providing quality education, modern computer ICT training, and character building in a rural campus setting.
            </p>

            {/* Single Action Button (View Classes & Programs) */}
            <div className="flex items-center gap-2.5 w-full sm:w-auto mb-6">
              <a
                href="#classes"
                onClick={(e) => handleScrollTo(e, 'classes')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-blue-600 text-white font-semibold text-xs shadow-xs hover:bg-blue-700 transition-colors"
              >
                <span>View Classes & Programs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* 4 Compact Stat Pills */}
            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div className="bg-white p-2.5 rounded-lg border border-gray-200 shadow-2xs">
                <span className="text-lg sm:text-xl font-bold font-heading text-blue-600 block">320+</span>
                <span className="text-[10px] text-gray-600 font-light block leading-tight">Students (Co-Ed)</span>
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-gray-200 shadow-2xs">
                <span className="text-lg sm:text-xl font-bold font-heading text-blue-600 block">26</span>
                <span className="text-[10px] text-gray-600 font-light block leading-tight">Faculty Members</span>
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-gray-200 shadow-2xs">
                <span className="text-lg sm:text-xl font-bold font-heading text-blue-600 block">Nursery–VIII</span>
                <span className="text-[10px] text-gray-600 font-light block leading-tight">English Medium</span>
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-gray-200 shadow-2xs">
                <span className="text-lg sm:text-xl font-bold font-heading text-blue-600 block">28</span>
                <span className="text-[10px] text-gray-600 font-light block leading-tight">Classrooms & ICT</span>
              </div>
            </div>
          </div>

          {/* Right Column: Campus Photo Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden shadow-soft border border-gray-200 aspect-16/10">
              <img
                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&auto=format&fit=crop&q=80"
                alt="Nav Bharat Nirman English Medium School campus and building in Chanho"
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="inline-block px-2 py-0.5 rounded bg-blue-600 text-[10px] font-bold uppercase tracking-wider mb-0.5">
                  Rural Campus • Rajiv Nagar
                </span>
                <p className="text-xs font-semibold">
                  Spacious private building with solar power, playground & ICT lab
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator - Anchors hero to full viewport cleanly */}
      <div className="w-full text-center pb-1">
        <a
          href="#about"
          onClick={(e) => handleScrollTo(e, 'about')}
          className="inline-flex flex-col items-center gap-0.5 text-[11px] text-gray-400 hover:text-blue-600 transition-colors"
          aria-label="Scroll to About Section"
        >
          <span className="font-light tracking-wide text-[10px] uppercase">Explore School</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-blue-500" />
        </a>
      </div>
    </section>
  );
};
