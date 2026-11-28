import React, { useState, useMemo } from 'react';
import { Mail, Phone, Building2 } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { staffData, staffDepartments } from '../data/staff';
import { schoolConfig } from '../data/school';

export const Staff: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState<string>('All');

  const filteredStaff = useMemo(() => {
    if (selectedDept === 'All') return staffData;
    return staffData.filter((member) => member.department === selectedDept);
  }, [selectedDept]);

  return (
    <section
      id="staff"
      aria-label="Staff Directory and Administration"
      className="py-6 sm:py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-gray-50/70 scroll-mt-14"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading - Compact */}
        <SectionHeading
          badge="Leadership & Team"
          title="Administrative &"
          highlight="Support Staff"
          description={`Meet the leadership and administrative professionals guiding daily operations and student development at ${schoolConfig.shortName}.`}
        />

        {/* Client-side Department Filters */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-5 sm:mb-6">
          {staffDepartments.map((dept) => {
            const isSelected = selectedDept === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDept(dept)}
                className={`text-xs font-normal px-3 py-1 rounded-full transition-colors ${
                  isSelected
                    ? 'bg-blue-600 text-white font-semibold shadow-2xs'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                }`}
                aria-pressed={isSelected}
              >
                {dept}
              </button>
            );
          })}
        </div>

        {/* Staff Cards Grid - Compact */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStaff.map((staff) => (
            <div
              key={staff.id}
              className="bg-white rounded-xl border border-gray-200 p-4 shadow-soft hover:shadow-soft-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start gap-3 mb-2.5">
                  <img
                    src={staff.avatar}
                    alt={`${staff.name}, ${staff.role}`}
                    className="w-12 h-12 rounded-full object-cover border border-blue-100 shrink-0"
                    loading="lazy"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100 mb-0.5">
                      {staff.department}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold font-heading text-gray-900 truncate">
                      {staff.name}
                    </h3>
                    <p className="text-xs font-semibold text-gray-600">
                      {staff.role}
                    </p>
                  </div>
                </div>

                {staff.bio && (
                  <p className="text-xs text-gray-600 font-light leading-relaxed mb-3 line-clamp-2">
                    {staff.bio}
                  </p>
                )}
              </div>

              {/* Contact Actions */}
              <div className="pt-2.5 border-t border-gray-100 flex items-center justify-between gap-2 text-xs">
                <a
                  href={`mailto:${staff.email}`}
                  className="inline-flex items-center gap-1 text-blue-600 hover:underline truncate font-light"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{staff.email}</span>
                </a>

                {staff.phone && (
                  <span className="text-[11px] text-gray-500 font-light shrink-0 flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    <span>{staff.phone}</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredStaff.length === 0 && (
          <div className="text-center py-8 bg-white rounded-lg border border-dashed border-gray-300">
            <Building2 className="w-8 h-8 text-gray-400 mx-auto mb-1.5" />
            <p className="text-xs font-semibold text-gray-700">No staff members in this category</p>
          </div>
        )}
      </div>
    </section>
  );
};
