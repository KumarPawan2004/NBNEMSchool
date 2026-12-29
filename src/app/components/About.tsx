import React from 'react';
import { Check, Laptop, Sun, Shield } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { schoolConfig } from '../data/school';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      aria-label="About the School"
      className="section-padding bg-white border-b border-school-border scroll-mt-16"
    >
      <div className="container-custom">
        <SectionHeading
          badge="Our School"
          title="About Us"
          description="Quality English medium education rooted in discipline and moral values in Rajiv Nagar, Chanho since 2012."
          align="left"
        />

        {/* Two-column editorial layout (no boxed rounded cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-10">
          {/* Left: Vision, Mission & Student/Faculty counts */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="border-l-2 border-school-primary pl-4">
              <h3 className="text-sm font-bold font-heading text-school-heading uppercase tracking-wider mb-1">
                Our Vision
              </h3>
              <p className="text-sm text-school-body font-light leading-relaxed">
                {schoolConfig.visionLong}
              </p>
            </div>

            <div className="border-l-2 border-school-border pl-4">
              <h3 className="text-sm font-bold font-heading text-school-heading uppercase tracking-wider mb-1">
                Our Mission
              </h3>
              <p className="text-sm text-school-body font-light leading-relaxed">
                {schoolConfig.mission}
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-4 pt-5 border-t border-school-border">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-school-muted font-semibold">Students</dt>
                <dd className="text-xl font-bold font-heading text-school-primary tabular-nums mt-0.5">
                  {schoolConfig.studentStats.total}
                </dd>
                <dd className="text-[11px] text-school-muted font-light">
                  {schoolConfig.studentStats.boys} Boys, {schoolConfig.studentStats.girls} Girls
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-school-muted font-semibold">Faculty</dt>
                <dd className="text-xl font-bold font-heading text-school-primary tabular-nums mt-0.5">
                  {schoolConfig.facultyStats.total}
                </dd>
                <dd className="text-[11px] text-school-muted font-light">
                  {schoolConfig.facultyStats.postgraduate} PG Qualified
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-school-muted font-semibold">Classrooms</dt>
                <dd className="text-xl font-bold font-heading text-school-primary tabular-nums mt-0.5">28</dd>
                <dd className="text-[11px] text-school-muted font-light">Two Blocks</dd>
              </div>
            </dl>
          </div>

          {/* Right: Classroom Photo & Key Infrastructure List */}
          <div className="lg:col-span-5 space-y-4">
            <figure className="overflow-hidden rounded-lg border border-school-border bg-white">
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&auto=format&fit=crop&q=80"
                  alt="Students learning in an English medium classroom at Nav Bharat Nirman"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </figure>

            <ul className="divide-y divide-school-border border-t border-b border-school-border text-xs sm:text-sm text-school-body font-light text-left">
              <li className="py-2.5 flex items-start gap-2.5">
                <Check className="w-4 h-4 text-school-primary shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Private building with two blocks and boundary wall</span>
              </li>
              <li className="py-2.5 flex items-start gap-2.5">
                <Laptop className="w-4 h-4 text-school-primary shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <span>ICT Lab: 7 computers, 2 laptops, 2 printers, and internet</span>
              </li>
              <li className="py-2.5 flex items-start gap-2.5">
                <Sun className="w-4 h-4 text-school-primary shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Solar power supply and rainwater harvesting</span>
              </li>
              <li className="py-2.5 flex items-start gap-2.5">
                <Shield className="w-4 h-4 text-school-primary shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Clean drinking water, separate washrooms, and ramps</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Why Choose Us — clean hairline grid, no individual rounded boxes */}
        <div className="pt-8 border-t border-school-border">
          <h3 className="text-lg font-bold font-heading text-school-heading mb-4 text-left">
            Why Choose Us
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0 border-t border-school-border text-left">
            {schoolConfig.whyChoose.map((point, index) => (
              <li
                key={index}
                className="py-3 border-b border-school-border flex items-start gap-2.5 text-sm text-school-body font-light leading-snug"
              >
                <Check className="w-4 h-4 text-school-primary shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
