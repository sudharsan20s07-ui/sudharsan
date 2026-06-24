import React, { useRef } from 'react';
import { X, Mail, Phone, MapPin, Linkedin, Printer, Download, Copy, Check } from 'lucide-react';
import { portfolioOwner, educationData, skillsData, languagesData } from '../data';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copied, setCopied] = React.useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handleCopyContact = () => {
    const text = `
Name: ${portfolioOwner.name}
Role: ${portfolioOwner.role}
Email: ${portfolioOwner.email}
Phone: ${portfolioOwner.phone}
LinkedIn: ${portfolioOwner.linkedin}
Location: ${portfolioOwner.location}
    `.trim();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div 
        id="resume-modal-backdrop"
        onClick={onClose} 
        className="fixed inset-0 bg-black/90 backdrop-blur-md cursor-pointer" 
      />

      {/* Sheet Container */}
      <div className="relative w-full max-w-4xl bg-black border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl shadow-black/80 z-10 flex flex-col my-8 max-h-[88vh]">
        
        {/* Sticky Action bar */}
        <div className="p-4 bg-neutral-950/80 border-b border-neutral-800 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-pulse" />
            <h3 className="font-display font-extrabold text-sm text-neutral-300">
              Interactive Resume Document
            </h3>
          </div>

          <div className="flex items-center space-x-2">
            {/* Copy button */}
            <button
              id="resume-copy-btn"
              onClick={handleCopyContact}
              className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-850 text-neutral-300 hover:text-white border border-neutral-800 hover:border-[#D4AF37]/35 transition-colors cursor-pointer text-xs flex items-center space-x-1"
              title="Copy Contact Summary"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy Contact'}</span>
            </button>

            {/* Print button */}
            <button
              id="resume-print-btn"
              onClick={handlePrint}
              className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-850 text-neutral-300 hover:text-white border border-neutral-800 hover:border-[#D4AF37]/35 transition-colors cursor-pointer text-xs flex items-center space-x-1"
              title="Print / Save PDF"
            >
              <Printer className="w-4 h-4 text-[#D4AF37]" />
              <span className="hidden sm:inline">Print Document</span>
            </button>

            {/* Close button */}
            <button
              id="resume-close-btn"
              onClick={onClose}
              className="p-2 rounded-xl bg-neutral-900 hover:bg-red-500/10 text-neutral-400 hover:text-red-400 border border-neutral-800 hover:border-red-500/20 transition-colors cursor-pointer"
              title="Dismiss Resume"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Scrollable Document Container */}
        <div className="overflow-y-auto p-6 sm:p-10 bg-black flex-1">
          <div 
            ref={printRef}
            id="printable-resume-area" 
            className="w-full bg-white text-slate-900 p-8 sm:p-12 rounded-2xl shadow-inner print:p-0 print:bg-white print:text-black font-sans leading-normal text-left"
          >
            
            {/* Header Identity Row */}
            <div className="border-b-2 border-slate-900 pb-6 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
              <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">
                <div className="w-20 h-20 rounded-full overflow-hidden border border-slate-350 shadow-md shrink-0">
                  <img 
                    src="https://lwrmzeepwsinfnrpzfpr.supabase.co/storage/v1/object/sign/images/063779fc-0da4-4772-90bd-c8170155b04b.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jM2U1ZTg0YS00ZDRmLTRlMzMtOGU0OS0yOWUzYjk5MDlhMGIiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZXMvMDYzNzc5ZmMtMGRhNC00NzcyLTkwYmQtYzgxNzAxNTViMDRiLmpwZWciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzgyMjk2ODQ1LCJleHAiOjIwOTc2NTY4NDV9.2jjhhSRBXdtUISBUf6OWMT8M9eCUqLk7nB26tVK0hw4" 
                    alt="Sudharsan R" 
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 uppercase">
                    {portfolioOwner.name}
                  </h1>
                  <p className="text-[#8B8000] font-mono text-sm sm:text-base font-bold tracking-wide mt-1">
                    {portfolioOwner.role}
                  </p>
                  <p className="text-slate-500 text-xs font-mono mt-0.5">
                    {portfolioOwner.subTitle}
                  </p>
                </div>
              </div>

              {/* Contact parameters for print layout */}
              <div className="space-y-1 font-sans text-xs text-slate-600 md:text-right shrink-0">
                <p className="flex items-center md:justify-end gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-500" />
                  <span>{portfolioOwner.phone}</span>
                </p>
                <p className="flex items-center md:justify-end gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-500" />
                  <span className="underline select-all">{portfolioOwner.email}</span>
                </p>
                <p className="flex items-center md:justify-end gap-1.5">
                  <Linkedin className="w-3.5 h-3.5 text-slate-500" />
                  <span className="underline select-all">{portfolioOwner.linkedin}</span>
                </p>
                <p className="flex items-center md:justify-end gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  <span>{portfolioOwner.location}</span>
                </p>
              </div>
            </div>

            {/* Profile Narrative Section */}
            <div className="py-6 border-b border-slate-200">
              <h2 className="text-sm font-mono font-bold text-slate-900 uppercase tracking-widest mb-2">
                Executive Profile
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed font-normal">
                {portfolioOwner.bio}
              </p>
            </div>

            {/* Two-Column split below */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-6">
              
              {/* Left Main column (Col Span 7 - Education, Projects) */}
              <div className="md:col-span-8 space-y-6">
                
                {/* Academic Background */}
                <div>
                  <h2 className="text-sm font-mono font-bold text-slate-900 uppercase tracking-widest border-b border-slate-900 pb-1.5 mb-3.5">
                    Education Journey
                  </h2>
                  {educationData.map((edu, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between items-baseline gap-2">
                        <h3 className="text-sm font-bold text-slate-900">
                          {edu.college}
                        </h3>
                        <span className="text-xs font-mono text-slate-500 shrink-0 font-semibold">
                          {edu.duration}
                        </span>
                      </div>
                      <p className="text-xs text-[#8B8000] font-semibold">
                        {edu.degree}
                      </p>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {edu.details}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Practical Projects */}
                <div>
                  <h2 className="text-sm font-mono font-bold text-slate-900 uppercase tracking-widest border-b border-slate-900 pb-1.5 mb-3.5">
                    Portfolio & Code Highlights
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-xs font-bold text-slate-900">AI Student Grade Predictor</h3>
                        <span className="text-[10px] font-mono text-slate-500">Python, Scikit-Learn</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                        Built predictive AI estimators to project student academic performance based on mid-term scores and engagement records. Designed stream dashboards.
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-xs font-bold text-slate-900">Salem Traffic Pattern Analytics</h3>
                        <span className="text-[10px] font-mono text-slate-500">Pandas, Matplotlib</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                        Conducted statistical analysis on South Indian regional traffic metrics to forecast high congestion windows and map bottlenecks dynamically.
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-xs font-bold text-slate-900">Automated Crop Advisory System</h3>
                        <span className="text-[10px] font-mono text-slate-500">Python Standard Library</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                        Formulated rule-based systems to provide optimal South Indian agricultural crop selections by evaluating nitrogen and pH parameters.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Sidebar column (Col Span 5 - Skills, Languages, Interests) */}
              <div className="md:col-span-4 space-y-6">
                
                {/* Tech Skills */}
                <div>
                  <h2 className="text-sm font-mono font-bold text-slate-900 uppercase tracking-widest border-b border-slate-900 pb-1.5 mb-3.5">
                    Expertise
                  </h2>
                  <div className="space-y-3">
                    {/* Programming */}
                    <div>
                      <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Programming
                      </h3>
                      <div className="flex flex-wrap gap-1">
                        {skillsData.programming.map((sk, idx) => (
                          <span key={idx} className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-850 font-medium">
                            {sk.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* AI & Data Science */}
                    <div>
                      <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Machine Learning / DS
                      </h3>
                      <div className="flex flex-wrap gap-1">
                        {skillsData.technical.map((sk, idx) => (
                          <span key={idx} className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-850 font-medium">
                            {sk.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Tools */}
                    <div>
                      <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Core Workspace Tools
                      </h3>
                      <div className="flex flex-wrap gap-1">
                        {skillsData.tools.map((sk, idx) => (
                          <span key={idx} className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-850 font-medium">
                            {sk.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Languages */}
                <div>
                  <h2 className="text-sm font-mono font-bold text-slate-900 uppercase tracking-widest border-b border-slate-900 pb-1.5 mb-3.5">
                    Languages
                  </h2>
                  <div className="space-y-1 text-xs">
                    {languagesData.map((lang, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span className="font-bold text-slate-800">{lang.name}</span>
                        <span className="text-slate-500 font-mono text-[10px]">{lang.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Print Layout Info */}
                <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl font-mono text-[9px] text-slate-500 leading-normal">
                  <p className="font-bold text-slate-700"># Verification Code</p>
                  <p className="mt-1">SEC_ID: sudharsan.ad24</p>
                  <p>AVS Engineering College</p>
                  <p>Salem, Tamil Nadu</p>
                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
