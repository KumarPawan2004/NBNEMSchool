import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  ChevronUp,
  Send,
  Info,
  X,
} from 'lucide-react';
import { schoolConfig, navigationItems } from '../data/school';
import { classesData } from '../data/classes';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [footerEmail, setFooterEmail] = useState('');
  const [footerNotice, setFooterNotice] = useState<string | null>(null);
  const [policyModal, setPolicyModal] = useState<{
    title: string;
    content: string;
  } | null>(null);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      const navHeight = 60;
      window.scrollTo({
        top: el.offsetTop - navHeight,
        behavior: 'smooth',
      });
    }
  };

  const handleFooterNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!footerEmail.trim()) return;
    setFooterNotice('Parent notification system will activate in Phase 2.');
    setFooterEmail('');
  };

  return (
    <footer
      aria-label="School footer"
      className="bg-gray-900 text-gray-300 pt-10 pb-6 border-t border-gray-800 text-xs"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 pb-8 border-b border-gray-800">
          {/* Col 1: Identity & Location (4 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="inline-flex items-center gap-2.5 group"
            >
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0">
                <img
                  src={schoolConfig.logo}
                  alt={`${schoolConfig.name} logo`}
                  className="w-7 h-7 object-contain"
                />
              </div>
              <div>
                <span className="text-sm sm:text-base font-bold font-heading text-white block leading-tight">
                  {schoolConfig.name}
                </span>
                <span className="text-[10px] text-gray-400 font-light">
                  Est. {schoolConfig.established} • Rajiv Nagar, Chanho, Ranchi
                </span>
              </div>
            </a>

            <p className="text-gray-400 font-light leading-relaxed">
              Committed to academic excellence, discipline, moral values, and modern computer literacy for students of Chanho and surrounding rural communities.
            </p>

            <div className="text-[11px] text-gray-400 space-y-0.5 pt-1">
              <p><span className="text-gray-300 font-medium">Head Master:</span> {schoolConfig.leadership.headMaster.name}</p>
              <p><span className="text-gray-300 font-medium">Respondent:</span> {schoolConfig.leadership.respondent.name}</p>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-2">
            <h4 className="text-xs font-bold font-heading uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-1 text-gray-400 font-light">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="hover:text-blue-400 transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Classes (2 cols) */}
          <div className="lg:col-span-2 space-y-2">
            <h4 className="text-xs font-bold font-heading uppercase tracking-wider text-white">
              Classes Offered
            </h4>
            <ul className="space-y-1 text-gray-400 font-light">
              {classesData.map((cls) => (
                <li key={cls.id}>
                  <a
                    href="#classes"
                    onClick={(e) => handleNavClick(e, '#classes')}
                    className="hover:text-blue-400 transition-colors inline-block py-0.5"
                  >
                    {cls.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="hover:text-blue-400 transition-colors inline-block py-0.5"
                >
                  Admissions Guidance
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Campus Office & Notice (3 cols) */}
          <div className="lg:col-span-3 space-y-2.5">
            <h4 className="text-xs font-bold font-heading uppercase tracking-wider text-white">
              Campus Office
            </h4>

            <div className="space-y-1.5 text-gray-400 font-light">
              <div className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <span className="leading-snug">{schoolConfig.address}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <a href={`tel:${schoolConfig.phone}`} className="hover:text-blue-400">
                  {schoolConfig.phone}
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <a href={`mailto:${schoolConfig.email}`} className="hover:text-blue-400 truncate">
                  {schoolConfig.email}
                </a>
              </div>
            </div>

            {/* Quick newsletter */}
            <form onSubmit={handleFooterNewsletter} className="flex gap-1.5 pt-1">
              <input
                type="email"
                value={footerEmail}
                onChange={(e) => setFooterEmail(e.target.value)}
                placeholder="Parent email"
                className="w-full px-2.5 py-1.5 rounded bg-gray-800 border border-gray-700 text-[11px] text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="px-2.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs transition-colors shrink-0"
              >
                <Send className="w-3 h-3" />
              </button>
            </form>
            {footerNotice && (
              <p className="text-[10px] text-amber-300 font-light flex items-center gap-1">
                <Info className="w-3 h-3 shrink-0" />
                {footerNotice}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Actions */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-gray-400 font-light">
          <p>© {currentYear} {schoolConfig.name}. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() =>
                setPolicyModal({
                  title: 'Privacy Policy',
                  content:
                    'Nav Bharat Nirman English Medium School respects student and family privacy. Contact data collected is used solely for educational and administrative communication.',
                })
              }
              className="hover:text-white"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() =>
                setPolicyModal({
                  title: 'Terms of Use',
                  content:
                    'All academic notices and publications on this website are for the benefit of students, guardians, and prospective families in Chanho and surrounding regions.',
                })
              }
              className="hover:text-white"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() =>
                setPolicyModal({
                  title: 'Accessibility',
                  content:
                    'This website follows WCAG principles with clean contrast, responsive sizing, and accessible keyboard navigation across all screen sizes.',
                })
              }
              className="hover:text-white"
            >
              Accessibility
            </button>
          </div>

          <button
            type="button"
            onClick={handleScrollToTop}
            className="inline-flex items-center gap-1 text-gray-400 hover:text-white transition-colors"
          >
            <span>Top</span>
            <ChevronUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Policy Modal */}
      {policyModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="bg-white text-gray-900 rounded-xl max-w-sm w-full p-4 shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPolicyModal(null)}
              className="absolute top-3 right-3 p-1 rounded-full text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-sm font-bold font-heading mb-2 text-gray-900">
              {policyModal.title}
            </h3>
            <p className="text-xs text-gray-600 font-light leading-relaxed mb-4">
              {policyModal.content}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="px-3 py-1 rounded bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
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
