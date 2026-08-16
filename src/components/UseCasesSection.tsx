import React, { useState } from 'react';
import {
  TrendingUp,
  Headphones,
  Target,
  Megaphone,
  Sliders,
  DollarSign,
  Users,
  PieChart,
  BookOpen,
  FolderGit2,
  ShoppingBag,
  Building,
  HeartPulse,
  Briefcase,
  ArrowRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { USE_CASES_DATA } from '../data/fennicyData';
import { UseCaseItem } from '../types';

interface UseCasesProps {
  onSelectUseCase: (useCase: UseCaseItem) => void;
}

export const UseCasesSection: React.FC<UseCasesProps> = ({ onSelectUseCase }) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string>('sales');

  const iconComponents: Record<string, React.ElementType> = {
    TrendingUp,
    Headphones,
    Target,
    Megaphone,
    Sliders,
    DollarSign,
    Users,
    PieChart,
    BookOpen,
    FolderGit2,
    ShoppingBag,
    Building,
    HeartPulse,
    Briefcase,
  };

  const categories = [
    { id: 'all', label: 'All 14 Domains' },
    { id: 'Revenue', label: 'Revenue & Growth' },
    { id: 'Operations', label: 'Operations & Support' },
    { id: 'Knowledge', label: 'Knowledge & Data' },
    { id: 'Specialized', label: 'Industry Verticals' },
  ];

  const filteredUseCases = USE_CASES_DATA.filter((item) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'Revenue') return item.category === 'Revenue' || item.category === 'Growth' || item.category === 'Commerce';
    if (activeTab === 'Operations') return item.category === 'Operations' || item.category === 'Efficiency' || item.category === 'Talent';
    if (activeTab === 'Knowledge') return item.category === 'Knowledge' || item.category === 'Intelligence';
    if (activeTab === 'Specialized') return item.category === 'Specialized';
    return true;
  });

  const currentItem = USE_CASES_DATA.find((u) => u.id === selectedId) || USE_CASES_DATA[0];
  const CurrentIcon = iconComponents[currentItem.iconName] || TrendingUp;

  return (
    <section id="use-cases" className="py-24 relative bg-[#090b10] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-xs font-mono text-cyan-400">
            <Target className="w-3.5 h-3.5" />
            BUSINESS APPLICATION
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Where AI Can Work For You.
          </h2>
          
          <p className="text-lg text-slate-300 leading-relaxed">
            Practical AI architectures built for measurable operational leverage across every key department and industry sector.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeTab === cat.id
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Layout: Left (Pills list) / Right (Detailed Blueprint View) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Domain Pills Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-2 gap-2.5 max-h-[580px] overflow-y-auto pr-1">
            {filteredUseCases.map((item) => {
              const Icon = iconComponents[item.iconName] || TrendingUp;
              const isSelected = selectedId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all duration-200 flex items-center gap-3 ${
                    isSelected
                      ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-lg shadow-cyan-500/10'
                      : 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:bg-slate-800/70 hover:border-slate-700'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isSelected
                        ? 'bg-cyan-500 text-slate-950'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold truncate">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Selected Domain Detailed Workflow Card */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0c101b] border border-slate-700/80 shadow-2xl backdrop-blur-xl space-y-6">
              
              {/* Header of card */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <CurrentIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-cyan-400 font-bold uppercase">
                      Department Blueprint
                    </span>
                    <h3 className="text-2xl font-bold text-white">
                      {currentItem.title}
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-900 text-slate-400 border border-slate-800">
                  {currentItem.category}
                </span>
              </div>

              {/* The Pain Point & AI Solution */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-red-950/20 border border-red-900/40">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-red-400 font-bold block mb-1">
                    Operational Friction / Problem:
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {currentItem.painPoint}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-900/40">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-bold block mb-1">
                    Fennicy AI Architecture:
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {currentItem.aiSolution}
                  </p>
                </div>
              </div>

              {/* Automation Steps Flow */}
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold block">
                  Automated Sequence:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentItem.workflow.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/70 border border-slate-800 text-xs text-slate-300">
                      <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-mono text-[10px] flex items-center justify-center font-bold flex-shrink-0">
                        {idx + 1}
                      </span>
                      <span className="truncate">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Impact Metric & Action */}
              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono text-slate-400 block">
                    Expected Operational Metric
                  </span>
                  <span className="text-sm font-bold text-emerald-400">
                    {currentItem.impactMetric}
                  </span>
                </div>

                <button
                  onClick={() => onSelectUseCase(currentItem)}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-md"
                >
                  <span>Implement for {currentItem.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
