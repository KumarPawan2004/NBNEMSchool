import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  AlertCircle,
  Info,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { schoolConfig } from '../data/school';
import { ContactFormData, ContactFormErrors } from '../types';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: '',
    subject: '',
    message: '',
    consent: false,
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submissionStatus, setSubmissionStatus] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: ContactFormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please provide a valid email.';
      }
    }

    if (!formData.inquiryType) {
      newErrors.inquiryType = 'Please select a category.';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details.';
    } else if (formData.message.trim().length < 8) {
      newErrors.message = 'Message must be at least 8 characters.';
    }

    if (!formData.consent) {
      newErrors.consent = 'Required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionStatus(null);

    if (validate()) {
      setSubmissionStatus(
        'Thank you for reaching out. Online submissions will be available soon. Please visit the school campus or call the office directly.'
      );
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        inquiryType: '',
        subject: '',
        message: '',
        consent: false,
      });
      setErrors({});
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
      if (errors[name as keyof ContactFormErrors]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (errors[name as keyof ContactFormErrors]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact and Admissions"
      className="py-6 sm:py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-14"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading - Compact */}
        <SectionHeading
          badge="Admissions & Help"
          title="Get in"
          highlight="Touch"
          description="Contact our school office in Rajiv Nagar, Chanho, Ranchi for admissions, academic inquiries, or student assistance."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Left Column: School Contact & Administrative Info */}
          <div className="lg:col-span-5 bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold font-heading text-gray-900 mb-1">
                {schoolConfig.name}
              </h3>
              <p className="text-xs text-gray-500 mb-3 font-light">
                {schoolConfig.campusType} • {schoolConfig.category}
              </p>

              {/* Contact list items - compact */}
              <div className="space-y-2.5 text-xs text-gray-700">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-gray-900">Campus Address:</span>
                    <span className="text-gray-600 font-light">{schoolConfig.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-gray-900">Helpline & Office:</span>
                    <a href={`tel:${schoolConfig.phone}`} className="text-blue-600 font-normal hover:underline">
                      {schoolConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-gray-900">Official Email:</span>
                    <a href={`mailto:${schoolConfig.email}`} className="text-blue-600 font-normal hover:underline">
                      {schoolConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-gray-900">School Hours:</span>
                    <span className="text-gray-600 font-light block">{schoolConfig.officeHours}</span>
                    <span className="text-blue-700 font-medium text-[11px]">Admissions Desk: {schoolConfig.admissionHours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Administrative Reference Info */}
            <div className="mt-4 pt-3 border-t border-gray-200/80 text-[11px] text-gray-600 space-y-1">
              <div className="flex justify-between">
                <span className="text-gray-500 font-light">District / Block:</span>
                <span className="font-medium text-gray-800">{schoolConfig.adminDetails.district} / {schoolConfig.adminDetails.block}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-light">Panchayat / Village:</span>
                <span className="font-medium text-gray-800">{schoolConfig.adminDetails.panchayat} / {schoolConfig.adminDetails.village}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-light">Assembly / Lok Sabha:</span>
                <span className="font-medium text-gray-800">{schoolConfig.adminDetails.assemblyConstituency} / {schoolConfig.adminDetails.parliamentaryConstituency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-light">Head Master:</span>
                <span className="font-medium text-gray-900">{schoolConfig.leadership.headMaster.name}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-gray-200 p-4 sm:p-5 shadow-soft">
            <div className="mb-3">
              <h3 className="text-base sm:text-lg font-bold font-heading text-gray-900">
                Send an Admission or General Inquiry
              </h3>
              <p className="text-xs text-gray-500 font-light">
                Fill out the quick form below and our administrative office will assist you.
              </p>
            </div>

            {/* Static Notice */}
            {submissionStatus && (
              <div
                role="status"
                aria-live="polite"
                className="mb-3 p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-blue-900 text-xs flex items-start gap-2"
              >
                <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <p className="font-normal">{submissionStatus}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
              {/* Row 1: Full Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-gray-700 mb-0.5">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Ramesh Kumar"
                    className={`w-full px-3 py-1.5 rounded-md border text-xs sm:text-sm bg-gray-50/50 transition-colors focus:bg-white focus:outline-none focus:ring-1 ${
                      errors.fullName
                        ? 'border-rose-400 focus:ring-rose-400'
                        : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-0.5 text-[11px] text-rose-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-gray-700 mb-0.5">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. parent@example.com"
                    className={`w-full px-3 py-1.5 rounded-md border text-xs sm:text-sm bg-gray-50/50 transition-colors focus:bg-white focus:outline-none focus:ring-1 ${
                      errors.email
                        ? 'border-rose-400 focus:ring-rose-400'
                        : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-0.5 text-[11px] text-rose-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2: Phone & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-gray-700 mb-0.5">
                    Phone Number <span className="text-gray-400 font-light">(Optional)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98000 00000"
                    className="w-full px-3 py-1.5 rounded-md border border-gray-300 text-xs sm:text-sm bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label htmlFor="inquiryType" className="block text-xs font-semibold text-gray-700 mb-0.5">
                    Inquiry Category <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className={`w-full px-3 py-1.5 rounded-md border text-xs sm:text-sm bg-gray-50/50 transition-colors focus:bg-white focus:outline-none focus:ring-1 ${
                      errors.inquiryType
                        ? 'border-rose-400 focus:ring-rose-400'
                        : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                    }`}
                  >
                    <option value="">Select category...</option>
                    <option value="Admission Nursery to Class VIII">Admissions (Nursery to Class VIII)</option>
                    <option value="Academic Curriculum">Academic Curriculum & Books</option>
                    <option value="Fee Structure">Fee Structure</option>
                    <option value="Facilities & ICT Lab">Facilities & ICT Lab</option>
                    <option value="Other">General Inquiries</option>
                  </select>
                  {errors.inquiryType && (
                    <p className="mt-0.5 text-[11px] text-rose-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.inquiryType}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 3: Subject */}
              <div>
                <label htmlFor="subject" className="block text-xs font-semibold text-gray-700 mb-0.5">
                  Subject <span className="text-rose-500">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Admission for Class IV"
                  className={`w-full px-3 py-1.5 rounded-md border text-xs sm:text-sm bg-gray-50/50 transition-colors focus:bg-white focus:outline-none focus:ring-1 ${
                    errors.subject
                      ? 'border-rose-400 focus:ring-rose-400'
                      : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-0.5 text-[11px] text-rose-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Row 4: Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-gray-700 mb-0.5">
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={2}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your inquiry or question..."
                  className={`w-full px-3 py-1.5 rounded-md border text-xs sm:text-sm bg-gray-50/50 transition-colors focus:bg-white focus:outline-none focus:ring-1 ${
                    errors.message
                      ? 'border-rose-400 focus:ring-rose-400'
                      : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                  }`}
                />
                {errors.message && (
                  <p className="mt-0.5 text-[11px] text-rose-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Row 5: Consent & Submit */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    className="h-3.5 w-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-[11px] text-gray-600 font-light">
                    I agree to share this inquiry with the school office.
                  </span>
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-md bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 active:scale-98 transition-colors shrink-0 shadow-xs"
                >
                  <span>Submit Inquiry</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {errors.consent && (
                <p className="text-[11px] text-rose-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.consent}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
