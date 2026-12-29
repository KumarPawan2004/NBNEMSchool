import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, AlertCircle, Info } from 'lucide-react';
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
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Enter a valid email address.';
    }

    if (!formData.inquiryType) {
      newErrors.inquiryType = 'Select an inquiry category.';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required.';
    } else if (formData.message.trim().length < 8) {
      newErrors.message = 'Message must be at least 8 characters.';
    }

    if (!formData.consent) {
      newErrors.consent = 'Please confirm before submitting.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionStatus(null);

    if (validate()) {
      setSubmissionStatus(
        'Thank you for your message. Online submissions will be available soon. Please contact the school office directly by phone or email.'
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
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact and Admissions"
      className="section-padding bg-white scroll-mt-16"
    >
      <div className="container-custom">
        <SectionHeading
          badge="Admissions & Help"
          title="Contact Us"
          description="Visit or reach our school office in Rajiv Nagar, Chanho for admissions and general inquiries."
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Clean Contact Details (no heavy rounded box) */}
          <div className="lg:col-span-5 text-left space-y-5">
            <div className="divide-y divide-school-border border-t border-b border-school-border text-sm">
              <div className="py-3.5 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-school-primary shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-school-muted">Address</p>
                  <p className="text-school-heading font-light mt-0.5 leading-snug">{schoolConfig.address}</p>
                </div>
              </div>

              <div className="py-3.5 flex items-start gap-3">
                <Phone className="w-4 h-4 text-school-primary shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-school-muted">Phone</p>
                  <a
                    href={`tel:${schoolConfig.phone.replace(/[^0-9+]/g, '')}`}
                    className="text-school-primary font-normal hover:underline mt-0.5 inline-block"
                  >
                    {schoolConfig.phone}
                  </a>
                </div>
              </div>

              <div className="py-3.5 flex items-start gap-3">
                <Mail className="w-4 h-4 text-school-primary shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-school-muted">Email</p>
                  <a
                    href={`mailto:${schoolConfig.email}`}
                    className="text-school-primary font-normal hover:underline mt-0.5 inline-block break-all"
                  >
                    {schoolConfig.email}
                  </a>
                </div>
              </div>

              <div className="py-3.5 flex items-start gap-3">
                <Clock className="w-4 h-4 text-school-primary shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-school-muted">Office Hours</p>
                  <p className="text-school-heading font-light mt-0.5">{schoolConfig.officeHours}</p>
                  <p className="text-xs text-school-muted font-light mt-0.5">
                    Admissions: {schoolConfig.admissionHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Administrative Details */}
            <dl className="space-y-1.5 text-xs text-school-body font-light">
              <div className="flex justify-between gap-4">
                <dt className="text-school-muted">District / Block</dt>
                <dd className="font-medium text-school-heading text-right">
                  {schoolConfig.adminDetails.district} / {schoolConfig.adminDetails.block}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-school-muted">Panchayat / Village</dt>
                <dd className="font-medium text-school-heading text-right">
                  {schoolConfig.adminDetails.panchayat} / {schoolConfig.adminDetails.village}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-school-muted">Constituency</dt>
                <dd className="font-medium text-school-heading text-right">
                  {schoolConfig.adminDetails.assemblyConstituency} / {schoolConfig.adminDetails.parliamentaryConstituency}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-school-muted">Head Master</dt>
                <dd className="font-medium text-school-heading text-right">
                  {schoolConfig.leadership.headMaster.name}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Keyboard-Aware Inquiry Form */}
          <div className="lg:col-span-7 border border-school-border rounded-lg p-5 sm:p-6 bg-school-surface text-left">
            <h3 className="text-lg font-bold font-heading text-school-heading mb-1">
              Send an Inquiry
            </h3>
            <p className="text-xs text-school-muted font-light mb-4">
              Required fields are marked with *.
            </p>

            {submissionStatus && (
              <div
                role="status"
                aria-live="polite"
                className="mb-4 p-3 rounded-md bg-school-primary-soft border border-blue-200 text-school-heading text-xs flex items-start gap-2"
              >
                <Info className="w-4 h-4 text-school-primary shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <p className="font-normal leading-relaxed">{submissionStatus}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-school-heading mb-1">
                    Full Name <span className="text-school-error">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Ramesh Kumar"
                    aria-invalid={errors.fullName ? 'true' : 'false'}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    className={`w-full px-3 py-2.5 rounded-md border text-sm bg-white transition-colors min-h-[42px] ${
                      errors.fullName ? 'border-school-error' : 'border-school-border focus:border-school-primary'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" role="alert" className="mt-1 text-xs text-school-error flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-school-heading mb-1">
                    Email <span className="text-school-error">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    enterKeyHint="next"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. parent@example.com"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`w-full px-3 py-2.5 rounded-md border text-sm bg-white transition-colors min-h-[42px] ${
                      errors.email ? 'border-school-error' : 'border-school-border focus:border-school-primary'
                    }`}
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="mt-1 text-xs text-school-error flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-school-heading mb-1">
                    Phone <span className="text-school-muted font-light">(Optional)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    enterKeyHint="next"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98000 00000"
                    className="w-full px-3 py-2.5 rounded-md border border-school-border text-sm bg-white focus:border-school-primary min-h-[42px]"
                  />
                </div>

                <div>
                  <label htmlFor="inquiryType" className="block text-xs font-semibold text-school-heading mb-1">
                    Category <span className="text-school-error">*</span>
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    aria-invalid={errors.inquiryType ? 'true' : 'false'}
                    aria-describedby={errors.inquiryType ? 'inquiryType-error' : undefined}
                    className={`w-full px-3 py-2.5 rounded-md border text-sm bg-white transition-colors min-h-[42px] ${
                      errors.inquiryType ? 'border-school-error' : 'border-school-border focus:border-school-primary'
                    }`}
                  >
                    <option value="">Select category…</option>
                    <option value="Admissions">Admissions (Prep / Nursery–X)</option>
                    <option value="Academics">Academic Curriculum</option>
                    <option value="Fees">Fee Structure</option>
                    <option value="Facilities">Facilities & ICT Lab</option>
                    <option value="General">General Inquiry</option>
                  </select>
                  {errors.inquiryType && (
                    <p id="inquiryType-error" role="alert" className="mt-1 text-xs text-school-error flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      {errors.inquiryType}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-semibold text-school-heading mb-1">
                  Subject <span className="text-school-error">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  enterKeyHint="next"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Admission for Class IV"
                  aria-invalid={errors.subject ? 'true' : 'false'}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  className={`w-full px-3 py-2.5 rounded-md border text-sm bg-white transition-colors min-h-[42px] ${
                    errors.subject ? 'border-school-error' : 'border-school-border focus:border-school-primary'
                  }`}
                />
                {errors.subject && (
                  <p id="subject-error" role="alert" className="mt-1 text-xs text-school-error flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-school-heading mb-1">
                  Message <span className="text-school-error">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  enterKeyHint="done"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your question or inquiry…"
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`w-full px-3 py-2.5 rounded-md border text-sm bg-white transition-colors ${
                    errors.message ? 'border-school-error' : 'border-school-border focus:border-school-primary'
                  }`}
                />
                {errors.message && (
                  <p id="message-error" role="alert" className="mt-1 text-xs text-school-error flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    aria-invalid={errors.consent ? 'true' : 'false'}
                    aria-describedby={errors.consent ? 'consent-error' : undefined}
                    className="mt-0.5 h-4 w-4 rounded border-school-border text-school-primary focus:ring-school-primary"
                  />
                  <span className="text-xs text-school-body font-light leading-snug">
                    I understand online submissions will be enabled in Phase 2.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-school-primary text-white font-semibold text-xs hover:bg-school-primary-hover interactive-btn shrink-0 min-h-[42px]"
                >
                  <span>Submit Inquiry</span>
                  <Send className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
              {errors.consent && (
                <p id="consent-error" role="alert" className="text-xs text-school-error flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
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
