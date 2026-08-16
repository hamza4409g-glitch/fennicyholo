import React from 'react';
import {
  Shield,
  Zap,
  Code2,
  Lock,
  CheckCircle,
  Building2,
  Terminal,
  Cpu,
  Layers
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      title: 'Systems-First Mindset',
      desc: 'We do not view AI as isolated text prompts. We engineer resilient end-to-end architectures that integrate deeply into your business operations.',
      icon: Layers,
    },
    {
      title: 'Deterministic Rigor',
      desc: 'LLMs are paired with strict JSON schema validation, fallback mechanisms, and human-in-the-loop gates to ensure 100% operational reliability.',
      icon: Terminal,
    },
    {
      title: 'Data Sovereignty & Privacy',
      desc: 'Whether using enterprise zero-data-retention APIs or on-premise local models, your proprietary company intelligence stays strictly protected.',
      icon: Lock,
    },
    {
      title: 'Measurable Bottom-Line ROI',
      desc: 'Every system is built around concrete business metrics: hours eliminated, response latency reduced, error rates slashed, and pipeline capacity multiplied.',
      icon: Zap,
    },
  ];

  return (
    <section id="about" className="py-24 relative bg-[#07090e] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="max-w-4xl mx-auto text-center space-y-6 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-xs font-mono text-cyan-400">
            <Building2 className="w-3.5 h-3.5" />
            OUR PHILOSOPHY
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            AI Should Be Practical.
          </h2>

          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-normal">
            Fennicy exists to help businesses move beyond AI experimentation and into implementation. We combine AI strategy, automation, software development, and systems thinking to build technology that solves real operational problems.
          </p>
        </div>

        {/* 4 Architectural Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0c101b] border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 space-y-4"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Core Differentiation Quote / Box */}
        <div className="mt-12 p-8 rounded-3xl bg-[#0b0f19] border border-slate-800 text-center space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">
            FENNICY CORE PRINCIPLE
          </span>
          <p className="text-base sm:text-lg text-slate-200 italic max-w-3xl mx-auto">
            "We don't build generic chatbots or novelty demos. We build the operational nervous system that powers your business when you're sleeping."
          </p>
        </div>

      </div>
    </section>
  );
};
