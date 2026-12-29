import React, { useState, useMemo } from 'react';
import { Mail, Phone, Building2 } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { staffData, staffDepartments } from '../data/staff';
import { LazyImage } from './LazyImage';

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
      className="section-padding bg-school-surface border-b border-school-border scroll-mt-16"
    >
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <SectionHeading
            badge="Leadership"
            title="Our Staff"
            description="Administration and support professionals guiding daily school operations."
            align="left"
            className="mb-0 sm:mb-0"
          />

          {/* Filter feedback count */}
          <p className="text-xs text-school-muted font-light shrink-0" role="status" aria-live="polite">
            Showing {filteredStaff.length} of {staffData.length} staff members
          </p>
        </div>

        {/* Client-side Department Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-6" role="group" aria-label="Filter staff by department">
          {staffDepartments.map((dept) => {
            const isSelected = selectedDept === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDept(dept)}
                className={`text-xs px-3.5 py-2 rounded-md border transition-colors duration-150 active:scale-[0.98] min-h-[38px] ${
                  isSelected
                    ? 'bg-school-primary text-white border-school-primary font-semibold'
                    : 'bg-white text-school-body border-school-border font-normal hover:border-school-primary hover:text-school-primary'
                }`}
                aria-pressed={isSelected}
              >
                {dept}
              </button>
            );
          })}
        </div>

        {/* Clean Directory List (hairline dividers instead of heavy rounded cards) */}
        {filteredStaff.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0 border-t border-school-border bg-white px-5 rounded-lg border">
            {filteredStaff.map((staff) => (
              <article
                key={staff.id}
                className="py-5 border-b border-school-border last:border-b-0 flex flex-col justify-between text-left"
              >
                <div>
                  <div className="flex items-start gap-3.5 mb-2.5">
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-school-border shrink-0 bg-slate-100">
                      <LazyImage
                        src={staff.avatar}
                        alt={`${staff.name}, ${staff.role}`}
                        objectPosition="top"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-school-primary">
                        {staff.department}
                      </p>
                      <h3 className="text-sm sm:text-base font-bold font-heading text-school-heading truncate">
                        {staff.name}
                      </h3>
                      <p className="text-xs text-school-body font-medium">
                        {staff.role}
                      </p>
                    </div>
                  </div>

                  {staff.bio && (
                    <p className="text-xs text-school-muted font-light leading-relaxed mb-3">
                      {staff.bio}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-2">
                  <a
                    href={`mailto:${staff.email}`}
                    className="inline-flex items-center gap-1.5 text-school-primary hover:underline truncate font-normal"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span className="truncate">{staff.email}</span>
                  </a>

                  {staff.phone && (
                    <a
                      href={`tel:${staff.phone.replace(/[^0-9+]/g, '')}`}
                      className="inline-flex items-center gap-1 text-school-muted hover:text-school-primary font-light shrink-0"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span>{staff.phone}</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 border border-dashed border-school-border rounded-lg bg-white">
            <Building2 className="w-8 h-8 text-school-muted mx-auto mb-2" strokeWidth={1.75} />
            <p className="text-sm font-semibold text-school-heading">No staff found</p>
            <button
              type="button"
              onClick={() => setSelectedDept('All')}
              className="mt-2 text-xs text-school-primary font-semibold hover:underline"
            >
              Show all staff
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
