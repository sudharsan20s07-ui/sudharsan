import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Linkedin, Mail, MapPin, Sparkles, Terminal } from 'lucide-react';
import { portfolioOwner } from '../data';

export default function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const roles = [
    'AI & Data Science Student',
    'Aspiring AI Engineer',
    'Future Data Scientist',
    'Problem Solver'
  ];

  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseDuration = 1800;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = roles[roleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, typedText.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, typedText.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && typedText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-12 flex items-center justify-center bg-black overflow-hidden"
    >
      {/* Dynamic Grid Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.06)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40" />

      {/* Decorative Radial Lighting Blurs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8B8000]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content Side */}
        <div className="lg:col-span-7 text-left space-y-6">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] font-mono text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Welcome to My Portfolio</span>
          </motion.div>

          {/* Name Header */}
          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white"
            >
              Hi, I'm <span className="text-gradient-gold font-black">{portfolioOwner.name}</span>
            </motion.h1>

            {/* Typing Title */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-8 sm:h-10 flex items-center font-mono text-lg sm:text-xl md:text-2xl text-[#F5F5F5] font-medium"
            >
              <Terminal className="w-5 h-5 text-[#D4AF37] mr-2.5 shrink-0" />
              <span>{typedText}</span>
              <span className="w-1.5 h-6 bg-[#D4AF37] ml-1.5 animate-bounce" />
            </motion.div>
          </div>

          {/* Tagline & Focus Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-neutral-300 text-base sm:text-lg max-w-2xl font-light leading-relaxed"
          >
            "{portfolioOwner.tagline}"
            <span className="block mt-2 text-neutral-400 text-sm font-sans font-normal">
              Specializing in neural foundations, big data pipelines, and intelligent automation systems.
            </span>
          </motion.p>

          {/* Location Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center space-x-2.5 text-neutral-300 font-sans text-sm"
          >
            <div className="flex items-center justify-center w-6 h-6 rounded-md bg-neutral-900 border border-neutral-800">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <span className="font-medium">{portfolioOwner.location}</span>
            <span className="relative flex h-2.5 w-2.5 ml-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <button
              id="hero-view-resume-btn"
              onClick={onOpenResume}
              className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#8B8000] hover:from-[#FFE27A] hover:to-[#D4AF37] text-black font-bold shadow-lg shadow-[#D4AF37]/10 hover:shadow-[#D4AF37]/25 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>View Resume</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              id="hero-contact-btn"
              onClick={scrollToContact}
              className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white border border-neutral-800 hover:border-[#D4AF37]/35 font-semibold transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>Contact Me</span>
            </button>
            <button
              id="hero-download-btn"
              onClick={onOpenResume}
              className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-[#D4AF37]/10 hover:bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/20 hover:border-[#D4AF37]/30 font-medium transition-colors duration-300 cursor-pointer"
              title="Download Portfolio Resume"
            >
              <Download className="w-4 h-4" />
              <span className="text-sm">Resume PDF</span>
            </button>
          </motion.div>

          {/* Social Quick Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex items-center space-x-4 pt-4"
          >
            <span className="text-xs text-neutral-500 uppercase tracking-widest font-mono">Connect:</span>
            <a
              id="hero-linkedin-link"
              href={portfolioOwner.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-[#D4AF37] hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/5 transition-all duration-300"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              id="hero-email-link"
              href={`mailto:${portfolioOwner.email}`}
              className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-[#D4AF37] hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/5 transition-all duration-300"
              title="Send Direct Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Right Graphic/Avatar Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-5 flex justify-center items-center"
        >
          <div className="relative w-72 h-72 sm:w-85 sm:h-85 lg:w-96 lg:h-96">
            {/* Spinning ambient border rings */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#D4AF37] via-[#8B8000] to-[#FFE27A] opacity-20 blur-xl animate-pulse" />
            
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#D4AF37] to-[#8B8000] opacity-15 animate-spin [animation-duration:15s]" />

            {/* Inner Dashboard Glass Container */}
            <div className="absolute inset-0 rounded-3xl bg-neutral-950/95 border border-[#D4AF37]/20 flex flex-col justify-between p-6 overflow-hidden shadow-2xl shadow-black/80">
              
              {/* Terminal Style Header Accent */}
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3 font-mono text-xs text-neutral-500">
                <div className="flex items-center space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span>sudharsan_profile.jpg</span>
              </div>

              {/* Profile Image with subtle animations and glow */}
              <div className="flex-1 flex items-center justify-center my-4 relative">
                <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full overflow-hidden border border-neutral-800 shadow-lg shadow-black/40">
                  <img 
                    src="https://lwrmzeepwsinfnrpzfpr.supabase.co/storage/v1/object/sign/images/063779fc-0da4-4772-90bd-c8170155b04b.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jM2U1ZTg0YS00ZDRmLTRlMzMtOGU0OS0yOWUzYjk5MDlhMGIiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMvMDYzNzc5ZmMtMGRhNC00NzcyLTkwYmQtYzgxNzAxNTViMDRiLmpwZWciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzgyMjk2ODQ1LCJleHAiOjIwOTc2NTY4NDV9.2jjhhSRBXdtUISBUf6OWMT8M9eCUqLk7nB26tVK0hw4" 
                    alt="Sudharsan R" 
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/20 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Floating tags */}
                <div className="absolute top-2 left-2 px-2.5 py-1 rounded-lg bg-black/90 border border-[#D4AF37]/35 text-[10px] font-mono text-[#D4AF37] font-semibold shadow-md shadow-black/50 animate-bounce [animation-duration:4s]">
                  C & Python
                </div>
                <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-black/90 border border-[#D4AF37]/35 text-[10px] font-mono text-[#D4AF37] font-semibold shadow-md shadow-black/50 animate-bounce [animation-duration:3s]">
                  AI & DS Major
                </div>
              </div>

              {/* Console Output Footer Bar */}
              <div className="bg-black/80 rounded-xl p-3 border border-neutral-800/60 font-mono text-[10px] text-neutral-400 leading-normal space-y-1">
                <p className="text-neutral-500"># System diagnostic checklist</p>
                <div className="flex justify-between">
                  <span className="text-[#D4AF37]">● B.Tech Admission:</span>
                  <span>2024-2028</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#D4AF37]">● Core Tech stack:</span>
                  <span>Python, C, ML</span>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
