import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Info, GraduationCap } from 'lucide-react';
import { navigationItems, schoolConfig } from '../data/school';

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [portalModalOpen, setPortalModalOpen] = useState(false);
  const portalTriggerRef = useRef<HTMLButtonElement | null>(null);
  const mobileCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);

      const sections = navigationItems.map((item) => item.id);
      const scrollPos = window.scrollY + 88;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl) {
          if (scrollPos >= sectionEl.offsetTop) {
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
        if (portalModalOpen) {
          setPortalModalOpen(false);
          portalTriggerRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen, portalModalOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen || portalModalOpen ? 'hidden' : '';
    if (portalModalOpen) {
      setTimeout(() => mobileCloseRef.current?.focus(), 20);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, portalModalOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navHeight = 64;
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
      {/* Accessible skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-school-primary focus:text-white focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-40 h-16 transition-colors duration-150 bg-white border-b ${
          isScrolled ? 'border-school-border' : 'border-slate-100'
        }`}
      >
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo & School Name */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2.5 group rounded-md py-1 interactive-btn"
            aria-label={`${schoolConfig.name} - Back to top`}
          >
            <div className="w-10 h-10 rounded-full bg-white border border-school-border flex items-center justify-center shrink-0 overflow-hidden p-0.5">
              <img
                src={schoolConfig.logo}
                alt={`${schoolConfig.name} official emblem`}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col min-w-0 text-left">
              <span className="font-heading font-bold text-school-heading text-sm sm:text-base leading-tight tracking-tight group-hover:text-school-primary transition-colors truncate max-w-[190px] sm:max-w-xs">
                Nav Bharat Nirman
              </span>
              <span className="text-[11px] text-school-muted font-light truncate hidden sm:block">
                English Medium School, Chanho
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-sm px-2.5 py-1.5 rounded-md transition-colors duration-150 active:scale-[0.98] ${
                    isActive
                      ? 'text-school-primary bg-school-primary-soft font-semibold'
                      : 'text-school-body font-normal hover:text-school-primary hover:bg-school-surface'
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
            <button
              ref={portalTriggerRef}
              type="button"
              onClick={() => setPortalModalOpen(true)}
              className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-md border border-school-border text-school-primary bg-white hover:bg-school-primary-soft interactive-btn"
              aria-haspopup="dialog"
            >
              <GraduationCap className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Portal</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-school-heading hover:text-school-primary hover:bg-school-surface lg:hidden interactive-btn min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 top-16 z-30 bg-slate-900/35 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-white border-b border-school-border px-4 py-4 max-h-[calc(100dvh-64px)] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="divide-y divide-slate-100" aria-label="Mobile Menu Links">
              {navigationItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex items-center justify-between text-sm px-3 py-3 transition-colors duration-150 active:bg-school-primary-soft ${
                      isActive
                        ? 'text-school-primary bg-school-primary-soft font-semibold'
                        : 'text-school-heading font-normal hover:bg-school-surface hover:text-school-primary'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-[11px] font-semibold text-school-primary">Active</span>
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="pt-4 mt-2 border-t border-school-border">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setPortalModalOpen(true);
                }}
                className="w-full inline-flex items-center justify-center gap-2 text-xs font-semibold py-2.5 px-4 rounded-md border border-school-border text-school-primary bg-white hover:bg-school-primary-soft interactive-btn min-h-[42px]"
              >
                <GraduationCap className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>School Portal (Coming Soon)</span>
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
          aria-labelledby="portal-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50"
          onClick={() => {
            setPortalModalOpen(false);
            portalTriggerRef.current?.focus();
          }}
        >
          <div
            className="bg-white rounded-lg max-w-sm w-full p-5 border border-school-border relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={mobileCloseRef}
              type="button"
              onClick={() => {
                setPortalModalOpen(false);
                portalTriggerRef.current?.focus();
              }}
              className="absolute top-3.5 right-3.5 p-1.5 rounded-md text-school-muted hover:text-school-heading hover:bg-school-surface interactive-btn"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>

            <div className="flex items-start gap-2.5 mb-3 pr-6">
              <Info className="w-5 h-5 text-school-primary shrink-0 mt-0.5" strokeWidth={1.75} />
              <div>
                <h3 id="portal-dialog-title" className="text-base font-bold font-heading text-school-heading">
                  School Portal
                </h3>
                <p className="text-[11px] font-semibold text-school-primary uppercase tracking-wider mt-0.5">
                  Coming in Phase 2
                </p>
              </div>
            </div>

            <p className="text-sm text-school-body font-light leading-relaxed mb-5 text-left">
              Online student records, fee receipts, and academic results will be introduced in Phase 2. For current assistance, please visit the school office at Rajiv Nagar, Chanho.
            </p>

            <button
              type="button"
              onClick={() => {
                setPortalModalOpen(false);
                portalTriggerRef.current?.focus();
              }}
              className="w-full text-xs font-semibold py-2.5 rounded-md bg-school-primary text-white hover:bg-school-primary-hover interactive-btn min-h-[40px]"
            >
              Close Notice
            </button>
          </div>
        </div>
      )}
    </>
  );
};
