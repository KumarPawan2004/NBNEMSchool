import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldAlert, GraduationCap } from 'lucide-react';
import { navigationItems, schoolConfig } from '../data/school';

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [portalModalOpen, setPortalModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);

      const sections = navigationItems.map((item) => item.id);
      const scrollPos = window.scrollY + 80;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl) {
          const top = sectionEl.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (mobileMenuOpen) setMobileMenuOpen(false);
        if (portalModalOpen) setPortalModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen, portalModalOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navHeight = 60;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
      setActiveSection(targetId);
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-[56px] sm:h-[60px] transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-gray-200/90'
            : 'bg-white/90 backdrop-blur-sm border-b border-gray-100'
        }`}
      >
        <div className="max-w-6xl mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & School Name */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none focus:ring-1 focus:ring-blue-600 rounded py-0.5"
            aria-label={`${schoolConfig.name} - Back to top`}
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
              <img
                src={schoolConfig.logo}
                alt={`${schoolConfig.name} emblem`}
                className="w-7 h-7 object-contain"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = 'none';
                  target.parentElement!.innerHTML = '<span class="text-blue-600 font-bold text-xs">NBN</span>';
                }}
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-heading font-bold text-gray-900 text-xs sm:text-sm lg:text-base leading-tight tracking-tight group-hover:text-blue-600 transition-colors truncate max-w-[200px] sm:max-w-xs md:max-w-md">
                Nav Bharat Nirman
              </span>
              <span className="text-[10px] text-gray-500 font-light truncate hidden sm:block">
                English Medium School • Rajiv Nagar, Chanho
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (Includes single, clean Contact link) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center space-x-1"
          >
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-xs px-2.5 py-1.5 rounded transition-colors ${
                    isActive
                      ? 'text-blue-700 bg-blue-50 font-semibold shadow-2xs'
                      : 'text-gray-700 font-normal hover:text-blue-600 hover:bg-gray-50'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2">
            {/* Portal Action for Desktop */}
            <button
              type="button"
              onClick={() => setPortalModalOpen(true)}
              className="hidden lg:inline-flex items-center gap-1 text-[11px] font-normal px-2.5 py-1 rounded-full border border-blue-200 text-blue-700 bg-blue-50/70 hover:bg-blue-100 transition-colors"
            >
              <GraduationCap className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
              <span>Portal</span>
            </button>

            {/* Mobile Menu Hamburger Button (Only on mobile/tablet) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded text-gray-700 hover:text-blue-600 hover:bg-gray-100 lg:hidden"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (Single clean list of navigation items) */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 top-[56px] z-30 bg-black/30 backdrop-blur-xs lg:hidden animate-fadeIn"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-white border-b border-gray-200 shadow-lg px-4 py-4 space-y-1 max-h-[calc(100vh-56px)] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`flex items-center justify-between text-xs px-3 py-2.5 rounded transition-colors ${
                    isActive
                      ? 'text-blue-700 bg-blue-50 font-semibold'
                      : 'text-gray-800 font-normal hover:bg-gray-50 hover:text-blue-600'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>}
                </a>
              );
            })}

            {/* Clean bottom drawer link for School Portal */}
            <div className="pt-3 mt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setPortalModalOpen(true);
                }}
                className="w-full text-center text-xs py-2 px-3 rounded border border-blue-200 text-blue-700 bg-blue-50 font-medium hover:bg-blue-100 transition-colors"
              >
                School Portal (Coming Soon)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Portal Coming Soon Dialog */}
      {portalModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setPortalModalOpen(false)}
        >
          <div
            className="bg-white rounded-xl max-w-sm w-full p-5 shadow-xl border border-gray-100 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPortalModalOpen(false)}
              className="absolute top-3.5 right-3.5 p-1 rounded-full text-gray-400 hover:text-gray-600"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold font-heading text-gray-900">
                  Student & Parent Portal
                </h3>
                <span className="text-[10px] text-amber-700 font-semibold bg-amber-50 px-1.5 py-0.5 rounded">
                  Phase 2 Feature
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-600 font-light leading-relaxed mb-4">
              Online student records, fee receipts, and marksheet tracking will be available in Phase 2. Please visit the school office at Rajiv Nagar, Chanho for in-person administrative support.
            </p>

            <button
              type="button"
              onClick={() => setPortalModalOpen(false)}
              className="w-full text-xs font-semibold py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
            >
              Return to Website
            </button>
          </div>
        </div>
      )}
    </>
  );
};
