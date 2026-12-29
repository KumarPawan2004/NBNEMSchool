import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { teachersData } from '../data/teachers';
import { schoolConfig } from '../data/school';

export const Teachers: React.FC = () => {
  return (
    <section
      id="teachers"
      aria-label="Our Teachers and Faculty"
      className="section-padding bg-white border-b border-school-border scroll-mt-16"
    >
      <div className="container-custom">
        <SectionHeading
          badge="Faculty"
          title="Our Teachers"
          description={`${schoolConfig.facultyStats.total} dedicated educators, including ${schoolConfig.facultyStats.postgraduate} postgraduate qualified teachers, guiding every student.`}
          align="left"
        />

        {/* Editorial Portrait Grid (consistent 4:3 aspect ratio, crisp flat border) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {teachersData.map((teacher) => (
            <article key={teacher.id} className="flex flex-col text-left">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-school-border bg-slate-100 mb-3">
                <img
                  src={teacher.image}
                  alt={`Portrait of ${teacher.name}, ${teacher.subject}`}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              <p className="text-[11px] font-semibold uppercase tracking-wider text-school-primary">
                {teacher.badge}
              </p>
              <h3 className="text-base font-bold font-heading text-school-heading mt-0.5">
                {teacher.name}
              </h3>
              <p className="text-xs font-medium text-school-body mb-2.5">
                {teacher.subject}
              </p>

              <div className="space-y-1 text-xs text-school-muted font-light pt-2.5 border-t border-school-border mb-2.5">
                <div className="flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-school-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span className="truncate">{teacher.qualification}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-school-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{teacher.experience}</span>
                </div>
              </div>

              <p className="text-xs text-school-body font-light italic leading-relaxed border-l-2 border-school-border pl-2.5 mt-auto">
                “{teacher.philosophy}”
              </p>
            </article>
          ))}
        </div>

        {/* Clean Faculty Summary Line */}
        <div className="pt-4 border-t border-school-border text-xs sm:text-sm text-school-body font-light text-left">
          <span className="font-semibold text-school-heading">Faculty Summary: </span>
          <span>
            {schoolConfig.facultyStats.total} Total · {schoolConfig.facultyStats.male} Male · {schoolConfig.facultyStats.female} Female · {schoolConfig.facultyStats.postgraduate} Postgraduate Qualified
          </span>
        </div>
      </div>
    </section>
  );
};
