import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, FolderKanban, Award, Trophy, Code2, User, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { projectsData, certificationsData, achievementsData, skillsData, portfolioOwner } from '../data';

interface SearchPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Project' | 'Certification' | 'Achievement' | 'Skill' | 'Contact';
  sectionId: string;
  snippet?: string;
  tags?: string[];
}

export default function SearchPalette({ isOpen, onClose }: SearchPaletteProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchItem[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Build searchable index from dynamic data source
  const searchableIndex: SearchItem[] = [
    // Projects
    ...projectsData.map((p) => ({
      id: p.id,
      title: p.title,
      subtitle: p.category === 'ai' ? 'Artificial Intelligence Project' : p.category === 'ds' ? 'Data Science Project' : 'Python Project',
      category: 'Project' as const,
      sectionId: 'projects',
      snippet: p.description,
      tags: p.tags,
    })),
    // Certifications
    ...certificationsData.map((c) => ({
      id: c.id,
      title: c.title,
      subtitle: `Issued by ${c.issuer}`,
      category: 'Certification' as const,
      sectionId: 'certifications',
      snippet: `Skills learned: ${c.skillsLearned.join(', ')}`,
      tags: c.skillsLearned,
    })),
    // Achievements
    ...achievementsData.map((a) => ({
      id: a.id,
      title: a.title,
      subtitle: `${a.event} - Organized by ${a.organizer}`,
      category: 'Achievement' as const,
      sectionId: 'achievements',
      snippet: a.description,
      tags: [a.date, a.awardType],
    })),
    // Skills
    ...skillsData.programming.map((s) => ({
      id: `skill-prog-${s.name}`,
      title: s.name,
      subtitle: 'Programming Language Skill',
      category: 'Skill' as const,
      sectionId: 'skills',
      snippet: `Proficiency level: ${s.level}%`,
      tags: ['programming', 'coding'],
    })),
    ...skillsData.technical.map((s) => ({
      id: `skill-tech-${s.name}`,
      title: s.name,
      subtitle: 'Core Technical Skill',
      category: 'Skill' as const,
      sectionId: 'skills',
      snippet: `Proficiency level: ${s.level}%`,
      tags: ['technical', 'AI', 'DS'],
    })),
    ...skillsData.tools.map((s) => ({
      id: `skill-tool-${s.name}`,
      title: s.name,
      subtitle: 'Software Tool / Environment',
      category: 'Skill' as const,
      sectionId: 'skills',
      snippet: `Expertise level: ${s.level}%`,
      tags: ['tools', 'ide', 'design'],
    })),
    // Contact Info
    {
      id: 'contact-email',
      title: 'Email Address',
      subtitle: portfolioOwner.email,
      category: 'Contact' as const,
      sectionId: 'contact',
      snippet: 'Official College Email of Sudharsan R',
      tags: ['contact', 'email', 'message'],
    },
    {
      id: 'contact-phone',
      title: 'Phone Number',
      subtitle: portfolioOwner.phone,
      category: 'Contact' as const,
      sectionId: 'contact',
      snippet: 'Official mobile calling and chat contact details',
      tags: ['contact', 'phone', 'call', 'whatsapp'],
    },
    {
      id: 'contact-location',
      title: 'Location / Address',
      subtitle: portfolioOwner.location,
      category: 'Contact' as const,
      sectionId: 'about',
      snippet: 'Current residence in Tamil Nadu, India',
      tags: ['location', 'salem', 'india', 'residence'],
    }
  ];

  // Live filtering of index based on query
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const cleanQuery = query.toLowerCase().trim();
    const filtered = searchableIndex.filter((item) => {
      const matchTitle = item.title.toLowerCase().includes(cleanQuery);
      const matchSubtitle = item.subtitle.toLowerCase().includes(cleanQuery);
      const matchSnippet = item.snippet?.toLowerCase().includes(cleanQuery) || false;
      const matchTags = item.tags?.some((tag) => tag.toLowerCase().includes(cleanQuery)) || false;
      const matchCategory = item.category.toLowerCase().includes(cleanQuery);

      return matchTitle || matchSubtitle || matchSnippet || matchTags || matchCategory;
    });

    setResults(filtered);
  }, [query]);

  // Handle hotkey triggering (Ctrl+K or Cmd+K)
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Action on item selection: Smooth scroll to element and highlight
  const handleItemSelect = (sectionId: string, itemId: string) => {
    onClose();
    setQuery('');

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // Highlight the specific item if possible
      setTimeout(() => {
        let elementToHighlight: HTMLElement | null = null;
        
        if (itemId.startsWith('project-')) {
          elementToHighlight = document.getElementById(`project-${itemId.replace('project-', '')}-details-btn`)?.closest('.glass-panel') as HTMLElement;
        } else if (itemId.startsWith('cert-')) {
          // Find certification card
          elementToHighlight = document.getElementById(itemId) || null;
        } else if (itemId.startsWith('ach-')) {
          // Find achievement card or area
          elementToHighlight = document.getElementById(itemId) || null;
        } else if (itemId.startsWith('skill-')) {
          elementToHighlight = document.getElementById('skills-panel-root') || null;
        } else if (itemId.startsWith('contact-')) {
          elementToHighlight = document.getElementById(`contact-${itemId.replace('contact-', '')}-card`) || null;
        }

        if (elementToHighlight) {
          elementToHighlight.classList.add('ring-4', 'ring-[#D4AF37]/50', 'scale-[1.02]');
          setTimeout(() => {
            elementToHighlight?.classList.remove('ring-4', 'ring-[#D4AF37]/50', 'scale-[1.02]');
          }, 2500);
        }
      }, 800);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Project':
        return <FolderKanban className="w-4 h-4 text-[#D4AF37]" />;
      case 'Certification':
        return <Award className="w-4 h-4 text-[#8B8000]" />;
      case 'Achievement':
        return <Trophy className="w-4 h-4 text-[#FFE27A]" />;
      case 'Skill':
        return <Code2 className="w-4 h-4 text-[#D4AF37]" />;
      case 'Contact':
        return <User className="w-4 h-4 text-neutral-400" />;
      default:
        return <Search className="w-4 h-4 text-neutral-500" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-start justify-center pt-[10vh] px-4 md:px-0">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            onClick={onClose}
          />

          {/* Palette Outer Box */}
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl bg-neutral-950 border border-neutral-800 rounded-2xl shadow-2xl shadow-black overflow-hidden flex flex-col max-h-[70vh]"
          >
            {/* Input Bar */}
            <div className="flex items-center px-4 py-4 border-b border-neutral-800 shrink-0">
              <Search className="w-5 h-5 text-neutral-500 mr-3" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, skills, certifications, contact info..."
                className="flex-1 bg-transparent text-sm text-white focus:outline-none placeholder-neutral-500 w-full"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="p-1 rounded-md hover:bg-neutral-900 text-neutral-500 hover:text-white transition-colors cursor-pointer mr-2"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-neutral-900 text-[10px] font-mono text-neutral-500 border border-neutral-800 uppercase tracking-wider shrink-0">
                ESC
              </span>
            </div>

            {/* Results Scroll Area */}
            <div className="overflow-y-auto p-4 flex-1 divide-y divide-neutral-900">
              {!query && (
                <div className="py-8 text-center text-neutral-500 space-y-2">
                  <p className="text-sm">What are you looking for?</p>
                  <p className="text-xs font-mono max-w-sm mx-auto">
                    Type keywords like <span className="text-[#D4AF37]">"python"</span>, <span className="text-[#D4AF37]">"AI"</span>, <span className="text-[#D4AF37]">"grade predictor"</span>, <span className="text-[#D4AF37]">"hackathon"</span>, or <span className="text-[#D4AF37]">"email"</span>.
                  </p>
                </div>
              )}

              {query && results.length === 0 && (
                <div className="py-12 text-center text-neutral-500">
                  <p className="text-sm font-light">No matches found for "{query}"</p>
                  <p className="text-xs font-mono mt-1 text-neutral-600">Try refining your keyword or phrase.</p>
                </div>
              )}

              {results.length > 0 && (
                <div className="space-y-1 pt-1">
                  <p className="text-[10px] font-mono text-neutral-500 font-semibold uppercase tracking-wider px-2 pb-2">
                    Search Results ({results.length})
                  </p>
                  
                  {results.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleItemSelect(item.sectionId, item.id)}
                      className="w-full text-left p-3 rounded-xl hover:bg-neutral-900/60 border border-transparent hover:border-neutral-800 transition-all flex items-start gap-3 group. cursor-pointer"
                    >
                      <div className="p-2 rounded-lg bg-black border border-neutral-800 shrink-0 mt-0.5">
                        {getCategoryIcon(item.category)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="block font-semibold text-sm text-white group-hover:text-[#D4AF37] transition-colors truncate">
                            {item.title}
                          </span>
                          <span className="shrink-0 text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-[#FFE27A]">
                            {item.category}
                          </span>
                        </div>
                        <span className="block text-xs text-[#D4AF37] font-mono font-medium mt-0.5">
                          {item.subtitle}
                        </span>
                        {item.snippet && (
                          <p className="text-neutral-400 text-xs mt-1 font-light line-clamp-1">
                            {item.snippet}
                          </p>
                        )}
                        {item.tags && item.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {item.tags.slice(0, 4).map((tag, idx) => (
                              <span key={idx} className="text-[9px] font-mono bg-neutral-900 text-neutral-500 px-1 py-0.2 rounded">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="p-1 rounded bg-neutral-900/40 border border-neutral-850 self-center text-neutral-600 group-hover:text-[#D4AF37] transition-colors shrink-0">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sticky Footnote */}
            <div className="p-3 bg-neutral-950 border-t border-neutral-800/80 text-[10px] font-mono text-neutral-500 flex justify-between items-center shrink-0 px-4">
              <span>Sudharsan R Portfolio Search Engine</span>
              <span>Instant Local Query System</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
