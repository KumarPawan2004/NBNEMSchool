import React from 'react';
import { CheckCircle2, Laptop, Sun, Shield } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { schoolConfig } from '../data/school';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      aria-label="About the School"
      className="py-6 sm:py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-14"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading - Compact */}
        <SectionHeading
          badge="Our School"
          title="About"
          highlight="Nav Bharat Nirman"
          description="Providing quality English Medium education with traditional moral values and holistic growth in Rajiv Nagar, Chatwal, Chanho since 2012."
        />

        {/* 2-Column Overview: Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-8">
          {/* Left Column: Mission & Vision */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 block mb-1">
                Our Institutional Vision
              </span>
              <p className="text-xs sm:text-sm text-gray-800 font-light leading-relaxed">
                {schoolConfig.visionLong}
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-800 block mb-1">
                Our Dedicated Mission
              </span>
              <p className="text-xs sm:text-sm text-gray-700 font-light leading-relaxed">
                {schoolConfig.mission}
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <div className="p-2.5 rounded-lg border border-gray-200 text-center bg-white">
                <span className="text-base font-bold font-heading text-blue-600 block">320</span>
                <span className="text-[10px] text-gray-500 font-light">181 Boys / 139 Girls</span>
              </div>
              <div className="p-2.5 rounded-lg border border-gray-200 text-center bg-white">
                <span className="text-base font-bold font-heading text-blue-600 block">26</span>
                <span className="text-[10px] text-gray-500 font-light">Dedicated Teachers</span>
              </div>
              <div className="p-2.5 rounded-lg border border-gray-200 text-center bg-white">
                <span className="text-base font-bold font-heading text-blue-600 block">28</span>
                <span className="text-[10px] text-gray-500 font-light">Spacious Classrooms</span>
              </div>
            </div>
          </div>

          {/* Right Column: Classroom Image & Infrastructure Highlights */}
          <div className="lg:col-span-5 space-y-3">
            <div className="relative rounded-xl overflow-hidden shadow-soft border border-gray-200 aspect-16/10">
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop&q=80"
                alt="Students learning in English medium classroom at Nav Bharat Nirman"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-3 right-3 text-white">
                <p className="text-[11px] font-bold">Nursery to Class VIII Co-Educational Classes</p>
                <p className="text-[10px] text-gray-200 font-light">English medium with Hindi and Sanskrit language instruction</p>
              </div>
            </div>

            {/* Infrastructure Pills */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs text-gray-700 space-y-1.5 font-light">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Private School Building with 2 dedicated blocks & boundary wall</span>
              </div>
              <div className="flex items-center gap-2">
                <Laptop className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>ICT Lab: 7 Computers, 2 Laptops, 2 Printers & Internet</span>
              </div>
              <div className="flex items-center gap-2">
                <Sun className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Solar Power system & Rainwater Harvesting facility</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Clean drinking water, separate washrooms & accessibility ramps</span>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose NBN School Grid */}
        <div className="border-t border-gray-100 pt-6">
          <h3 className="text-center text-base sm:text-lg font-bold font-heading text-gray-900 mb-4">
            Why Choose Nav Bharat Nirman English Medium School?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {schoolConfig.whyChoose.map((point, index) => (
              <div
                key={index}
                className="bg-gray-50/80 border border-gray-200/90 rounded-lg p-3 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span className="text-xs text-gray-700 font-light leading-snug">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
