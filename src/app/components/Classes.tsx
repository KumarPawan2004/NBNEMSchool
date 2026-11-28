import React, { useState } from 'react';
import { CheckCircle, Clock, ChevronDown, ChevronUp, ArrowRight, X } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { classesData } from '../data/classes';
import { schoolConfig } from '../data/school';
import { SchoolProgram } from '../types';

export const Classes: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<SchoolProgram | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="classes"
      aria-label="Academic Classes and Curriculum"
      className="py-6 sm:py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-gray-50/70 scroll-mt-14"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading - Compact */}
        <SectionHeading
          badge="Nursery to Class VIII"
          title="Classes &"
          highlight="Academic Programs"
          description="English Medium curriculum with Hindi and Sanskrit language instruction, designed for foundational clarity and disciplined growth."
        />

        {/* 3 Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-6">
          {classesData.map((program) => {
            const isExpanded = expandedId === program.id;

            return (
              <div
                key={program.id}
                className="bg-white rounded-xl border border-gray-200 shadow-soft hover:shadow-soft-md transition-all flex flex-col justify-between overflow-hidden"
              >
                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                      {program.grades}
                    </span>
                    <span className="text-[11px] text-gray-500 font-light">
                      {program.ages}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold font-heading text-gray-900 mb-1.5">
                    {program.title}
                  </h3>

                  <p className="text-xs text-gray-600 font-light leading-relaxed mb-4">
                    {program.description}
                  </p>

                  {/* Program Highlights */}
                  <div className="border-t border-gray-100 pt-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-2">
                      Key Highlights:
                    </span>
                    <ul className="space-y-1.5">
                      {program.highlights.map((h, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-xs text-gray-700 font-light">
                          <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Expandable details */}
                  {isExpanded && (
                    <div className="pt-3 border-t border-gray-100 mt-3 text-xs bg-gray-50 -mx-4 -mb-4 p-4">
                      <p className="text-gray-700 font-light mb-2">{program.curriculumOverview}</p>
                      <div className="flex items-center gap-1.5 text-gray-600 text-[11px]">
                        <Clock className="w-3.5 h-3.5 text-blue-600" />
                        <span>Daily Schedule: {program.schedule}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Actions */}
                <div className="p-4 pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => toggleExpand(program.id)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-600 hover:text-gray-900"
                  >
                    <span>{isExpanded ? 'Hide' : 'Details'}</span>
                    {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedProgram(program)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors"
                  >
                    <span>Overview</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Classes List Badge Bar */}
        <div className="bg-white rounded-xl border border-gray-200 p-3 sm:p-4 text-center">
          <span className="text-xs font-semibold text-gray-800 block mb-2">
            All Grades Offered at Nav Bharat Nirman English Medium School:
          </span>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {schoolConfig.classesList.map((cls, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded text-xs bg-gray-100 text-gray-800 font-normal border border-gray-200"
              >
                {cls}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Program Details Modal */}
      {selectedProgram && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="bg-white rounded-xl max-w-md w-full p-5 shadow-xl border border-gray-100 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProgram(null)}
              className="absolute top-3.5 right-3.5 p-1 rounded-full text-gray-400 hover:text-gray-600"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                {selectedProgram.grades}
              </span>
              <span className="text-xs text-gray-500 font-light">
                {selectedProgram.ages}
              </span>
            </div>

            <h3 className="text-lg font-bold font-heading text-gray-900 mb-2">
              {selectedProgram.title}
            </h3>

            <p className="text-xs text-gray-600 font-light leading-relaxed mb-4">
              {selectedProgram.description}
            </p>

            <div className="bg-gray-50 rounded-lg p-3 border border-gray-200 mb-4 text-xs">
              <p className="text-gray-700 font-light mb-2">{selectedProgram.curriculumOverview}</p>
              <div className="flex items-center gap-1.5 text-blue-700 font-medium">
                <Clock className="w-3.5 h-3.5" />
                <span>Class Timing: {selectedProgram.schedule}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                className="px-3 py-1.5 rounded border border-gray-300 text-xs font-medium text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => {
                  setSelectedProgram(null);
                  const el = document.getElementById('contact');
                  if (el) window.scrollTo({ top: el.offsetTop - 60, behavior: 'smooth' });
                }}
                className="px-3.5 py-1.5 rounded bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
              >
                Inquire for Admission
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
