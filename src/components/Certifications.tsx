import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Calendar, Award, Sparkles, CheckSquare, PlusCircle } from 'lucide-react';
import { certificationsData } from '../data';

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 bg-black relative overflow-hidden">
      {/* Decorative gradient lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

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
            Learning Milestones
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-display font-extrabold text-white"
          >
            Certifications & Training
          </motion.h3>
          <div className="w-16 h-1 bg-gradient-to-r from-[#D4AF37] to-[#8B8000] mx-auto mt-4 rounded-full" />
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-6 rounded-2xl border border-neutral-800 shadow-lg flex flex-col justify-between hover:border-[#D4AF37]/25 group relative"
            >
              <div className="space-y-4">
                {/* Header Tag */}
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider ${
                    idx === 0 
                      ? 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20' 
                      : 'bg-[#8B8000]/10 text-[#FFE27A] border border-[#8B8000]/20'
                  }`}>
                    {idx === 0 ? 'In Progress' : 'Future Target'}
                  </span>
                  <div className="p-2 rounded-lg bg-black border border-neutral-800 text-neutral-500 group-hover:text-[#D4AF37] transition-colors">
                    <Award className="w-4 h-4" />
                  </div>
                </div>

                {/* Title & Issuer */}
                <div className="space-y-1">
                  <h4 className="text-base sm:text-lg font-display font-extrabold text-white group-hover:text-[#D4AF37] transition-colors">
                    {cert.title}
                  </h4>
                  <p className="text-xs sm:text-sm font-mono text-neutral-400">
                    {cert.issuer}
                  </p>
                </div>

                {/* Target Date */}
                <div className="flex items-center space-x-2 text-xs text-neutral-500">
                  <Calendar className="w-4 h-4 text-neutral-600" />
                  <span>Timeline: {cert.date}</span>
                </div>

                {/* Skills Bulleted */}
                <div className="pt-3 border-t border-neutral-850 space-y-2">
                  <h5 className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-wider">
                    Core Learning Curriculum
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skillsLearned.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded bg-black border border-neutral-800 text-[10px] font-sans text-neutral-400 flex items-center space-x-1"
                      >
                        <CheckSquare className="w-2.5 h-2.5 text-[#D4AF37]" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dynamic decorative backdrop shape */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}

          {/* Special Add Certification Placeholder Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="border border-dashed border-neutral-800 hover:border-[#D4AF37]/30 bg-neutral-950/20 p-6 rounded-2xl flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-slate-900/10 transition-all duration-300 min-h-[280px]"
          >
            <div className="w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center border border-neutral-800 text-neutral-500 group-hover:scale-105 group-hover:text-[#D4AF37] group-hover:border-[#D4AF37]/20 transition-all duration-300 mb-4 shadow-inner">
              <PlusCircle className="w-6 h-6" />
            </div>
            <h4 className="font-display font-bold text-neutral-300 text-sm group-hover:text-white transition-colors">
              Add Academic Milestone
            </h4>
            <p className="text-neutral-500 text-xs mt-1.5 max-w-xs leading-relaxed font-light">
              This section is optimized for future update cards once external coursework or university credentials are officially acquired.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
