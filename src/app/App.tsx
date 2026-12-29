import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Classes } from './components/Classes';
import { Teachers } from './components/Teachers';
import { Staff } from './components/Staff';
import { Gallery } from './components/Gallery';
import { Blog } from './components/Blog';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-700 flex flex-col font-sans">
      {/* 1. Navigation */}
      <Navigation />

      {/* Main Content Sections */}
      <main id="main-content" className="flex-grow">
        {/* 2. Hero */}
        <Hero />

        {/* 3. About */}
        <About />

        {/* 4. Classes */}
        <Classes />

        {/* 5. Teachers */}
        <Teachers />

        {/* 6. Staff */}
        <Staff />

        {/* 7. Gallery */}
        <Gallery />

        {/* 8. Blog */}
        <Blog />

        {/* 9. Contact */}
        <Contact />
      </main>

      {/* 10. Footer */}
      <Footer />

      {/* Persistent Floating Scroll To Top */}
      <ScrollToTop />

      {/* Vercel Analytics */}
      <Analytics />
    </div>
  );
};

export default App;
