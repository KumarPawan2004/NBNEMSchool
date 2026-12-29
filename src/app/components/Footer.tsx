import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, ChevronUp, Send, Info, X } from 'lucide-react';
import { schoolConfig, navigationItems } from '../data/school';
import { classesData } from '../data/classes';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [footerEmail, setFooterEmail] = useState('');
  const [footerNotice, setFooterNotice] = useState<string | null>(null);
  const [policyModal, setPolicyModal] = useState<{ title: string; content: string } | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!policyModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPolicyModal(null);
    };
    window.addEventListener('keydown', handleKey);
    setTimeout(() => closeBtnRef.current?.focus(), 20);
    return () => window.removeEventListener('keydown', handleKey);
  }, [policyModal]);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 64, behavior: 'smooth' });
    }
  };

  const handleFooterNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!footerEmail.trim()) {
      setFooterNotice('Please enter an email address.');
      return;
    }
    setFooterNotice('Newsletter subscriptions will be available in Phase 2.');
    setFooterEmail('');
  };

  return (
    <footer
      aria-label="School footer"
      className="bg-school-footer text-school-footer-muted pt-12 pb-6 border-t border-slate-800 text-xs"
    >
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-800 text-left">
          {/* Identity */}
          <div className="lg:col-span-5 space-y-3">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="inline-flex items-center gap-3 group interactive-btn"
            >
              <div className="w-10 h-10 rounded-full bg-white border border-slate-700 flex items-center justify-center shrink-0 overflow-hidden p-0.5">
                <img
                  src={schoolConfig.logo}
                  alt={`${schoolConfig.name} official emblem`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="text-sm sm:text-base font-bold font-heading text-white block leading-tight">
                  {schoolConfig.name}
                </span>
                <span className="text-[11px] text-slate-400 font-light">
                  Est. {schoolConfig.established} • Rajiv Nagar, Chanho
                </span>
              </div>
            </a>

            <p className="text-slate-300 font-light leading-relaxed max-w-sm">
              Committed to academic excellence, discipline, moral values, and computer literacy for students of Chanho and surrounding communities.
            </p>

            <div className="text-[11px] text-slate-300 space-y-0.5 pt-1 font-light">
              <p><span className="text-white font-semibold">Head Master:</span> {schoolConfig.leadership.headMaster.name}</p>
              <p><span className="text-white font-semibold">Respondent:</span> {schoolConfig.leadership.respondent.name}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-2">
            <h4 className="text-xs font-bold font-heading uppercase tracking-wider text-white">
              Links
            </h4>
            <ul className="space-y-1.5 font-light">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-slate-300 hover:text-white transition-colors inline-block"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Classes */}
          <div className="lg:col-span-2 space-y-2">
            <h4 className="text-xs font-bold font-heading uppercase tracking-wider text-white">
              Classes
            </h4>
            <ul className="space-y-1.5 font-light">
              {classesData.map((cls) => (
                <li key={cls.id}>
                  <a
                    href="#classes"
                    onClick={(e) => handleNavClick(e, '#classes')}
                    className="text-slate-300 hover:text-white transition-colors inline-block"
                  >
                    {cls.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="text-slate-300 hover:text-white transition-colors inline-block"
                >
                  Admissions
                </a>
              </li>
            </ul>
          </div>

          {/* Office */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold font-heading uppercase tracking-wider text-white">
              Campus Office
            </h4>

            <div className="space-y-2 font-light text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <span className="leading-snug">{schoolConfig.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <a href={`tel:${schoolConfig.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-white">
                  {schoolConfig.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <a href={`mailto:${schoolConfig.email}`} className="hover:text-white truncate">
                  {schoolConfig.email}
                </a>
              </div>
            </div>

            <form onSubmit={handleFooterNewsletter} noValidate className="flex gap-1.5 pt-1">
              <label htmlFor="footer-email" className="sr-only">Parent email</label>
              <input
                id="footer-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                enterKeyHint="send"
                value={footerEmail}
                onChange={(e) => {
                  setFooterEmail(e.target.value);
                  if (footerNotice) setFooterNotice(null);
                }}
                placeholder="Parent email"
                className="w-full px-2.5 py-2 rounded-md bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-400 focus:border-blue-400 min-h-[38px]"
              />
              <button
                type="submit"
                aria-label="Subscribe to circulars"
                className="px-3 py-2 bg-school-primary hover:bg-school-primary-hover text-white rounded-md interactive-btn shrink-0 min-h-[38px] flex items-center justify-center"
              >
                <Send className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </form>
            {footerNotice && (
              <p role="status" aria-live="polite" className="text-[11px] text-blue-300 font-light flex items-center gap-1">
                <Info className="w-3 h-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                {footerNotice}
              </p>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400 font-light">
          <p>© {currentYear} {schoolConfig.name}</p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() =>
                setPolicyModal({
                  title: 'Privacy Policy',
                  content:
                    'Nav Bharat Nirman English Medium School respects student and family privacy. Contact details are used strictly for educational and administrative communication.',
                })
              }
              className="hover:text-white interactive-btn"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() =>
                setPolicyModal({
                  title: 'Terms of Use',
                  content:
                    'All academic notices and information on this website are provided for students, guardians, and families in Chanho and nearby communities.',
                })
              }
              className="hover:text-white interactive-btn"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() =>
                setPolicyModal({
                  title: 'Accessibility',
                  content:
                    'This website supports keyboard navigation, clear contrast, responsive text sizing, and reduced-motion preferences across devices.',
                })
              }
              className="hover:text-white interactive-btn"
            >
              Accessibility
            </button>
          </div>

          <button
            type="button"
            onClick={handleScrollToTop}
            className="inline-flex items-center gap-1 text-slate-300 hover:text-white interactive-btn"
          >
            <span>Top</span>
            <ChevronUp className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Policy Modal */}
      {policyModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="bg-white text-school-heading rounded-lg max-w-sm w-full p-5 border border-school-border relative text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setPolicyModal(null)}
              className="absolute top-3.5 right-3.5 p-1.5 rounded-md text-school-muted hover:text-school-heading hover:bg-school-surface interactive-btn"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <h3 id="policy-modal-title" className="text-base font-bold font-heading mb-2 text-school-heading pr-6">
              {policyModal.title}
            </h3>
            <p className="text-sm text-school-body font-light leading-relaxed mb-5">
              {policyModal.content}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="px-4 py-2 rounded-md bg-school-primary text-white text-xs font-semibold hover:bg-school-primary-hover interactive-btn min-h-[38px]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
