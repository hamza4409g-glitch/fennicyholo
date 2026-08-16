import React, { useState, useEffect } from 'react';
import {
  Send,
  CheckCircle2,
  Sparkles,
  Clock,
  ShieldCheck,
  Building,
  Mail,
  User,
  Globe,
  FileText,
  Layers,
  MessageSquare
} from 'lucide-react';
import { ContactFormData } from '../types';

interface ContactSectionProps {
  prefilledRequirement?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefilledRequirement }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    website: '',
    requirements: '',
    scope: 'Full System Implementation ($5k - $25k+)',
    preferredContact: 'Email',
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (prefilledRequirement) {
      setFormData((prev) => ({
        ...prev,
        requirements: prev.requirements
          ? `${prev.requirements}\n[Configured Focus]: ${prefilledRequirement}`
          : `[Configured Focus]: ${prefilledRequirement}`,
      }));
    }
  }, [prefilledRequirement]);

  const scopeOptions = [
    'Initial Strategic Discovery & AI Audit ($2.5k - $5k)',
    'Single Workflow / Chatbot Automation ($3k - $8k)',
    'Full System / Multi-Agent Implementation ($8k - $25k)',
    'Enterprise Custom AI SaaS / Private LLM ($25k+)',
    'Ongoing Advisory & Systems Maintenance Retainer',
  ];

  const contactMethods = ['Work Email', 'WhatsApp', 'Google Meet Video Call', 'Phone'];

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your name.';
    if (!formData.email.trim() || !formData.email.includes('@')) {
      newErrors.email = 'Please provide a valid work email address.';
    }
    if (!formData.company.trim()) newErrors.company = 'Please provide your company or organization name.';
    if (!formData.requirements.trim() || formData.requirements.trim().length < 10) {
      newErrors.requirements = 'Please describe what you are looking to automate or build (at least 10 characters).';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Clean frontend submission flow ready for future API/webhook hookup
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section id="contact" className="py-24 relative bg-[#07090e] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Context & Guarantees */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-xs font-mono text-cyan-400">
              <Sparkles className="w-3.5 h-3.5" />
              START A PROJECT
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Tell Us What You Want to Build.
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Whether you need to automate a single high-friction workflow or architect an enterprise-wide AI operating system, our engineering team will evaluate your technical feasibility and return a concrete implementation blueprint.
            </p>

            <div className="p-6 rounded-2xl bg-[#0c101b] border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                What happens next:
              </h3>
              
              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-mono flex items-center justify-center font-bold mt-0.5 flex-shrink-0">
                    1
                  </div>
                  <div>
                    <span className="font-semibold text-white">Technical Feasibility Review:</span> Our architects assess your tools, APIs, and business logic.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-mono flex items-center justify-center font-bold mt-0.5 flex-shrink-0">
                    2
                  </div>
                  <div>
                    <span className="font-semibold text-white">Discovery Call &amp; Architecture Draft:</span> We schedule a focused 30-minute scoping call with an AI engineer.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-mono flex items-center justify-center font-bold mt-0.5 flex-shrink-0">
                    3
                  </div>
                  <div>
                    <span className="font-semibold text-white">Detailed Proposal &amp; Milestone Timeline:</span> Transparent fixed-price scope, deliverables, and implementation plan.
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>Typical initial response time: &lt; 2 business hours</span>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-3xl bg-[#0c101b] border border-slate-700/80 shadow-2xl backdrop-blur-xl">
              
              {submitted ? (
                <div className="py-10 text-center space-y-6 animate-in fade-in-50 duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white">
                      Request Received by Fennicy Engineering
                    </h3>
                    <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="text-cyan-400 font-semibold">{formData.name}</span>. An AI architect is reviewing your technical requirements for <span className="text-white font-semibold">{formData.company}</span>.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-left font-mono text-xs text-slate-300 max-w-md mx-auto space-y-1">
                    <div><span className="text-slate-400">Contact:</span> {formData.email}</div>
                    <div><span className="text-slate-400">Preferred Channel:</span> {formData.preferredContact}</div>
                    <div><span className="text-slate-400">Estimated Scope:</span> {formData.scope}</div>
                  </div>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        company: '',
                        website: '',
                        requirements: '',
                        scope: scopeOptions[1],
                        preferredContact: 'Work Email',
                      });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Name & Work Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-cyan-400" />
                        Name <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Sarah Jenkins"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl bg-slate-900/80 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 ${
                          errors.name ? 'border-red-500' : 'border-slate-800 focus:border-cyan-500'
                        }`}
                      />
                      {errors.name && <p className="text-[11px] text-red-400">{errors.name}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-cyan-400" />
                        Work Email <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="s.jenkins@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl bg-slate-900/80 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 ${
                          errors.email ? 'border-red-500' : 'border-slate-800 focus:border-cyan-500'
                        }`}
                      />
                      {errors.email && <p className="text-[11px] text-red-400">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Company & Website */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                        <Building className="w-3.5 h-3.5 text-cyan-400" />
                        Company <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Apex Growth Capital"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl bg-slate-900/80 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 ${
                          errors.company ? 'border-red-500' : 'border-slate-800 focus:border-cyan-500'
                        }`}
                      />
                      {errors.company && <p className="text-[11px] text-red-400">{errors.company}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-cyan-400" />
                        Website
                      </label>
                      <input
                        type="text"
                        placeholder="https://apexgrowth.com"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 focus:border-cyan-500 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                      />
                    </div>
                  </div>

                  {/* What are you trying to automate or build? */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-cyan-400" />
                      What are you trying to automate or build? <span className="text-cyan-400">*</span>
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Describe your current manual workflow, tools in use (e.g. HubSpot, Slack, WhatsApp), volume of tasks, and desired operational outcome..."
                      value={formData.requirements}
                      onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900/80 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 leading-relaxed ${
                        errors.requirements ? 'border-red-500' : 'border-slate-800 focus:border-cyan-500'
                      }`}
                    />
                    {errors.requirements && <p className="text-[11px] text-red-400">{errors.requirements}</p>}
                  </div>

                  {/* Estimated Project Scope */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-cyan-400" />
                      Estimated Project Scope
                    </label>
                    <select
                      value={formData.scope}
                      onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-500 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                    >
                      {scopeOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#0c101b] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Contact Method */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                      Preferred Contact Method
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {contactMethods.map((method) => (
                        <button
                          type="button"
                          key={method}
                          onClick={() => setFormData({ ...formData, preferredContact: method })}
                          className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                            formData.preferredContact === method
                              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold'
                              : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      id="send-request-btn"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-base flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/25 transition-all active:scale-[0.99] disabled:opacity-75"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                          <span>Transmitting System Specs...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Request</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                  <div className="text-center">
                    <span className="text-[11px] font-mono text-slate-400">
                      Zero spam guarantee. Enterprise non-disclosure agreements (NDAs) supported upon request.
                    </span>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
