import React, { useState } from 'react';
import {
  Cpu,
  Sparkles,
  Zap,
  Workflow,
  MessageSquare,
  Network,
  Database,
  Server,
  Cloud,
  Shield,
  Layers,
  CheckCircle2,
  Info
} from 'lucide-react';
import { TECHNOLOGIES_DATA } from '../data/fennicyData';

export const TechnologySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const iconMap: Record<string, React.ElementType> = {
    Cpu,
    Sparkles,
    Zap,
    Workflow,
    MessageSquare,
    Network,
    Database,
    Server,
    Cloud,
    Shield,
  };

  const categories = [
    'all',
    'Foundation Models',
    'Orchestration & Workflow',
    'Communications & APIs',
    'Data & Infrastructure',
    'Private & Sovereign AI',
  ];

  const filteredTech = TECHNOLOGIES_DATA.filter((tech) => {
    if (activeCategory === 'all') return true;
    return tech.category === activeCategory;
  });

  return (
    <section id="technology" className="py-24 relative bg-[#07090e] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-xs font-mono text-cyan-400">
            <Layers className="w-3.5 h-3.5" />
            INTEGRATIONS &amp; STACK
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Enterprise AI Infrastructure &amp; Tooling.
          </h2>
          
          <p className="text-lg text-slate-300 leading-relaxed">
            We architect solutions across the modern AI ecosystem — choosing the exact models, orchestrators, and database layers that match your performance, cost, and security requirements.
          </p>

          {/* Compliance & Accuracy Disclaimer Note */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/80">
            <Info className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <span>Technologies and platforms Fennicy develops for, integrates with, and deploys on.</span>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat === 'all' ? 'All Integrations' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Technology Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTech.map((item) => {
            const Icon = iconMap[item.iconName] || Cpu;
            return (
              <div
                key={item.name}
                className="group p-6 rounded-2xl bg-[#0c101a] border border-slate-800/90 hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/20 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/10 group-hover:border-cyan-500/30 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-slate-900 text-cyan-400 border border-slate-800">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                    {item.name}
                  </h3>

                  <span className="text-xs font-mono text-slate-400 block mb-3">
                    {item.category}
                  </span>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold block">
                    Supported Workflows:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.useCases.map((uc, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800/80"
                      >
                        {uc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
