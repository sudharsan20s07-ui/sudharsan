import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Sparkles, Brain, ArrowUpRight, Check, SendHorizontal } from 'lucide-react';
import { portfolioOwner, projectsData, educationData, skillsData, achievementsData, certificationsData } from '../data';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  action?: {
    label: string;
    sectionId: string;
    itemId?: string;
  };
}

export default function TextBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Hello! I am **SudharBot v1.0**, Sudharsan's custom-engineered AI portfolio assistant. 🤖✨\n\nAsk me anything about his qualifications, coding skills, projects, certifications, or official contact channels!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat body
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  // Suggested inquiries
  const suggestions = [
    { label: 'Who is Sudharsan?', query: 'Tell me about Sudharsan profile and bio' },
    { label: 'Show Projects', query: 'What projects has he built?' },
    { label: 'Check Skills', query: 'What are his coding skills?' },
    { label: 'View Accomplishments', query: 'What awards and achievements did he win?' },
    { label: 'Get Contact Details', query: 'How can I contact or hire him?' }
  ];

  // NLP Semantic matching function
  const matchQuery = (query: string): { response: string; action?: { label: string; sectionId: string; itemId?: string } } => {
    const q = query.toLowerCase().trim();

    // 1. Bio
    if (q.includes('who') || q.includes('bio') || q.includes('profile') || q.includes('about') || q.includes('background') || q.includes('sudharsan')) {
      if (!q.includes('project') && !q.includes('skill') && !q.includes('contact') && !q.includes('achievement')) {
        return {
          response: `**Sudharsan R** is an ambitious B.Tech student specializing in **Artificial Intelligence and Data Science** at AVS Engineering College (Class of 2024–2028).\n\nHe is incredibly passionate about: \n• Artificial Intelligence Models\n• Data Science workflows & analytics\n• Modern Software Development\n\nHe lives in **Salem, Tamil Nadu, India**, and strives to transform raw data into intelligent software systems!`,
          action: { label: 'Explore About Section', sectionId: 'about' }
        };
      }
    }

    // 2. Projects
    if (q.includes('project') || q.includes('built') || q.includes('works') || q.includes('code') || q.includes('app') || q.includes('github')) {
      if (q.includes('grade') || q.includes('student') || q.includes('predictor')) {
        return {
          response: `The **AI Student Grade Predictor** is an ML-driven model analyzing study schedules, attendance, and previous scores to forecast end-term performance.\n\n• **Core Stack**: Python, Streamlit, Scikit-Learn, Pandas.\n• **Main Goal**: Help struggling pupils with prescriptive, actionable suggestions.`,
          action: { label: 'Focus Grade Predictor', sectionId: 'projects', itemId: 'project-1' }
        };
      }
      if (q.includes('traffic') || q.includes('salem') || q.includes('congestion') || q.includes('pattern')) {
        return {
          response: `The **Salem Traffic Pattern Analytics** project performs spatial/temporal study on traffic peaks in Salem, highlighting congestion bottlenecks using mapping heatmaps.\n\n• **Core Stack**: Python, Pandas, Matplotlib, Seaborn, Folium.\n• **Goal**: Provide data-driven urban planning recommendations.`,
          action: { label: 'Focus Traffic Analytics', sectionId: 'projects', itemId: 'project-2' }
        };
      }
      if (q.includes('crop') || q.includes('agriculture') || q.includes('advisory') || q.includes('soil')) {
        return {
          response: `The **Automated Crop Advisory System** recommends appropriate south Indian crops by evaluating key N, P, K soil metrics and pH parameters.\n\n• **Core Stack**: Python, Tkinter GUI, CSV databases.\n• **Goal**: Boost agricultural yield via technology.`,
          action: { label: 'Focus Crop Advisory', sectionId: 'projects', itemId: 'project-3' }
        };
      }

      return {
        response: `Sudharsan has built **3 key technical projects**:\n\n1. 🎓 **AI Student Grade Predictor**: ML model predicting student performance.\n2. 🚦 **Salem Traffic Analytics**: Geospatial congestion mapping & forecasts.\n3. 🌾 **Crop Advisory System**: Tkinter-based soil-to-crop advisor.\n\nAll repositories are hosted publicly on his GitHub!`,
        action: { label: 'Go to Projects Gallery', sectionId: 'projects' }
      };
    }

    // 3. Skills
    if (q.includes('skill') || q.includes('coding') || q.includes('programming') || q.includes('language') || q.includes('python') || q.includes('c ')) {
      return {
        response: `Here is a review of Sudharsan's skillset:\n\n• **Programming**: Python (90%) and C Language (85%)\n• **Core Core Tech**: Artificial Intelligence (80%), Data Science Fundamentals (75%), Problem Solving (85%)\n• **Tools**: VS Code (95%), Canva (85%)\n\nHe is highly trained in analytical algorithms and structural code designs.`,
        action: { label: 'Inspect Skill Details', sectionId: 'skills' }
      };
    }

    // 4. Contact
    if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('linkedin') || q.includes('hire') || q.includes('reach') || q.includes('call') || q.includes('number')) {
      return {
        response: `You can reach Sudharsan immediately through these channels:\n\n📧 **Email**: sudharsan.ad24@avsenggcollege.ac.in\n📞 **Phone**: +91 9123596053\n🔗 **LinkedIn**: linkedin.com/in/sudharsan-r-723497328\n📍 **Residence**: Salem, Tamil Nadu, India\n\nHe is highly responsive and open to project collaborations, hackathons, or academic internships!`,
        action: { label: 'Open Contact Form', sectionId: 'contact' }
      };
    }

    // 5. Education
    if (q.includes('education') || q.includes('college') || q.includes('study') || q.includes('b.tech') || q.includes('degree') || q.includes('avs')) {
      return {
        response: `Sudharsan is pursuing **B.Tech in Artificial Intelligence & Data Science** (2024 – 2028) at **AVS Engineering College**, Salem.\n\nHe is gaining structured training in machine learning, statistical computing, database modeling, and complex systems architecture.`,
        action: { label: 'Go to Education Timeline', sectionId: 'education' }
      };
    }

    // 6. Achievements
    if (q.includes('achievement') || q.includes('award') || q.includes('win') || q.includes('hackathon') || q.includes('symposium') || q.includes('workshop')) {
      return {
        response: `His major accomplishments include:\n\n🥇 **1st Place**: Paper presentation on "AI in Precision Agriculture" at SciTech 2026.\n🥈 **Runner-Up**: AVS Coding Hackathon (Healthcare analysis using Python).\n📜 **Generative AI Workshop**: Prompt engineering & LLM certification at AVS College in March 2025.`,
        action: { label: 'View Academic Trophies', sectionId: 'achievements' }
      };
    }

    // 7. Certifications
    if (q.includes('certif') || q.includes('course') || q.includes('planned') || q.includes('learning')) {
      return {
        response: `His active certification curriculum includes:\n\n• **IBM / Coursera** - Python for Data Science & AI (Planned/In Progress)\n• **Google** - Data Analytics Professional Cert (Planned Q4 2026)\n• **DeepLearning.AI** - Machine Learning Specialization (Planned Q1 2027)`,
        action: { label: 'Inspect Certifications Roadmap', sectionId: 'certifications' }
      };
    }

    // 8. Default
    return {
      response: `I'm not quite sure how to answer that specific query, but I'd love to help! \n\nTry asking me about:\n• Sudharsan's **projects** (like Grade Predictor or Traffic study)\n• His **coding languages** (Python, C)\n• His **college / academic timeline**\n• How to **get in touch** or call him!`,
    };
  };

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Append user message
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulated typing and bot response
    setTimeout(() => {
      const matchResult = matchQuery(textToSend);
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: matchResult.response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        action: matchResult.action
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 850);
  };

  const handleActionClick = (sectionId: string, itemId?: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      // Flash element background
      setTimeout(() => {
        let highlightEl: HTMLElement | null = null;
        if (itemId) {
          if (itemId === 'project-1' || itemId === 'project-2' || itemId === 'project-3') {
            highlightEl = document.getElementById(`project-${itemId.replace('project-', '')}-details-btn`)?.closest('.glass-panel') as HTMLElement;
          }
        } else {
          highlightEl = el;
        }

        if (highlightEl) {
          highlightEl.classList.add('ring-4', 'ring-[#D4AF37]/50', 'scale-[1.01]');
          setTimeout(() => {
            highlightEl?.classList.remove('ring-4', 'ring-[#D4AF37]/50', 'scale-[1.01]');
          }, 2500);
        }
      }, 800);
    }
  };

  return (
    <div id="sudharbot-floating-container" className="fixed bottom-6 right-6 z-90">
      
      {/* Floating Launcher Button */}
      <motion.button
        id="sudharbot-launcher-btn"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8B8000] text-black shadow-2xl flex items-center justify-center cursor-pointer relative group border border-[#FFE27A]/20"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close-icon"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat-icon"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              <Brain className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Unread dot tooltip */}
        {!isOpen && (
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-rose-500 rounded-full border border-black flex items-center justify-center text-[8px] font-bold text-white">
            1
          </span>
        )}
      </motion.button>

      {/* Chat Draw Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="sudharbot-chat-window"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.25, type: 'spring', damping: 25 }}
            className="absolute bottom-16 right-0 w-[340px] sm:w-[380px] h-[500px] bg-neutral-950 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-50"
          >
            {/* Window Header */}
            <div className="p-4 bg-black border-b border-neutral-800 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/15 flex items-center justify-center border border-[#D4AF37]/25 text-[#D4AF37]">
                  <Brain className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-sm leading-none flex items-center gap-1.5">
                    <span>SudharBot</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  </h4>
                  <p className="text-[10px] font-mono text-neutral-500 mt-1">
                    AI Portfolio Assistant v1.0
                  </p>
                </div>
              </div>

              <button
                id="sudharbot-close-btn"
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-neutral-900 text-neutral-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-center space-x-1 mb-0.5 text-[9px] font-mono text-neutral-500">
                    <span>{msg.sender === 'user' ? 'Visitor' : 'SudharBot'}</span>
                    <span>•</span>
                    <span>{msg.timestamp}</span>
                  </div>

                  <div
                    className={`p-3 rounded-2xl text-xs sm:text-sm max-w-[85%] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-[#D4AF37] to-[#8B8000] text-black font-semibold rounded-tr-none'
                        : 'bg-neutral-900 text-neutral-200 border border-neutral-800/80 rounded-tl-none whitespace-pre-wrap'
                    }`}
                  >
                    {msg.sender === 'bot' ? (
                      // Helper text markup parser (supports list bold bullets)
                      <div className="space-y-1">
                        {msg.text.split('\n').map((line, idx) => {
                          if (line.startsWith('•')) {
                            return <p key={idx} className="pl-2">{line}</p>;
                          }
                          // Support generic markdown bold **
                          const boldParts = line.split('**');
                          if (boldParts.length > 1) {
                            return (
                              <p key={idx}>
                                {boldParts.map((part, pIdx) => 
                                  pIdx % 2 === 1 ? <strong key={pIdx} className="text-[#FFE27A] font-bold">{part}</strong> : part
                                )}
                              </p>
                            );
                          }
                          return <p key={idx}>{line}</p>;
                        })}
                      </div>
                    ) : (
                      <p>{msg.text}</p>
                    )}

                    {/* Action Link inside Bot Message */}
                    {msg.sender === 'bot' && msg.action && (
                      <button
                        onClick={() => handleActionClick(msg.action!.sectionId, msg.action!.itemId)}
                        className="mt-3.5 w-full flex items-center justify-between px-2.5 py-1.5 bg-black border border-neutral-800 hover:border-[#D4AF37]/35 rounded-lg text-[10px] font-mono text-[#D4AF37] hover:text-[#FFE27A] font-bold transition-all cursor-pointer"
                      >
                        <span>{msg.action.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing Loader Indicator */}
              {isTyping && (
                <div className="flex flex-col items-start">
                  <div className="text-[9px] font-mono text-neutral-500 mb-0.5">SudharBot is typing...</div>
                  <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-2xl rounded-tl-none flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce" />
                  </div>
                </div>
              )}

              <div ref={scrollRef} />
            </div>

            {/* Quick Suggestions Shelf */}
            <div className="px-3 py-2 bg-neutral-950/60 border-t border-neutral-900/80 shrink-0 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
              {suggestions.map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(sug.query)}
                  className="px-2.5 py-1 bg-neutral-900 border border-neutral-800 text-[10px] font-sans text-neutral-400 hover:text-white hover:border-[#D4AF37]/35 rounded-full shrink-0 transition-all cursor-pointer whitespace-nowrap"
                >
                  {sug.label}
                </button>
              ))}
            </div>

            {/* Input Bar Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="p-3 bg-black border-t border-neutral-800 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask me something..."
                className="flex-1 px-3 py-2 bg-neutral-950 border border-neutral-800 focus:border-[#D4AF37]/50 rounded-xl text-xs text-white focus:outline-none placeholder-neutral-500"
              />
              <button
                id="sudharbot-send-btn"
                type="submit"
                disabled={!inputText.trim()}
                className="p-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#8B8000] text-black disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0"
              >
                <SendHorizontal className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
