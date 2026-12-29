import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Calendar, Clock, ArrowRight, X, Info, AlertCircle } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { blogPostsData, blogCategories, BlogCategory } from '../data/blog';
import { BlogPost } from '../types';

export const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterNotice, setNewsletterNotice] = useState<string | null>(null);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'All') return blogPostsData;
    return blogPostsData.filter((post) => post.category === selectedCategory);
  }, [selectedCategory]);

  const displayedPosts = useMemo(() => {
    return filteredPosts.slice(0, visibleCount);
  }, [filteredPosts, visibleCount]);

  useEffect(() => {
    if (!activeArticle) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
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
  }, [activeArticle]);

  const handleCategoryChange = (cat: BlogCategory) => {
    setSelectedCategory(cat);
    setVisibleCount(3);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterError(null);
    setNewsletterNotice(null);

    const emailTrimmed = newsletterEmail.trim();
    if (!emailTrimmed) {
      setNewsletterError('Please enter an email address.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailTrimmed)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }

    setNewsletterNotice('Newsletter subscriptions will be available in Phase 2.');
    setNewsletterEmail('');
  };

  return (
    <section
      id="blog"
      aria-label="School News and Updates"
      className="section-padding bg-school-surface border-b border-school-border scroll-mt-16"
    >
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <SectionHeading
            badge="Notice Board"
            title="School News"
            description="School circulars, academic updates, ICT lab activities, and campus events."
            align="left"
            className="mb-0 sm:mb-0"
          />

          <p className="text-xs text-school-muted font-light shrink-0" role="status" aria-live="polite">
            Showing {displayedPosts.length} of {filteredPosts.length} posts
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-6" role="group" aria-label="Filter news by category">
          {blogCategories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`text-xs px-3.5 py-2 rounded-md border transition-colors duration-150 active:scale-[0.98] min-h-[38px] ${
                  isSelected
                    ? 'bg-school-primary text-white border-school-primary font-semibold'
                    : 'bg-white text-school-body border-school-border font-normal hover:border-school-primary hover:text-school-primary'
                }`}
                aria-pressed={isSelected}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Blog Grid (consistent 16:10 image ratio, crisp flat styling) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {displayedPosts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between bg-white border border-school-border rounded-lg overflow-hidden text-left"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-school-border">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] mb-2">
                    <span className="font-semibold uppercase tracking-wider text-school-primary">
                      {post.category}
                    </span>
                    <span className="text-school-muted font-light flex items-center gap-1">
                      <Clock className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-base font-bold font-heading text-school-heading mb-2 line-clamp-2 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-school-body font-light leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-5 py-3 border-t border-school-border bg-school-surface flex items-center justify-between gap-2">
                <span className="text-[11px] text-school-muted font-light flex items-center gap-1 truncate">
                  <Calendar className="w-3 h-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span className="truncate">{post.date}</span>
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setActiveArticle(post);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-school-primary hover:text-school-primary-hover interactive-btn shrink-0"
                  aria-haspopup="dialog"
                >
                  <span>Read</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Show More / Show Less */}
        {filteredPosts.length > 3 && (
          <div className="mb-8">
            {visibleCount < filteredPosts.length ? (
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 3)}
                className="px-4 py-2 rounded-md bg-white border border-school-border text-xs font-semibold text-school-heading hover:border-school-primary hover:text-school-primary interactive-btn min-h-[40px]"
              >
                Show More ({filteredPosts.length - visibleCount} remaining)
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleCount(3)}
                className="px-4 py-2 rounded-md bg-white border border-school-border text-xs font-semibold text-school-heading hover:border-school-primary hover:text-school-primary interactive-btn min-h-[40px]"
              >
                Show Less
              </button>
            )}
          </div>
        )}

        {/* School Circulars Newsletter Bar (Clean flat surface) */}
        <div className="pt-6 border-t border-school-border flex flex-col md:flex-row md:items-center justify-between gap-4 text-left">
          <div>
            <h3 className="text-base font-bold font-heading text-school-heading">
              School Circulars
            </h3>
            <p className="text-xs sm:text-sm text-school-muted font-light mt-0.5">
              Holiday notices, parent meetings, and exam schedules.
            </p>
          </div>

          <div className="w-full md:w-auto">
            <form onSubmit={handleNewsletterSubmit} noValidate className="flex flex-col sm:flex-row gap-2">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                enterKeyHint="send"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterError) setNewsletterError(null);
                  if (newsletterNotice) setNewsletterNotice(null);
                }}
                placeholder="Parent email address"
                aria-invalid={newsletterError ? 'true' : 'false'}
                className="px-3.5 py-2.5 rounded-md bg-white border border-school-border text-sm text-school-heading placeholder-school-muted focus:border-school-primary w-full sm:w-64 min-h-[42px]"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-md bg-school-primary hover:bg-school-primary-hover text-white font-semibold text-xs interactive-btn shrink-0 min-h-[42px]"
              >
                Subscribe
              </button>
            </form>

            {newsletterError && (
              <p role="alert" className="mt-1.5 text-xs text-school-error flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                {newsletterError}
              </p>
            )}
            {newsletterNotice && (
              <p role="status" aria-live="polite" className="mt-1.5 text-xs text-school-primary flex items-center gap-1">
                <Info className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                {newsletterNotice}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Full Article Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55"
          onClick={() => {
            setActiveArticle(null);
            lastTriggerRef.current?.focus();
          }}
        >
          <div
            className="bg-white rounded-lg max-w-lg w-full p-5 sm:p-6 border border-school-border relative max-h-[88dvh] overflow-y-auto text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setActiveArticle(null);
                lastTriggerRef.current?.focus();
              }}
              className="absolute top-3.5 right-3.5 p-1.5 rounded-md text-school-muted hover:text-school-heading hover:bg-school-surface interactive-btn"
              aria-label="Close article"
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>

            <div className="aspect-[16/9] rounded-lg overflow-hidden mb-4 bg-slate-100 border border-school-border mt-4 sm:mt-0">
              <img
                src={activeArticle.image}
                alt={activeArticle.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-school-muted mb-1.5 font-light">
              <span className="font-semibold uppercase tracking-wider text-school-primary text-[11px]">
                {activeArticle.category}
              </span>
              <span>·</span>
              <span>{activeArticle.date}</span>
              <span>·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h2 id="article-modal-title" className="text-lg sm:text-xl font-bold font-heading text-school-heading mb-1 leading-snug">
              {activeArticle.title}
            </h2>

            <p className="text-xs text-school-muted font-light mb-4 pb-3 border-b border-school-border">
              By {activeArticle.author.name}, {activeArticle.author.role}
            </p>

            <div className="space-y-3 text-sm text-school-body font-light leading-relaxed">
              {activeArticle.content.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-school-border flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setActiveArticle(null);
                  lastTriggerRef.current?.focus();
                }}
                className="px-4 py-2 text-xs font-semibold rounded-md bg-school-heading text-white hover:bg-slate-800 interactive-btn min-h-[40px]"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
