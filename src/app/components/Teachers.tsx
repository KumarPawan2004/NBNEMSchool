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
      className="py-6 sm:py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-14"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading - Compact */}
        <SectionHeading
          badge="Faculty & Mentors"
          title="Meet Our"
          highlight="Teaching Faculty"
          description={`Our school has a team of ${schoolConfig.facultyStats.total} dedicated educators (including ${schoolConfig.facultyStats.postgraduate} postgraduate qualified teachers) guiding students with personal attention.`}
        />

        {/* Teachers Grid - Compact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-5">
          {teachersData.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-soft hover:shadow-soft-md transition-all flex flex-col group"
            >
              {/* Educator Portrait */}
              <div className="relative h-40 sm:h-44 overflow-hidden bg-gray-100">
                <img
                  src={teacher.image}
                  alt={`Portrait of ${teacher.name}, teacher at Nav Bharat Nirman`}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-blue-600/90 text-white">
                  {teacher.badge}
                </span>
              </div>

              {/* Educator Details */}
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-bold font-heading text-gray-900 group-hover:text-blue-600 transition-colors">
                    {teacher.name}
                  </h3>
                  <p className="text-xs font-semibold text-blue-600 mb-2">
                    {teacher.subject}
                  </p>

                  <div className="space-y-1 text-[11px] text-gray-500 font-light mb-2.5 pb-2 border-b border-gray-100">
                    <div className="flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span className="truncate">{teacher.qualification}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span>{teacher.experience}</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-600 font-light italic leading-relaxed border-l-2 border-blue-200 pl-2">
                    "{teacher.philosophy}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Faculty Statistics Strip */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center text-xs text-gray-600 font-light">
          <span className="font-semibold text-gray-900">Faculty Summary: </span>
          <span>Total 26 Teachers • 9 Male Teachers • 20 Female Teachers • 4 Postgraduate Qualified Educators</span>
        </div>
      </div>
    </section>
  );
};
