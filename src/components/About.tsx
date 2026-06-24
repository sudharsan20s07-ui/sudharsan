import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, MapPin, Mail, Phone, Code2, BrainCircuit, Heart, Search } from 'lucide-react';
import { portfolioOwner } from '../data';

export default function About() {
  const highlights = [
    {
      icon: <GraduationCap className="w-5 h-5 text-[#D4AF37]" />,
      label: 'Institution',
      value: 'AVS Engineering College',
      subValue: 'B.Tech AI & DS'
    },
    {
      icon: <MapPin className="w-5 h-5 text-[#8B8000]" />,
      label: 'Location',
      value: 'Salem, Tamil Nadu, India',
      subValue: 'Resident'
    },
    {
      icon: <Mail className="w-5 h-5 text-[#D4AF37]" />,
      label: 'Email Address',
      value: 'sudharsan.ad24@avsenggcollege.ac.in',
      subValue: 'Primary Contact'
    },
    {
      icon: <Phone className="w-5 h-5 text-[#8B8000]" />,
      label: 'Mobile No',
      value: '+91 9123596053',
      subValue: 'Call / WhatsApp'
    }
  ];

  return (
    <section id="about" className="py-20 bg-black relative overflow-hidden">
      {/* Decorative background blurs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-base font-mono text-[#D4AF37] font-semibold tracking-wider uppercase mb-2"
          >
            About Me
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-display font-extrabold text-white"
          >
            My Mission & Background
          </motion.h3>
          <div className="w-16 h-1 bg-gradient-to-r from-[#D4AF37] to-[#8B8000] mx-auto mt-4 rounded-full" />
        </div>

        {/* Core Profile Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Description and Bio Block */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-panel p-8 rounded-2xl border border-neutral-850 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-bl-full pointer-events-none" />
              
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-2xl overflow-hidden border border-neutral-800 shrink-0 shadow-lg shadow-black/40">
                  <img 
                    src="https://lwrmzeepwsinfnrpzfpr.supabase.co/storage/v1/object/sign/images/063779fc-0da4-4772-90bd-c8170155b04b.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jM2U1ZTg0YS00ZDRmLTRlMzMtOGU0OS0yOWUzYjk5MDlhMGIiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMvMDYzNzc5ZmMtMGRhNC00NzcyLTkwYmQtYzgxNzAxNTViMDRiLmpwZWciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzgyMjk2ODQ1LCJleHAiOjIwOTc2NTY4NDV9.2jjhhSRBXdtUISBUf6OWMT8M9eCUqLk7nB26tVK0hw4" 
                    alt="Sudharsan R" 
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 space-y-4">
                  <h4 className="text-xl font-display font-bold text-white flex items-center space-x-2">
                    <Code2 className="w-5 h-5 text-[#D4AF37]" />
                    <span>Student & Developer Profile</span>
                  </h4>
                  
                  {/* Bio block EXACTLY matching user guidelines */}
                  <p className="text-neutral-300 text-base leading-relaxed font-light">
                    {portfolioOwner.bio}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-neutral-800 flex flex-wrap gap-4">
                <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-400">
                  <BrainCircuit className="w-4 h-4 text-[#D4AF37]" />
                  <span>Artificial Intelligence Major</span>
                </div>
                <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-400">
                  <Heart className="w-4 h-4 text-[#D4AF37] animate-pulse" />
                  <span>Technology Exploration</span>
                </div>
                <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-400">
                  <Search className="w-4 h-4 text-[#8B8000]" />
                  <span>Problem Solver</span>
                </div>
              </div>
            </div>

            {/* Extra callout for college foundation */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-neutral-900 to-black border border-neutral-800 flex items-start space-x-4">
              <div className="p-3 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h5 className="font-display font-semibold text-white text-sm">AVS Engineering College</h5>
                <p className="text-neutral-400 text-xs mt-1">
                  Enrolled in B.Tech, specialized in AI and Data Science. The curriculum provides a strong technical framework combining mathematics, statistic analytics, and computer coding paradigms.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Highlights & Detail Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, idx) => (
              <div
                key={idx}
                id={`about-highlight-${idx}`}
                className="p-5 rounded-2xl bg-neutral-900/40 hover:bg-neutral-900/70 border border-neutral-800/80 hover:border-[#D4AF37]/35 transition-all duration-300 group shadow-md"
              >
                <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center border border-neutral-800 group-hover:scale-105 group-hover:border-neutral-700 transition-all duration-300 mb-4">
                  {item.icon}
                </div>
                <span className="block text-xs font-mono text-neutral-500 uppercase tracking-wider">
                  {item.label}
                </span>
                <span className="block text-sm font-semibold text-white mt-1 group-hover:text-[#D4AF37] transition-colors break-words">
                  {item.value}
                </span>
                <span className="block text-xs text-neutral-400 mt-0.5">
                  {item.subValue}
                </span>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
