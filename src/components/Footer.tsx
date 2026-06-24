import React from 'react';
import { Brain, ArrowUp, Heart, Sparkles } from 'lucide-react';
import { portfolioOwner } from '../data';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-black border-t border-neutral-800 py-12 relative overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#8B8000] to-[#FFE27A] opacity-25" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        
        {/* Brand details */}
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#8B8000] flex items-center justify-center text-black">
            <Brain className="w-4 h-4" />
          </div>
          <div>
            <span className="block font-display font-bold text-slate-200 text-sm leading-none">
              {portfolioOwner.name}
            </span>
            <span className="block text-[10px] font-mono text-neutral-500 mt-1">
              B.Tech Artificial Intelligence & Data Science
            </span>
          </div>
        </div>

        {/* Dynamic tagline design statement */}
        <div className="text-left md:text-center text-neutral-400 text-xs flex items-center gap-1.5 flex-wrap">
          <span>Designed with passion for AI and Technology</span>
          <Heart className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
          <span>&copy; {new Date().getFullYear()} {portfolioOwner.name}.</span>
        </div>

        {/* Back to top shortcut */}
        <button
          id="back-to-top-btn"
          onClick={scrollToTop}
          className="self-start md:self-auto p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-850 text-neutral-400 hover:text-white border border-neutral-800 hover:border-[#D4AF37]/35 transition-all flex items-center space-x-1 cursor-pointer"
          title="Back to Top"
        >
          <span className="text-xs font-semibold font-mono px-1">Top</span>
          <ArrowUp className="w-4 h-4 animate-bounce [animation-duration:3s]" />
        </button>

      </div>
    </footer>
  );
}
