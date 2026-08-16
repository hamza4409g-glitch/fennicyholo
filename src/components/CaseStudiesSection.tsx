import React, { useState } from 'react';
import {
  FileCode,
  ArrowRight,
  TrendingUp,
  Headphones,
  Boxes,
  CheckCircle2,
  Workflow,
  Sparkles,
  Info
} from 'lucide-react';
import { CONCEPT_CASE_STUDIES } from '../data/fennicyData';
import { ConceptualCaseStudy } from '../types';

interface CaseStudiesProps {
  onImplementConcept: (conceptTitle: string) => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesProps> = ({ onImplementConcept }) => {
  const [selectedConcept, setSelectedConcept] = useState<string>(CONCEPT_CASE_STUDIES[0].id);

  const activeStudy = CONCEPT_CASE_STUDIES.find((c) => c.id === selectedConcept) || CONCEPT_CASE_STUDIES[0];

  return (
    <section className="py-24 relative bg-[#090b10] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-xs font-mono text-cyan-400">
            <Workflow className="w-3.5 h-3.5" />
            CONCEPTUAL ARCHITECTURES
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Reference Blueprints &amp; Impact Models.
          </h2>
          
          <p className="text-lg text-slate-300 leading-relaxed">
            Exemplary operational architectures illustrating how Fennicy connects models, webhooks, and enterprise tools to eliminate manual bottlenecks.
          </p>

          <div className="flex items-center gap-2 text-xs font-mono text-amber-300/90 bg-amber-950/20 p-2.5 rounded-xl border border-amber-800/40">
            <Info className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>Note: The following reference implementations are conceptual blueprints designed to demonstrate system capabilities and expected operational return on investment.</span>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          {CONCEPT_CASE_STUDIES.map((study) => {
            const isSelected = selectedConcept === study.id;
            return (
              <button
                key={study.id}
                onClick={() => setSelectedConcept(study.id)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  isSelected
                    ? 'bg-[#0d1424] border-cyan-500/80 shadow-lg shadow-cyan-500/10'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono text-cyan-400 font-semibold">
                    {study.badge}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    CONCEPT
                  </span>
                </div>
                <div className="text-sm font-bold text-white">
                  {study.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Concept Showcase Card */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0c101b] border border-slate-700/80 shadow-2xl backdrop-blur-xl space-y-8">
          
          {/* Header of Concept */}
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-800 gap-4">
            <div>
              <div className="inline-block text-[11px] font-mono font-bold text-cyan-400 bg-cyan-950/40 px-2.5 py-0.5 rounded border border-cyan-800 mb-2">
                {activeStudy.badge} — CONCEPTUAL BLUEPRINT
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                {activeStudy.title}
              </h3>
              <p className="text-xs font-mono text-slate-400 mt-1">
                Target Sector: {activeStudy.industry}
              </p>
            </div>

            <button
              onClick={() => onImplementConcept(activeStudy.title)}
              className="self-start md:self-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-md"
            >
              <span>Deploy Similar System</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Problem vs AI System Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-red-950/15 border border-red-900/30 space-y-2">
              <span className="text-xs font-mono text-red-400 font-bold uppercase tracking-wider block">
                Problem:
              </span>
              <p className="text-sm text-slate-300 leading-relaxed">
                {activeStudy.problem}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-cyan-950/15 border border-cyan-900/30 space-y-2">
              <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider block">
                AI System:
              </span>
              <p className="text-sm text-slate-300 leading-relaxed">
                {activeStudy.aiSystem}
              </p>
            </div>
          </div>

          {/* Automation Flow & Architecture */}
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <span className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider block">
              Automation Pipeline:
            </span>
            <p className="text-xs sm:text-sm font-mono text-cyan-300 leading-relaxed bg-black/40 p-3 rounded-xl border border-slate-800">
              {activeStudy.automation}
            </p>
          </div>

          {/* Expected Operational Impact (3 Metric Cards) */}
          <div className="space-y-3">
            <span className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider block">
              Expected Operational Impact:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {activeStudy.expectedOperationalImpact.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono mb-1">
                    {item.metric}
                  </div>
                  <div className="text-xs text-slate-300">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
