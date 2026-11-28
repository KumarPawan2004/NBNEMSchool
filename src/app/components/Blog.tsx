import React, { useState, useMemo } from 'react';
import { Calendar, Clock, ArrowRight, X, Info } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { blogPostsData, blogCategories, BlogCategory } from '../data/blog';
import { BlogPost } from '../types';

export const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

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

    setNewsletterNotice('Newsletter subscriptions will be activated in Phase 2.');
    setNewsletterEmail('');
  };

  return (
    <section
      id="blog"
      aria-label="School News and Updates"
      className="py-6 sm:py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-gray-50/70 scroll-mt-14"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading - Compact */}
        <SectionHeading
          badge="Notice Board & Stories"
          title="Latest News &"
          highlight="Announcements"
          description="Stay informed with school circulars, academic notices, ICT lab activities, and campus life at Chanho."
        />

        {/* Client-Side Category Filters - Compact */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-5 sm:mb-6">
          {blogCategories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`text-xs font-normal px-3 py-1 rounded-full transition-colors ${
                  isSelected
                    ? 'bg-blue-600 text-white font-semibold shadow-2xs'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                }`}
                aria-pressed={isSelected}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Blog Post Cards Grid - Compact */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-6">
          {displayedPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-xl border border-gray-200 shadow-soft hover:shadow-soft-md transition-all duration-200 flex flex-col justify-between overflow-hidden group"
            >
              <div>
                {/* Featured Image */}
                <div className="relative h-36 sm:h-40 overflow-hidden bg-gray-100">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/95 text-blue-700 shadow-2xs">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-center gap-3 text-[11px] text-gray-500 mb-1.5 font-light">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-gray-400" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold font-heading text-gray-900 group-hover:text-blue-600 transition-colors mb-1.5 line-clamp-2 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-gray-600 font-light leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Author & Read Action */}
              <div className="px-4 pb-3.5 pt-2 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[11px] text-gray-600 font-light truncate max-w-[140px]">
                  By {post.author.name}
                </span>

                <button
                  type="button"
                  onClick={() => setActiveArticle(post)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <span>Read Notice</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Show More Button */}
        {filteredPosts.length > 3 && (
          <div className="text-center mb-6">
            {visibleCount < filteredPosts.length ? (
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 3)}
                className="px-4 py-1.5 rounded-md bg-white border border-gray-300 text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-2xs"
              >
                Show More Stories ({filteredPosts.length - visibleCount} remaining)
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleCount(3)}
                className="px-4 py-1.5 rounded-md bg-white border border-gray-300 text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-2xs"
              >
                Show Less
              </button>
            )}
          </div>
        )}

        {/* Compact Newsletter Widget */}
        <div className="bg-gray-900 text-white rounded-xl p-4 sm:p-5 shadow-soft flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h4 className="text-sm sm:text-base font-bold font-heading text-white">
              Stay Connected with School Circulars
            </h4>
            <p className="text-xs text-gray-400 font-light mt-0.5">
              Receive notifications about holidays, parent meetings, and exam schedules.
            </p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="flex gap-2 w-full md:w-auto">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              value={newsletterEmail}
              onChange={(e) => {
                setNewsletterEmail(e.target.value);
                if (newsletterError) setNewsletterError(null);
              }}
              placeholder="Enter parent email address"
              className="px-3 py-1.5 rounded-md bg-gray-800 border border-gray-700 text-xs text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 w-full sm:w-60"
            />
            <button
              type="submit"
              className="px-3.5 py-1.5 rounded-md bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>

        {newsletterNotice && (
          <p className="mt-2 text-center text-xs text-blue-700 font-light flex items-center justify-center gap-1">
            <Info className="w-3.5 h-3.5" />
            {newsletterNotice}
          </p>
        )}
      </div>

      {/* Full Article Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white rounded-xl max-w-lg w-full p-5 shadow-2xl border border-gray-100 relative max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="absolute top-3.5 right-3.5 p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="h-40 rounded-lg overflow-hidden mb-3 bg-gray-100">
              <img
                src={activeArticle.image}
                alt={activeArticle.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center gap-2 text-[11px] text-gray-500 mb-1.5 font-light">
              <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-bold uppercase tracking-wider text-[10px]">
                {activeArticle.category}
              </span>
              <span>{activeArticle.date}</span>
              <span>•</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h2 className="text-lg font-bold font-heading text-gray-900 mb-2 leading-snug">
              {activeArticle.title}
            </h2>

            <p className="text-xs text-gray-500 font-light mb-4 pb-2 border-b border-gray-100">
              Published by {activeArticle.author.name} ({activeArticle.author.role})
            </p>

            <div className="space-y-2.5 text-xs sm:text-sm text-gray-700 font-light leading-relaxed">
              {activeArticle.content.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-5 pt-3 border-t border-gray-100 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-md bg-gray-900 text-white hover:bg-gray-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
