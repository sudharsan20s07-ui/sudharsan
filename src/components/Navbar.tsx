import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Brain, Phone, Search } from 'lucide-react';
import { portfolioOwner } from '../data';

interface NavbarProps {
  onOpenSearch: () => void;
}

export default function Navbar({ onOpenSearch }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection
      const scrollPosition = window.scrollY + 100;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-black/90 backdrop-blur-md border-b border-neutral-800/80 shadow-lg shadow-black/25'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <button
            id="nav-logo"
            onClick={() => scrollToSection('home')}
            className="flex items-center space-x-2 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8B8000] flex items-center justify-center shadow-lg shadow-[#D4AF37]/10 group-hover:shadow-[#D4AF37]/35 transition-all duration-300">
              <Brain className="w-5 h-5 text-black" />
            </div>
            <div className="text-left">
              <span className="block font-display font-bold text-lg leading-none tracking-tight text-white group-hover:text-[#D4AF37] transition-colors">
                {portfolioOwner.name}
              </span>
              <span className="block font-mono text-[10px] text-neutral-400 mt-0.5">
                B.Tech AI & DS Student
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-2 rounded-lg font-sans text-sm font-medium transition-all duration-200 cursor-pointer ${
                  activeSection === item.id
                    ? 'text-[#D4AF37] bg-[#D4AF37]/10'
                    : 'text-neutral-300 hover:text-white hover:bg-neutral-900'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="h-5 w-px bg-neutral-800 mx-2"></div>
            <button
              id="navbar-search-trigger"
              onClick={onOpenSearch}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-[#D4AF37]/35 text-neutral-400 hover:text-white transition-all duration-200 cursor-pointer"
              title="Search Portfolio (Ctrl + K)"
            >
              <Search className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden sm:inline">Search...</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.2 rounded bg-black text-[9px] text-neutral-500 font-mono border border-neutral-850">
                ⌘K
              </kbd>
            </button>
            <div className="h-5 w-px bg-neutral-800 mx-1.5"></div>
            <button
              id="nav-contact-cta"
              onClick={() => scrollToSection('contact')}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#D4AF37] to-[#8B8000] hover:from-[#FFE27A] hover:to-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/10 hover:shadow-[#D4AF37]/25 transition-all duration-300 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Hire Me</span>
            </button>
          </nav>

          {/* Mobile Search & Menu Toggle Buttons */}
          <div className="flex lg:hidden items-center space-x-1.5">
            <button
              id="mobile-search-trigger"
              onClick={onOpenSearch}
              className="p-2 rounded-lg text-neutral-400 hover:text-[#D4AF37] hover:bg-neutral-900 focus:outline-none cursor-pointer"
              title="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 focus:outline-none cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-black border-b border-neutral-800 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    activeSection === item.id
                      ? 'text-[#D4AF37] bg-[#D4AF37]/10 font-semibold'
                      : 'text-neutral-300 hover:text-white hover:bg-neutral-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 px-4">
                <button
                  id="mobile-nav-cta"
                  onClick={() => scrollToSection('contact')}
                  className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#8B8000] text-black font-semibold shadow-md shadow-[#D4AF37]/10 cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Contact Me</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
