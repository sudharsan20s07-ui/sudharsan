import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  Linkedin, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare,
  Trash2,
  Clock,
  User,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { portfolioOwner } from '../data';
import { ContactInquiry } from '../types';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [showInquiries, setShowInquiries] = useState(false);

  // Load submissions on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('sudharsan_contact_submissions');
      if (stored) {
        setInquiries(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error loading submissions', e);
    }
  }, []);

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required.';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email format.';
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Please type a message before submitting.';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate real network submission response
    setTimeout(() => {
      const newInquiry: ContactInquiry = {
        id: `inq-${Date.now()}`,
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim() || 'General Portfolio Inquiry',
        message: formData.message.trim(),
        timestamp: new Date().toLocaleString()
      };

      const updatedList = [newInquiry, ...inquiries];
      setInquiries(updatedList);
      localStorage.setItem('sudharsan_contact_submissions', JSON.stringify(updatedList));

      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Auto clear success banner
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1200);
  };

  const handleDeleteInquiry = (id: string) => {
    const filtered = inquiries.filter((inq) => inq.id !== id);
    setInquiries(filtered);
    localStorage.setItem('sudharsan_contact_submissions', JSON.stringify(filtered));
  };

  return (
    <section id="contact" className="py-20 bg-black relative overflow-hidden">
      {/* Decorative radial lighting blurs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8B8000]/5 rounded-full blur-3xl pointer-events-none" />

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
            Get In Touch
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-display font-extrabold text-white"
          >
            Let's Collaborate
          </motion.h3>
          <div className="w-16 h-1 bg-gradient-to-r from-[#D4AF37] to-[#8B8000] mx-auto mt-4 rounded-full" />
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contacts & LinkedIn (Col Span 5) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Quick Greeting */}
            <div className="glass-panel p-6 rounded-2xl border border-neutral-800 shadow-lg">
              <h4 className="font-display font-extrabold text-white text-lg mb-2">
                Let's Discuss AI & DS!
              </h4>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-light">
                Whether you have an upcoming hackathon, project concept, research initiative, or potential internship opportunity, feel free to reach out. I am highly responsive.
              </p>
            </div>

            {/* Direct Information List */}
            <div className="space-y-4">
              {/* Phone info */}
              <a
                id="contact-phone-card"
                href={`tel:${portfolioOwner.phone}`}
                className="flex items-center space-x-4 p-5 rounded-2xl bg-neutral-900/50 hover:bg-neutral-900/85 border border-neutral-850 hover:border-[#D4AF37]/20 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center border border-neutral-800 text-[#D4AF37] group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                    Phone & Call Contact
                  </span>
                  <span className="block text-sm sm:text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors mt-0.5">
                    {portfolioOwner.phone}
                  </span>
                </div>
              </a>

              {/* Email info */}
              <a
                id="contact-email-card"
                href={`mailto:${portfolioOwner.email}`}
                className="flex items-center space-x-4 p-5 rounded-2xl bg-neutral-900/50 hover:bg-neutral-900/85 border border-neutral-850 hover:border-[#D4AF37]/20 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center border border-neutral-800 text-[#8B8000] group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                    Official College Email
                  </span>
                  <span className="block text-sm sm:text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors mt-0.5 truncate break-all">
                    {portfolioOwner.email}
                  </span>
                </div>
              </a>

              {/* LinkedIn Info */}
              <a
                id="contact-linkedin-card"
                href={portfolioOwner.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-5 rounded-2xl bg-neutral-900/50 hover:bg-neutral-900/85 border border-neutral-850 hover:border-[#D4AF37]/20 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center border border-neutral-800 text-[#D4AF37] group-hover:scale-105 transition-transform">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono text-neutral-500 uppercase tracking-wider flex items-center gap-1">
                    <span>Professional Networking</span>
                    <ExternalLink className="w-3 h-3 text-neutral-600" />
                  </span>
                  <span className="block text-sm sm:text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors mt-0.5 truncate">
                    LinkedIn Profile Link
                  </span>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form Submission (Col Span 7) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-2xl border border-neutral-800 shadow-xl"
          >
            <form id="portfolio-contact-form" onSubmit={handleSubmit} className="space-y-5">
              
              {/* Submission Status Message */}
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-start space-x-3 text-xs sm:text-sm font-sans"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <div>
                      <p className="font-bold">Message Submitted Successfully!</p>
                      <p className="text-neutral-400 mt-1">Your inquiry has been stored locally in our portfolio database below.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Name field */}
              <div className="space-y-1.5">
                <label htmlFor="contact-form-name" className="block text-xs font-mono text-neutral-400 uppercase tracking-wider">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    id="contact-form-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className={`w-full px-4 py-3 bg-black border rounded-xl text-sm text-white focus:outline-none focus:ring-2 transition-all ${
                      errors.name 
                        ? 'border-red-500/50 focus:ring-red-500/20' 
                        : 'border-neutral-800 focus:border-[#D4AF37]/50 focus:ring-[#D4AF37]/10'
                    }`}
                  />
                  {errors.name && (
                    <div className="flex items-center space-x-1.5 mt-1 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Email field */}
              <div className="space-y-1.5">
                <label htmlFor="contact-form-email" className="block text-xs font-mono text-neutral-400 uppercase tracking-wider">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    id="contact-form-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@example.com"
                    className={`w-full px-4 py-3 bg-black border rounded-xl text-sm text-white focus:outline-none focus:ring-2 transition-all ${
                      errors.email 
                        ? 'border-red-500/50 focus:ring-red-500/20' 
                        : 'border-neutral-800 focus:border-[#D4AF37]/50 focus:ring-[#D4AF37]/10'
                    }`}
                  />
                  {errors.email && (
                    <div className="flex items-center space-x-1.5 mt-1 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.email}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Subject field */}
              <div className="space-y-1.5">
                <label htmlFor="contact-form-subject" className="block text-xs font-mono text-neutral-400 uppercase tracking-wider">
                  Subject <span className="text-neutral-500">(Optional)</span>
                </label>
                <input
                  id="contact-form-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="How can I help you?"
                  className="w-full px-4 py-3 bg-black border border-neutral-800 focus:border-[#D4AF37]/50 focus:ring-2 focus:ring-[#D4AF37]/10 rounded-xl text-sm text-white focus:outline-none transition-all"
                />
              </div>

              {/* Message field */}
              <div className="space-y-1.5">
                <label htmlFor="contact-form-message" className="block text-xs font-mono text-neutral-400 uppercase tracking-wider">
                  Your Message <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <textarea
                    id="contact-form-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe your proposal or question..."
                    rows={4}
                    className={`w-full px-4 py-3 bg-black border rounded-xl text-sm text-white focus:outline-none focus:ring-2 transition-all ${
                      errors.message 
                        ? 'border-red-500/50 focus:ring-red-500/20' 
                        : 'border-neutral-800 focus:border-[#D4AF37]/50 focus:ring-[#D4AF37]/10'
                    }`}
                  />
                  {errors.message && (
                    <div className="flex items-center space-x-1.5 mt-1 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.message}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit CTA Button */}
              <button
                id="contact-form-submit-btn"
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#8B8000] hover:from-[#FFE27A] hover:to-[#D4AF37] text-black font-bold flex items-center justify-center space-x-2 shadow-lg shadow-[#D4AF37]/10 transition-all hover:shadow-[#D4AF37]/25 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

        {/* Local Inquiries Viewer Accordion (demonstrates REAL persistent data) */}
        {inquiries.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 border border-neutral-800 rounded-2xl overflow-hidden bg-black"
          >
            <button
              id="inquiries-panel-toggle"
              onClick={() => setShowInquiries(!showInquiries)}
              className="w-full flex items-center justify-between p-5 bg-neutral-900/40 hover:bg-neutral-900/60 transition-colors focus:outline-none cursor-pointer"
            >
              <div className="flex items-center space-x-2.5">
                <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                <span className="font-display font-bold text-neutral-200 text-sm">
                  Stored Inquiries Database ({inquiries.length})
                </span>
                <span className="text-[10px] font-mono text-neutral-500 bg-black px-2 py-0.5 rounded border border-neutral-800">
                  Client-side storage
                </span>
              </div>
              {showInquiries ? (
                <ChevronUp className="w-4 h-4 text-neutral-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-neutral-400" />
              )}
            </button>

            <AnimatePresence>
              {showInquiries && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-neutral-800 overflow-hidden"
                >
                  <div className="p-6 divide-y divide-neutral-800/60 space-y-4">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className="pt-4 first:pt-0 flex justify-between items-start gap-4">
                        <div className="space-y-1.5 flex-1 min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className="text-sm font-semibold text-white truncate max-w-[200px]">
                              {inq.name}
                            </span>
                            <span className="text-xs text-neutral-500 font-mono truncate">
                              ({inq.email})
                            </span>
                          </div>
                          
                          <p className="text-xs font-mono text-[#D4AF37] font-medium">
                            Subject: {inq.subject}
                          </p>
                          <p className="text-neutral-300 text-xs leading-relaxed bg-neutral-900/50 p-3 rounded-xl border border-neutral-850/40">
                            {inq.message}
                          </p>

                          <div className="flex items-center space-x-1.5 text-[10px] text-neutral-500 font-mono">
                            <Clock className="w-3.5 h-3.5" />
                            <span>Submitted: {inq.timestamp}</span>
                          </div>
                        </div>

                        <button
                          id={`delete-inquiry-${inq.id}`}
                          onClick={() => handleDeleteInquiry(inq.id)}
                          className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all cursor-pointer"
                          title="Delete Stored Message"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
