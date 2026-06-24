import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import PersonalInsights from './components/PersonalInsights';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import SearchPalette from './components/SearchPalette';
import TextBot from './components/TextBot';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Global Key Shortcut trigger for search palette (Ctrl + K or Cmd + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-[#F5F5F5] selection:bg-[#D4AF37]/30 selection:text-[#D4AF37]">
      {/* Sticky Navigation Header */}
      <Navbar onOpenSearch={() => setIsSearchOpen(true)} />

      {/* Main Sections */}
      <main className="relative overflow-hidden">
        {/* Section 1: Hero Profile Block */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} />

        {/* Section 2: About Me details */}
        <About />

        {/* Section 3: Academic Timeline */}
        <Education />

        {/* Section 4: Skills bars and groupings */}
        <Skills />

        {/* Section 5: Projects grids */}
        <Projects />

        {/* Section 6: Future certifications */}
        <Certifications />

        {/* Section 7: Workshops & symposia achievements */}
        <Achievements />

        {/* Section 8 & 9: Languages and Personal Interests */}
        <PersonalInsights />

        {/* Section 10: Feedback-validated contact form and database drawer */}
        <Contact />
      </main>

      {/* Section 11: Copyright credit footer */}
      <Footer />

      {/* Global Interactive Search command palette modal */}
      <SearchPalette isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Embedded conversational AI TextBot ("textpot") widget */}
      <TextBot />

      {/* Interactive Printable Resume Sheet Overlay modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
