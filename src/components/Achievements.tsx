import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Calendar, Sparkles, Building2, Star, Quote } from 'lucide-react';
import { achievementsData } from '../data';

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 bg-black relative overflow-hidden">
      {/* Decorative top lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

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
            My Success Markers
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-display font-extrabold text-white"
          >
            Achievements & Symposia
          </motion.h3>
          <div className="w-16 h-1 bg-gradient-to-r from-[#D4AF37] to-[#8B8000] mx-auto mt-4 rounded-full" />
        </div>

        {/* Achievements Card Deck */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievementsData.map((ach, idx) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-neutral-800 shadow-xl flex flex-col justify-between hover:border-[#D4AF37]/25 group relative overflow-hidden"
            >
              {/* Card Corner Deco */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#D4AF37]/5 to-transparent pointer-events-none" />

              <div className="space-y-4">
                {/* Header Row */}
                <div className="flex items-center justify-between">
                  {/* Status Indicator */}
                  <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${
                    ach.awardType === 'first'
                      ? 'bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/25'
                      : ach.awardType === 'runner-up'
                      ? 'bg-neutral-300/15 text-neutral-300 border border-neutral-300/20'
                      : 'bg-[#8B8000]/15 text-[#FFE27A] border border-[#8B8000]/20'
                  }`}>
                    <Trophy className="w-3 h-3" />
                    <span>
                      {ach.awardType === 'first' ? '1st Place Winner' : ach.awardType === 'runner-up' ? 'Runner Up' : 'Technical Participant'}
                    </span>
                  </span>

                  <span className="text-[10px] font-mono text-neutral-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{ach.date}</span>
                  </span>
                </div>

                {/* Event Name */}
                <div className="space-y-1">
                  <span className="block text-xs font-mono font-semibold text-neutral-500 flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-neutral-600" />
                    <span>{ach.organizer}</span>
                  </span>
                  <h4 className="text-lg font-display font-extrabold text-white group-hover:text-[#D4AF37] transition-colors">
                    {ach.title}
                  </h4>
                  <p className="text-xs text-[#D4AF37] font-medium italic">
                    {ach.event}
                  </p>
                </div>

                {/* Description Text */}
                <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-light">
                  {ach.description}
                </p>
              </div>

              {/* Bottom Quote Accent */}
              <div className="pt-6 border-t border-neutral-800 mt-6 flex items-center justify-between text-neutral-500 group-hover:text-neutral-400 transition-colors">
                <span className="text-[10px] font-mono uppercase tracking-widest font-semibold">
                  Academic Record
                </span>
                <Quote className="w-4 h-4 opacity-25" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
