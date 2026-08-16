import React, { useState } from 'react';
import {
  Mail,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Building2,
  Database,
  Cpu,
  Workflow,
  Rocket
} from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const pipelineSteps = [
    {
      step: '01',
      title: 'Problem',
      desc: 'Operational friction & manual overhead',
      icon: Building2,
      color: 'text-blue-400',
    },
    {
      step: '02',
      title: 'Architecture',
      desc: 'Deterministic schemas & safety contracts',
      icon: Database,
      color: 'text-cyan-400',
    },
    {
      step: '03',
      title: 'AI',
      desc: 'Autonomous multi-modal reasoning loops',
      icon: Cpu,
      color: 'text-sky-400',
    },
    {
      step: '04',
      title: 'Automation',
      desc: 'High-throughput event execution pipelines',
      icon: Workflow,
      color: 'text-blue-300',
    },
    {
      step: '05',
      title: 'Deployment',
      desc: 'Production rollout with live telemetry',
      icon: Rocket,
      color: 'text-emerald-400',
    },
  ];

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#050b18] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-100">
      
      {/* Subtle Atmospheric Glow */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Direct Engineering Engagement</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-sans">
            Start Your AI Implementation
          </h1>

          <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Connect directly with solutions engineering. We evaluate technical feasibility, provide architecture blueprints, and deliver transparent scope estimates within 24 hours.
          </p>
        </div>

        {/* Side-by-Side: Left Visual Pipeline, Right Asymmetric Contact Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT: "FROM BUSINESS PROBLEM -> AI SYSTEM" Visual Pipeline */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#08152e]/90 to-[#050e1f]/95 border border-blue-900/60 shadow-2xl backdrop-blur-xl space-y-5">
              
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[11px] font-mono">
                  <Sparkles className="w-3 h-3" />
                  <span>SYSTEM TRANSFORMATION</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  FROM BUSINESS PROBLEM → AI SYSTEM
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Every engagement transforms enterprise friction into a resilient, autonomous software system.
                </p>
              </div>

              {/* 5-Step Connected Flow Visual */}
              <div className="space-y-2 pt-2">
                {pipelineSteps.map((item, idx) => {
                  const Icon = item.icon;
                  const isLast = idx === pipelineSteps.length - 1;
                  return (
                    <React.Fragment key={item.step}>
                      <div className="flex items-center gap-3.5 p-3 rounded-xl bg-[#09152b]/90 border border-blue-900/50 hover:border-cyan-500/40 transition-colors">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0">
                          <Icon className={`w-4 h-4 ${item.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                              {item.title}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">{item.step}</span>
                          </div>
                          <p className="text-[11px] text-slate-400 truncate">{item.desc}</p>
                        </div>
                      </div>

                      {!isLast && (
                        <div className="flex justify-center py-0.5">
                          <div className="w-0.5 h-2.5 bg-gradient-to-b from-blue-500 to-cyan-400" />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Quick Trust Highlights */}
              <div className="pt-3 border-t border-blue-950 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1 text-cyan-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  100% Code Ownership
                </span>
                <span>Direct Senior Engineering</span>
              </div>

            </div>
          </div>

          {/* RIGHT: FENNICY CONTACT FORM CARD */}
          <div className="lg:col-span-7 relative">
            
            {/* Subtle radial electric blue glow behind card */}
            <div className="absolute -inset-3 bg-gradient-to-r from-blue-600/20 via-cyan-500/15 to-blue-700/20 rounded-[36px] blur-2xl pointer-events-none -z-10" />

            {/* Asymmetric Shaped Card */}
            <div
              className="p-8 sm:p-10 text-white relative z-10 transition-all duration-300"
              style={{
                background: 'rgba(8, 18, 45, 0.78)',
                border: '1px solid rgba(56, 189, 248, 0.22)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                boxShadow: '0 20px 80px rgba(37, 99, 235, 0.16)',
                borderRadius: '28px 12px 28px 12px',
              }}
            >
              {/* Eyebrow */}
              <div className="text-[11px] font-mono uppercase tracking-widest text-cyan-400 font-bold mb-1.5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block animate-pulse" />
                FENNICY / PROJECT INTAKE
              </div>

              {/* Heading */}
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1.5 font-sans">
                LET'S BUILD YOUR AI SYSTEM.
              </h2>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-300 mb-8 leading-relaxed">
                Tell us what you're trying to automate, build, or improve.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-[#091836]/90 border border-cyan-400/50 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-14 h-14 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-300 mx-auto shadow-lg shadow-cyan-500/20">
                    <CheckCircle2 className="w-7 h-7 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">System Intake Received</h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. A senior solutions engineer is reviewing your project details and will respond within 24 hours with an actionable architecture overview.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl bg-blue-900/60 hover:bg-blue-800/80 border border-cyan-500/40 text-xs font-mono text-cyan-300 transition-all cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Full Name */}
                  <div className="space-y-1">
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Alex Mercer"
                      className="w-full bg-transparent py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none transition-all"
                      style={{
                        borderBottom: '1px solid rgba(148, 163, 184, 0.3)',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderBottom = '1px solid #38BDF8';
                        e.currentTarget.style.boxShadow = '0 1px 12px rgba(56, 189, 248, 0.35)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderBottom = '1px solid rgba(148, 163, 184, 0.3)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  {/* Work Email */}
                  <div className="space-y-1">
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full bg-transparent py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none transition-all"
                      style={{
                        borderBottom: '1px solid rgba(148, 163, 184, 0.3)',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderBottom = '1px solid #38BDF8';
                        e.currentTarget.style.boxShadow = '0 1px 12px rgba(56, 189, 248, 0.35)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderBottom = '1px solid rgba(148, 163, 184, 0.3)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  {/* Phone / WhatsApp */}
                  <div className="space-y-1">
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 019-2834"
                      className="w-full bg-transparent py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none transition-all"
                      style={{
                        borderBottom: '1px solid rgba(148, 163, 184, 0.3)',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderBottom = '1px solid #38BDF8';
                        e.currentTarget.style.boxShadow = '0 1px 12px rgba(56, 189, 248, 0.35)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderBottom = '1px solid rgba(148, 163, 184, 0.3)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  {/* Company */}
                  <div className="space-y-1">
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      Company
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Apex Dynamics"
                      className="w-full bg-transparent py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none transition-all"
                      style={{
                        borderBottom: '1px solid rgba(148, 163, 184, 0.3)',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderBottom = '1px solid #38BDF8';
                        e.currentTarget.style.boxShadow = '0 1px 12px rgba(56, 189, 248, 0.35)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderBottom = '1px solid rgba(148, 163, 184, 0.3)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      Message *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe what you are looking to build or automate..."
                      className="w-full bg-transparent py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none transition-all resize-none"
                      style={{
                        borderBottom: '1px solid rgba(148, 163, 184, 0.3)',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderBottom = '1px solid #38BDF8';
                        e.currentTarget.style.boxShadow = '0 1px 12px rgba(56, 189, 248, 0.35)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderBottom = '1px solid rgba(148, 163, 184, 0.3)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer group hover:-translate-y-0.5 disabled:opacity-50"
                      style={{
                        background: 'linear-gradient(135deg, #1D4ED8, #2563EB)',
                        borderRadius: '12px',
                        boxShadow: '0 8px 24px rgba(37, 99, 235, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.2)',
                      }}
                    >
                      {submitting ? (
                        <span>TRANSMITTING INTAKE...</span>
                      ) : (
                        <>
                          <span className="tracking-wide">START THE CONVERSATION →</span>
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

        {/* Channels Information Strip */}
        <div className="mt-16 pt-10 border-t border-blue-950/80 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#09152b]/60 border border-blue-900/40 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-blue-500/10 text-cyan-400 shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold block">Email Ingestion</span>
              <a href="mailto:hello@fennicy.com" className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors">
                hello@fennicy.com
              </a>
              <p className="text-xs text-slate-400 mt-0.5">Direct routing to solutions architecture</p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#09152b]/60 border border-blue-900/40 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-blue-500/10 text-cyan-400 shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold block">Fast-Track Comms</span>
              <span className="text-sm font-semibold text-white">Telegram &amp; WhatsApp Available</span>
              <p className="text-xs text-slate-400 mt-0.5">Provided upon initial scoping intake</p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#09152b]/60 border border-blue-900/40 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-blue-500/10 text-cyan-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold block">Confidentiality</span>
              <span className="text-sm font-semibold text-white">Mutual NDA by Default</span>
              <p className="text-xs text-slate-400 mt-0.5">Your workflow data and ideas stay private</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
