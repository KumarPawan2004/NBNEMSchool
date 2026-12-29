import React, { useState, useEffect, useRef } from 'react';
import { Check, Clock, ChevronDown, ChevronUp, ArrowRight, X } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { classesData } from '../data/classes';
import { schoolConfig } from '../data/school';
import { SchoolProgram } from '../types';

export const Classes: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<SchoolProgram | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    if (!selectedProgram) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProgram(null);
        lastTriggerRef.current?.focus();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    setTimeout(() => closeBtnRef.current?.focus(), 20);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [selectedProgram]);

  return (
    <section
      id="classes"
      aria-label="Academic Classes and Curriculum"
      className="section-padding bg-school-surface border-b border-school-border scroll-mt-16"
    >
      <div className="container-custom">
        <SectionHeading
          badge={`${schoolConfig.board} • ${schoolConfig.classesOffered}`}
          title="Classes & Programs"
          description="CBSE English medium instruction paired with Hindi and Sanskrit from Prep & Nursery through Class X."
          align="left"
        />

        {/* Three Clean Flat Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {classesData.map((program) => {
            const isExpanded = expandedId === program.id;

            return (
              <div
                key={program.id}
                className="bg-white border border-school-border rounded-lg flex flex-col justify-between text-left"
              >
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
                    <span className="text-xs font-semibold text-school-primary">
                      {program.grades}
                    </span>
                    <span className="text-[11px] text-school-muted font-light">
                      {program.ages}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-heading text-school-heading mb-2">
                    {program.title}
                  </h3>

                  <p className="text-sm text-school-body font-light leading-relaxed mb-4">
                    {program.description}
                  </p>

                  <p className="text-[11px] font-semibold uppercase tracking-wider text-school-muted mb-2">
                    Highlights
                  </p>
                  <ul className="space-y-1.5">
                    {program.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-school-body font-light">
                        <Check className="w-4 h-4 text-school-primary shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {isExpanded && (
                    <div className="pt-3 mt-4 border-t border-school-border text-xs space-y-2">
                      <p className="text-school-body font-light leading-relaxed">
                        {program.curriculumOverview}
                      </p>
                      <div className="flex items-center gap-1.5 text-school-heading font-medium">
                        <Clock className="w-3.5 h-3.5 text-school-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        <span>{program.schedule}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="px-5 py-3 border-t border-school-border bg-school-surface flex items-center justify-between gap-3 rounded-b-lg">
                  <button
                    type="button"
                    onClick={() => toggleExpand(program.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-school-body hover:text-school-primary interactive-btn py-1"
                  >
                    <span>{isExpanded ? 'Hide Details' : 'Details'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      lastTriggerRef.current = e.currentTarget;
                      setSelectedProgram(program);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-school-primary text-white text-xs font-semibold hover:bg-school-primary-hover interactive-btn"
                  >
                    <span>Overview</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Grades Offered — clean flat inline strip */}
        <div className="pt-5 border-t border-school-border flex flex-col sm:flex-row sm:items-center gap-3 text-left">
          <span className="text-xs font-semibold uppercase tracking-wider text-school-muted shrink-0">
            Grades Offered:
          </span>
          <p className="text-sm text-school-heading font-light leading-relaxed">
            {schoolConfig.classesList.join(' · ')}
          </p>
        </div>
      </div>

      {/* Program Details Modal */}
      {selectedProgram && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50"
          onClick={() => {
            setSelectedProgram(null);
            lastTriggerRef.current?.focus();
          }}
        >
          <div
            className="bg-white rounded-lg max-w-md w-full p-5 sm:p-6 border border-school-border relative text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setSelectedProgram(null);
                lastTriggerRef.current?.focus();
              }}
              className="absolute top-3.5 right-3.5 p-1.5 rounded-md text-school-muted hover:text-school-heading hover:bg-school-surface interactive-btn"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>

            <p className="text-xs font-semibold text-school-primary mb-1">
              {selectedProgram.grades} • {selectedProgram.ages}
            </p>
            <h3 id="program-dialog-title" className="text-xl font-bold font-heading text-school-heading mb-2 pr-6">
              {selectedProgram.title}
            </h3>

            <p className="text-sm text-school-body font-light leading-relaxed mb-4">
              {selectedProgram.description}
            </p>

            <div className="border-t border-b border-school-border py-3 mb-5 text-sm space-y-2">
              <p className="text-school-body font-light leading-relaxed">
                {selectedProgram.curriculumOverview}
              </p>
              <div className="flex items-center gap-1.5 text-school-primary font-medium text-xs">
                <Clock className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Class Timing: {selectedProgram.schedule}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedProgram(null);
                  lastTriggerRef.current?.focus();
                }}
                className="px-4 py-2 rounded-md border border-school-border text-xs font-semibold text-school-heading hover:bg-school-surface interactive-btn"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedProgram(null);
                  const el = document.getElementById('contact');
                  if (el) window.scrollTo({ top: el.offsetTop - 64, behavior: 'smooth' });
                }}
                className="px-4 py-2 rounded-md bg-school-primary text-white text-xs font-semibold hover:bg-school-primary-hover interactive-btn"
              >
                Admission Inquiry
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
