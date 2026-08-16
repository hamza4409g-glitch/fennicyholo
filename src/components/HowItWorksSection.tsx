import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Layers,
  Terminal,
  Zap,
  CheckCircle2,
  Calendar,
  PackageCheck,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/fennicyData';

interface HowItWorksProps {
  onStartProject?: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksProps> = () => {
  const [selectedStep, setSelectedStep] = useState<number>(0);

  const iconMap: Record<string, React.ElementType> = {
    Search,
    Layers,
    Terminal,
    Zap,
  };

  const activeData = HOW_IT_WORKS_STEPS[selectedStep];
  const ActiveIcon = iconMap[activeData.iconName] || Search;

  return (
    <section id="how-it-works" className="py-24 relative bg-[#07090e] border-t border-slate-800/80 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[400px] bg-blue-900/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-xs font-mono text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" />
            METHODOLOGY
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            From Problem to Production.
          </h2>
          
          <p className="text-lg text-slate-300 leading-relaxed">
            Our 4-step engineering framework eliminates guesswork, transforming operational pain points into validated, production-grade AI systems.
          </p>
        </div>

        {/* 4 Step Timeline Cards Header */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            const Icon = iconMap[step.iconName] || Search;
            const isSelected = selectedStep === idx;
            return (
              <button
                key={step.step}
                id={`how-it-works-step-${step.step}`}
                onClick={() => setSelectedStep(idx)}
                className={`text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                  isSelected
                    ? 'bg-[#0e1422] border-cyan-500/80 shadow-lg shadow-cyan-500/10 -translate-y-1'
                    : 'bg-[#090d15] border-slate-800/80 hover:bg-slate-900/80 hover:border-slate-700'
                }`}
              >
                {/* Active Indicator Bar */}
                {isSelected && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-500" />
                )}

                <div className="flex items-center justify-between mb-4">
                  <span className={`font-mono text-lg font-bold ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`}>
                    {step.step}
                  </span>
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-900 text-slate-400'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white mb-1">
                  {step.title}
                </h3>
                
                <p className="text-xs font-mono text-slate-400 mb-2">
                  {step.subtitle}
                </p>

                <p className="text-xs text-slate-400 line-clamp-2">
                  {step.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive Detailed Stage Inspector */}
        <div className="rounded-3xl bg-[#0c101a] border border-slate-800 p-6 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Step Overview & Activities */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <ActiveIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-cyan-400">
                    PHASE {activeData.step}
                  </span>
                  <h4 className="text-2xl font-bold text-white">
                    {activeData.title} — {activeData.subtitle}
                  </h4>
                </div>
              </div>

              <p className="text-base text-slate-300 leading-relaxed">
                {activeData.description}
              </p>

              {/* Core Activities Checklist */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold block">
                  Key Operational Activities:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeData.activities.map((act, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Deliverable Box & Timeline */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-700/80 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-xs font-mono text-slate-400 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-cyan-400" />
                    Timeline Estimate
                  </span>
                  <span className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 text-xs font-mono font-semibold border border-cyan-800">
                    {activeData.timeline}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono text-slate-400 flex items-center gap-2">
                    <PackageCheck className="w-4 h-4 text-emerald-400" />
                    Guaranteed Phase Deliverable
                  </span>
                  <div className="p-3.5 rounded-xl bg-black/40 border border-slate-800 text-sm font-semibold text-white">
                    {activeData.deliverable}
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-cyan-500/20"
                  >
                    <span>Schedule Step 01 Discovery</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
