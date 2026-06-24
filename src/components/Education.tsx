import React from 'react';
import { motion } from 'motion/react';
import { Calendar, GraduationCap, MapPin, Award, CheckCircle } from 'lucide-react';
import { educationData } from '../data';

export default function Education() {
  return (
    <section id="education" className="py-20 bg-black relative overflow-hidden">
      {/* Dynamic Background Circle Deco */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-base font-mono text-[#D4AF37] font-semibold tracking-wider uppercase mb-2"
          >
            Academic Foundation
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-display font-extrabold text-white"
          >
            Education Timeline
          </motion.h3>
          <div className="w-16 h-1 bg-gradient-to-r from-[#D4AF37] to-[#8B8000] mx-auto mt-4 rounded-full" />
        </div>

        {/* Education Timeline Entry */}
        <div className="space-y-8">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative pl-8 sm:pl-10 before:absolute before:left-3 sm:before:left-4 before:top-4 before:bottom-0 before:w-0.5 before:bg-gradient-to-b before:from-[#D4AF37] before:to-transparent last:before:hidden"
            >
              {/* Timeline dot icon */}
              <div className="absolute left-0 top-1.5 w-7.5 h-7.5 sm:w-8.5 sm:h-8.5 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8B8000] flex items-center justify-center text-black shadow-lg shadow-[#D4AF37]/15">
                <GraduationCap className="w-4 h-4" />
              </div>

              {/* Education Main Card */}
              <div className="glass-panel p-6 sm:p-8 rounded-2xl hover:border-[#D4AF37]/25 transition-all duration-300 shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#D4AF37]/5 rounded-bl-full pointer-events-none group-hover:scale-105 transition-transform duration-500" />

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                  <div>
                    <h4 className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors">
                      {edu.college}
                    </h4>
                    <p className="text-neutral-300 font-medium text-sm sm:text-base mt-1 flex items-center gap-1.5">
                      <span className="text-[#D4AF37] font-semibold">{edu.degree}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:self-start">
                    <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 font-mono text-xs text-[#D4AF37] font-semibold shadow-inner">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{edu.duration}</span>
                    </span>
                    <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-400">
                      <MapPin className="w-3 h-3 text-neutral-500" />
                      <span>{edu.location}</span>
                    </span>
                  </div>
                </div>

                <p className="text-neutral-400 text-sm leading-relaxed font-light mb-6">
                  {edu.details}
                </p>

                {/* Key Course Areas / Focus Points */}
                <div className="border-t border-neutral-800/80 pt-5">
                  <h5 className="text-xs font-mono text-neutral-500 uppercase tracking-widest mb-3 font-semibold">
                    Core Coursework Foundations
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'Mathematics & Discrete Structures',
                      'Introduction to Python Computing',
                      'Foundations of Machine Learning',
                      'Database Systems & Big Data',
                      'Algorithms & Problem Solving'
                    ].map((course, cIdx) => (
                      <div key={cIdx} className="flex items-center space-x-2.5 text-xs text-neutral-300">
                        <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span className="font-light">{course}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
