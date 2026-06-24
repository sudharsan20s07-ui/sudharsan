import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ExternalLink, Code2, Layers, FolderGit2, X, Star } from 'lucide-react';
import { projectsData } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'ai' | 'ds' | 'python'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = projectsData.filter((proj) => {
    if (filter === 'all') return true;
    return proj.category === filter;
  });

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'ai', label: 'Artificial Intelligence' },
    { id: 'ds', label: 'Data Science' },
    { id: 'python', label: 'Python Programming' }
  ] as const;

  return (
    <section id="projects" className="py-20 bg-black relative overflow-hidden">
      {/* Decorative background grid blur */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-base font-mono text-[#D4AF37] font-semibold tracking-wider uppercase mb-2"
          >
            My Works
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-display font-extrabold text-white"
          >
            Featured Projects
          </motion.h3>
          <div className="w-16 h-1 bg-gradient-to-r from-[#D4AF37] to-[#8B8000] mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`filter-tab-${cat.id}`}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                filter === cat.id
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#8B8000] text-black shadow-lg shadow-[#D4AF37]/15'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 border border-neutral-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid with Entry Animations */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-panel rounded-2xl border border-neutral-800 overflow-hidden shadow-xl hover:border-[#D4AF37]/25 group flex flex-col justify-between"
              >
                {/* Image Showcase Wrapper */}
                <div className="relative h-48 overflow-hidden bg-neutral-900 border-b border-neutral-800/80">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Category overlay label */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/90 border border-neutral-850 text-[10px] font-mono font-bold text-[#D4AF37] uppercase tracking-wider shadow-md">
                    {proj.category === 'ai' ? 'AI Model' : proj.category === 'ds' ? 'Data Analytics' : 'Python Standard'}
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h4 className="text-lg font-display font-extrabold text-white group-hover:text-[#D4AF37] transition-colors">
                      {proj.title}
                    </h4>
                    <p className="text-neutral-400 text-xs sm:text-sm font-light leading-relaxed line-clamp-3">
                      {proj.description}
                    </p>
                    
                    {/* Tags List */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {proj.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded bg-neutral-900 text-[10px] font-mono text-[#FFE27A] border border-neutral-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between border-t border-neutral-800 mt-6 pt-4">
                    <button
                      id={`project-${proj.id}-details-btn`}
                      onClick={() => setSelectedProject(proj)}
                      className="text-xs font-semibold text-[#D4AF37] hover:text-[#FFE27A] flex items-center space-x-1.5 focus:outline-none cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Details & Scope</span>
                    </button>

                    <a
                      id={`project-${proj.id}-github-link`}
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-800 hover:border-neutral-700 transition-colors"
                      title="View GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Zero state container */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-neutral-900/10 border border-neutral-800 rounded-3xl">
            <FolderGit2 className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
            <p className="text-neutral-400 font-sans">No projects found in this category.</p>
          </div>
        )}
      </div>

      {/* Detailed Project Information Drawer Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl shadow-black z-10 flex flex-col max-h-[90vh]"
            >
              {/* Header Image */}
              <div className="relative h-56 bg-black shrink-0">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent" />
                
                {/* Close Button */}
                <button
                  id="project-detail-close-btn"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-black/80 border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="absolute bottom-4 left-6 right-6">
                  <span className="px-2 py-0.5 rounded bg-[#D4AF37]/10 text-[9px] font-mono text-[#D4AF37] border border-[#D4AF37]/20 uppercase tracking-widest font-semibold">
                    {selectedProject.category} Project
                  </span>
                  <h3 className="text-xl sm:text-2xl font-display font-black text-white mt-2">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Body Content (Scrollable) */}
              <div className="p-6 overflow-y-auto space-y-6 flex-1">
                {/* Long description */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
                    Project Overview
                  </h4>
                  <p className="text-neutral-300 text-sm leading-relaxed font-light">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Features List */}
                {selectedProject.features && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
                      Key Technical Features
                    </h4>
                    <div className="space-y-2">
                      {selectedProject.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start space-x-2.5 text-xs text-neutral-400">
                          <Star className="w-3.5 h-3.5 text-[#D4AF37] mt-0.5 shrink-0" />
                          <span className="leading-relaxed">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tech Stack Tags */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
                    Technologies Utilized
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded bg-black text-xs font-mono text-[#D4AF37] border border-neutral-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-4 bg-black border-t border-neutral-800 flex justify-end items-center space-x-3 shrink-0">
                <button
                  id="project-detail-dismiss-btn"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </button>
                <a
                  id="project-detail-github-link"
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#8B8000] text-black text-xs font-bold shadow-md shadow-[#D4AF37]/10"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>View Code Repository</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
