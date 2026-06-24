import React from 'react';
import { motion } from 'motion/react';
import { 
  Languages, 
  Sparkles, 
  Code2, 
  Brain, 
  Database, 
  Terminal,
  Globe2,
  BookmarkCheck
} from 'lucide-react';
import { languagesData, interestsData } from '../data';

// Map interest icons to Lucide components
const getInterestIcon = (iconName: string) => {
  switch (iconName) {
    case 'Terminal':
      return <Terminal className="w-5 h-5 text-[#D4AF37]" />;
    case 'Brain':
      return <Brain className="w-5 h-5 text-[#8B8000]" />;
    case 'Database':
      return <Database className="w-5 h-5 text-[#D4AF37]" />;
    case 'Sparkles':
      return <Sparkles className="w-5 h-5 text-[#FFE27A]" />;
    default:
      return <BookmarkCheck className="w-5 h-5 text-neutral-400" />;
  }
};

export default function PersonalInsights() {
  return (
    <section id="insights" className="py-20 bg-black relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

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
            Personal Core
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-display font-extrabold text-white"
          >
            Languages & Interests
          </motion.h3>
          <div className="w-16 h-1 bg-gradient-to-r from-[#D4AF37] to-[#8B8000] mx-auto mt-4 rounded-full" />
        </div>

        {/* Outer Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Languages (Col Span 5) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-2xl border border-neutral-800 shadow-xl flex flex-col justify-between min-h-[360px]"
          >
            <div>
              <div className="flex items-center space-x-3 mb-6 border-b border-neutral-850 pb-4">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/20 text-[#D4AF37]">
                  <Globe2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-base">Languages</h4>
                  <p className="text-xs text-neutral-500 font-mono">Linguistic Skills</p>
                </div>
              </div>

              <div className="space-y-6">
                {languagesData.map((lang, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between items-baseline">
                      <span className="text-sm font-bold text-slate-100">{lang.name}</span>
                      <span className="text-xs font-mono text-[#D4AF37] font-semibold">{lang.label}</span>
                    </div>

                    {/* Progress Track */}
                    <div className="h-2 w-full bg-black rounded-full overflow-hidden border border-neutral-800">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-[#D4AF37] to-[#8B8000] rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-neutral-500 font-mono mt-8 leading-relaxed">
              * Fully bilingual environment. Possesses excellent communication abilities in scientific, technical, and cooperative settings.
            </p>
          </motion.div>

          {/* Right Column: Interests & Passions (Col Span 7) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {interestsData.map((item, idx) => (
                <div
                  key={idx}
                  id={`interest-card-${idx}`}
                  className="p-6 rounded-2xl bg-neutral-900/40 hover:bg-neutral-900/80 border border-neutral-850 hover:border-[#D4AF37]/25 transition-all duration-300 group shadow-md flex flex-col justify-between min-h-[160px]"
                >
                  <div className="w-10 h-10 rounded-xl bg-black border border-neutral-800 flex items-center justify-center group-hover:scale-105 group-hover:border-neutral-700 transition-all duration-300">
                    {getInterestIcon(item.icon)}
                  </div>
                  <div className="mt-4">
                    <h5 className="font-display font-extrabold text-slate-100 group-hover:text-[#D4AF37] transition-colors text-sm sm:text-base leading-tight">
                      {item.name}
                    </h5>
                    <p className="text-xs text-neutral-500 mt-1 font-mono">
                      Research Area
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
