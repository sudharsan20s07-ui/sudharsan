import React from 'react';
import { motion } from 'motion/react';
import { 
  FileCode2, 
  Binary, 
  BrainCircuit, 
  Database, 
  Lightbulb, 
  Code2, 
  AppWindow, 
  Palette,
  CheckCircle2
} from 'lucide-react';
import { skillsData } from '../data';

// Map icon strings to Lucide components
const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'FileCode2':
      return <FileCode2 className="w-5 h-5 text-[#D4AF37]" />;
    case 'Binary':
      return <Binary className="w-5 h-5 text-[#8B8000]" />;
    case 'BrainCircuit':
      return <BrainCircuit className="w-5 h-5 text-[#D4AF37]" />;
    case 'Database':
      return <Database className="w-5 h-5 text-[#8B8000]" />;
    case 'Lightbulb':
      return <Lightbulb className="w-5 h-5 text-[#D4AF37]" />;
    case 'Code2':
      return <Code2 className="w-5 h-5 text-[#8B8000]" />;
    case 'AppWindow':
      return <AppWindow className="w-5 h-5 text-[#D4AF37]" />;
    case 'Palette':
      return <Palette className="w-5 h-5 text-[#D4AF37]" />;
    default:
      return <Code2 className="w-5 h-5 text-neutral-400" />;
  }
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-black relative overflow-hidden">
      {/* Background ambient lighting blur */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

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
            Technical Stack
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-display font-extrabold text-white"
          >
            My Expertise & Tools
          </motion.h3>
          <div className="w-16 h-1 bg-gradient-to-r from-[#D4AF37] to-[#8B8000] mx-auto mt-4 rounded-full" />
        </div>

        {/* Skill Grids container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Column 1: Programming Languages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-panel p-6 rounded-2xl border border-neutral-800 shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-3 mb-6 border-b border-neutral-800/85 pb-4">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/20">
                  <Binary className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-base">Programming</h4>
                  <p className="text-xs text-neutral-500 font-mono">Foundations of Logic</p>
                </div>
              </div>

              <div className="space-y-6">
                {skillsData.programming.map((skill, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {getIconComponent(skill.icon)}
                        <span className="text-sm font-semibold text-neutral-200">{skill.name}</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#D4AF37]">{skill.level}%</span>
                    </div>
                    {/* Progress Track */}
                    <div className="h-2 w-full bg-neutral-900 rounded-full overflow-hidden border border-neutral-800/50">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-[#D4AF37] to-[#8B8000]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-neutral-800/85 flex items-center space-x-2 text-xs text-neutral-500">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
              <span>C & Python standard logic compiler expertise</span>
            </div>
          </motion.div>

          {/* Column 2: Technical Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel p-6 rounded-2xl border border-neutral-800 shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-3 mb-6 border-b border-neutral-800/85 pb-4">
                <div className="w-10 h-10 rounded-xl bg-[#8B8000]/10 flex items-center justify-center border border-[#8B8000]/20">
                  <BrainCircuit className="w-5 h-5 text-[#8B8000]" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-base">Core AI & DS</h4>
                  <p className="text-xs text-neutral-500 font-mono">Statistical Intelligence</p>
                </div>
              </div>

              <div className="space-y-6">
                {skillsData.technical.map((skill, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {getIconComponent(skill.icon)}
                        <span className="text-sm font-semibold text-neutral-200">{skill.name}</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#D4AF37]">{skill.level}%</span>
                    </div>
                    {/* Progress Track */}
                    <div className="h-2 w-full bg-neutral-900 rounded-full overflow-hidden border border-neutral-800/50">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-[#8B8000] to-[#D4AF37]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-neutral-800/85 flex items-center space-x-2 text-xs text-neutral-500">
              <CheckCircle2 className="w-4 h-4 text-[#8B8000]" />
              <span>Algorithmic foundations and mathematical frameworks</span>
            </div>
          </motion.div>

          {/* Column 3: Productivity Tools */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel p-6 rounded-2xl border border-neutral-800 shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-3 mb-6 border-b border-neutral-800/85 pb-4">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/20">
                  <Palette className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-base">Tools & Suite</h4>
                  <p className="text-xs text-neutral-500 font-mono">Productivity Environment</p>
                </div>
              </div>

              <div className="space-y-6">
                {skillsData.tools.map((skill, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {getIconComponent(skill.icon)}
                        <span className="text-sm font-semibold text-neutral-200">{skill.name}</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#D4AF37]">{skill.level}%</span>
                    </div>
                    {/* Progress Track */}
                    <div className="h-2 w-full bg-neutral-900 rounded-full overflow-hidden border border-neutral-800/50">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-[#D4AF37] to-[#FFE27A]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-neutral-800/85 flex items-center space-x-2 text-xs text-neutral-500">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
              <span>Designing visuals and operating code workspaces</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
