import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Cpu,
  Workflow,
  Shield,
  Layers,
  Database,
  CheckCircle2,
  SlidersHorizontal,
  Bot
} from 'lucide-react';

interface CustomAISectionProps {
  onDiscussUseCase: (presetRequirement?: string) => void;
}

export const CustomAISection: React.FC<CustomAISectionProps> = ({ onDiscussUseCase }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('B2B Services & SaaS');
  const [selectedBottleneck, setSelectedBottleneck] = useState<string>('Lead Intake & Sales Qualification');
  const [selectedPrivacy, setSelectedPrivacy] = useState<string>('Hybrid Cloud & Private APIs');

  const industries = [
    'B2B Services & SaaS',
    'E-commerce & Retail',
    'Real Estate & Property',
    'Healthcare & Clinics',
    'Logistics & Operations',
    'Finance & Accounting',
  ];

  const bottlenecks = [
    'Lead Intake & Sales Qualification',
    'Repetitive Customer Inquiries',
    'Manual Multi-Tool Data Copy-Pasting',
    'Unstructured PDF & Document Extraction',
    'Disorganized Internal Knowledge & SOPs',
  ];

  const privacyOptions = [
    'Hybrid Cloud & Private APIs',
    '100% On-Premise Sovereign Local AI',
    'Multi-Tenant SaaS Architecture',
  ];

  const handleGenerateProposal = () => {
    const summary = `Industry: ${selectedIndustry} | Core Bottleneck: ${selectedBottleneck} | Infrastructure Preference: ${selectedPrivacy}`;
    onDiscussUseCase(summary);
  };

  return (
    <section className="py-24 relative bg-[#07090e] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Body from Prompt */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-mono text-cyan-400">
              <Cpu className="w-3.5 h-3.5" />
              BESPOKE ARCHITECTURE
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Have a Business Problem?{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400">
                We'll Build the AI System Around It.
              </span>
            </h2>

            <p className="text-lg text-slate-300 leading-relaxed">
              Every business has different processes, data, tools, customers, and constraints. Fennicy builds custom AI systems around those realities instead of forcing businesses into generic software.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Zero vendor lock-in with fully sovereign data control</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Custom tailored prompts, schemas, and deterministic validators</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Direct integration with your existing CRM, ERP, and API stack</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                id="discuss-use-case-btn"
                onClick={handleGenerateProposal}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-base shadow-xl shadow-cyan-500/20 transition-all hover:scale-[1.02]"
              >
                <span>Discuss Your Use Case</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Solution Blueprint Configurator */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0c101b] border border-slate-700/80 shadow-2xl backdrop-blur-xl space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="text-xs font-mono font-bold text-slate-400 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
                  SYSTEM SCOPING CALCULATOR
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                  Custom Blueprint
                </span>
              </div>

              {/* 1. Select Industry */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block">
                  1. Business Domain
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {industries.map((ind) => (
                    <button
                      key={ind}
                      onClick={() => setSelectedIndustry(ind)}
                      className={`p-2.5 rounded-xl text-xs font-medium text-left border transition-all ${
                        selectedIndustry === ind
                          ? 'bg-cyan-500/15 border-cyan-500 text-cyan-300 font-semibold'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {ind}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Select Operational Bottleneck */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block">
                  2. Primary Operational Bottleneck
                </label>
                <div className="space-y-2">
                  {bottlenecks.map((btn) => (
                    <button
                      key={btn}
                      onClick={() => setSelectedBottleneck(btn)}
                      className={`w-full p-2.5 rounded-xl text-xs text-left border transition-all flex items-center justify-between ${
                        selectedBottleneck === btn
                          ? 'bg-cyan-500/15 border-cyan-500 text-cyan-300 font-semibold'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <span>{btn}</span>
                      {selectedBottleneck === btn && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Select Deployment Model */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block">
                  3. Infrastructure &amp; Security Level
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {privacyOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedPrivacy(opt)}
                      className={`p-2.5 rounded-xl text-xs text-left border transition-all ${
                        selectedPrivacy === opt
                          ? 'bg-cyan-500/15 border-cyan-500 text-cyan-300 font-semibold'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Proposed Custom Blueprint Preview Box */}
              <div className="p-4 rounded-2xl bg-black/50 border border-slate-800 space-y-2">
                <div className="text-[11px] font-mono text-cyan-400 font-semibold flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5" />
                  RECOMMENDED FENNICY SYSTEM BLUEPRINT:
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  Deploying an event-driven AI workflow using structured function-calling to automate <span className="text-white font-medium">"{selectedBottleneck}"</span> for <span className="text-white font-medium">{selectedIndustry}</span> under <span className="text-white font-medium">{selectedPrivacy}</span>.
                </p>
              </div>

              <button
                onClick={handleGenerateProposal}
                className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all shadow-md"
              >
                Discuss This Custom Configuration
              </button>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
