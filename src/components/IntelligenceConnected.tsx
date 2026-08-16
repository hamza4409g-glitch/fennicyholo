import React from 'react';
import {
  Building2,
  Database,
  Cpu,
  Workflow,
  Sparkles,
  ArrowRight,
  ArrowDown,
  Activity,
  Zap,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

interface PipelineNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  detail: string;
  icon: React.ElementType;
  tag: string;
}

export const IntelligenceConnected: React.FC = () => {
  const nodes: PipelineNode[] = [
    {
      id: 'business',
      step: '01',
      title: 'BUSINESS',
      subtitle: 'Core Operations',
      detail: 'Manual bottlenecks & strategic goals',
      icon: Building2,
      tag: 'ORIGIN',
    },
    {
      id: 'data',
      step: '02',
      title: 'DATA',
      subtitle: 'Knowledge Stream',
      detail: 'Clean vector schemas & live APIs',
      icon: Database,
      tag: 'INGEST',
    },
    {
      id: 'ai',
      step: '03',
      title: 'AI',
      subtitle: 'Frontier Models',
      detail: 'Multi-modal cognitive reasoning loops',
      icon: Cpu,
      tag: 'INTELLIGENCE',
    },
    {
      id: 'automation',
      step: '04',
      title: 'AUTOMATION',
      subtitle: 'Event Pipelines',
      detail: 'Deterministic multi-app orchestration',
      icon: Workflow,
      tag: 'DISPATCH',
    },
    {
      id: 'results',
      step: '05',
      title: 'RESULTS',
      subtitle: 'Autonomous Value',
      detail: 'Reduced latency & scalable leverage',
      icon: Sparkles,
      tag: 'OUTPUT',
    },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-b from-[#071022] via-[#08152e] to-[#060e20] border-t border-blue-900/40 overflow-hidden">
      {/* Cinematic Blue Glow Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[400px] h-[200px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 text-xs font-mono">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>End-to-End Systems Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-sans">
            INTELLIGENCE, CONNECTED.
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            How disparate enterprise software and proprietary data transform into unified, autonomous execution pipelines.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* DESKTOP PIPELINE: Horizontal Connected Flow with Electric Pulse Animation */}
        {/* ========================================================================= */}
        <div className="hidden xl:block">
          <div className="relative p-8 rounded-3xl bg-gradient-to-r from-[#071329]/90 via-[#0a1835]/90 to-[#071329]/90 border border-blue-500/30 shadow-2xl backdrop-blur-xl">
            
            {/* Background Electric Connection Track */}
            <div className="absolute top-1/2 left-16 right-16 -translate-y-6 h-[2px] bg-gradient-to-r from-blue-900/60 via-cyan-500/40 to-blue-900/60 z-0">
              {/* Traveling Light Pulse */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400 to-transparent w-32 animate-[pulse_3s_ease-in-out_infinite]" />
            </div>

            {/* 5 Nodes Horizontal Array */}
            <div className="grid grid-cols-5 gap-4 relative z-10">
              {nodes.map((node, index) => {
                const Icon = node.icon;
                const isLast = index === nodes.length - 1;

                return (
                  <div key={node.id} className="relative flex flex-col items-center group">
                    
                    {/* Node Glass Card */}
                    <div className="w-full p-5 rounded-2xl bg-[#09152b]/90 hover:bg-[#0c1d3c] border border-blue-900/60 hover:border-cyan-400/60 transition-all duration-300 flex flex-col items-center text-center shadow-lg hover:shadow-cyan-500/20 group-hover:-translate-y-1">
                      
                      {/* Step Tag */}
                      <div className="flex items-center justify-between w-full mb-3">
                        <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/60">
                          {node.tag}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">{node.step}</span>
                      </div>

                      {/* Icon Circle with Glow */}
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 mb-3.5 group-hover:scale-110 group-hover:border-cyan-400 transition-all shadow-inner">
                        <Icon className="w-6 h-6 text-cyan-400" />
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className="text-base font-extrabold text-white tracking-wide mb-0.5 group-hover:text-cyan-200 transition-colors">
                        {node.title}
                      </h3>
                      <p className="text-xs font-mono text-cyan-400/90 mb-2">{node.subtitle}</p>
                      
                      {/* Technical Detail */}
                      <p className="text-[11px] text-slate-300 leading-snug">
                        {node.detail}
                      </p>
                    </div>

                    {/* Desktop Connector Arrow between items */}
                    {!isLast && (
                      <div className="hidden absolute -right-3.5 top-1/2 -translate-y-6 z-20 w-7 h-7 rounded-full bg-[#071329] border border-cyan-500/60 flex items-center justify-center text-cyan-400 shadow-md">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    )}

                  </div>
                );
              })}
            </div>

            {/* Bottom Technical Telemetry Bar */}
            <div className="mt-6 pt-4 border-t border-blue-950 flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="flex items-center gap-2 text-cyan-300">
                <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                DETERMINISTIC DATA CONTINUUM
              </span>
              <span className="text-slate-400">
                End-to-End Latency: Sub-Second Propagation
              </span>
              <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Zero-Loss Ingestion Mesh
              </span>
            </div>

          </div>
        </div>

        {/* ========================================================================= */}
        {/* TABLET / MID-SCREEN PIPELINE (Horizontal / 2-Row Fluid Layout)            */}
        {/* ========================================================================= */}
        <div className="hidden sm:block xl:hidden">
          <div className="p-6 rounded-3xl bg-gradient-to-b from-[#071329] to-[#050e1f] border border-blue-500/30 shadow-2xl space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch">
              {nodes.map((node, idx) => {
                const Icon = node.icon;
                const isLast = idx === nodes.length - 1;

                return (
                  <div key={node.id} className="relative flex flex-col justify-between p-4 rounded-2xl bg-[#09152b]/90 border border-blue-900/60 hover:border-cyan-400/50 transition-all">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[9px] font-mono font-bold text-cyan-400 bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800">
                          {node.tag}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">{node.step}</span>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-2">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="text-sm font-bold text-white mb-0.5">{node.title}</h4>
                      <p className="text-[11px] font-mono text-cyan-300 mb-1.5">{node.subtitle}</p>
                      <p className="text-[11px] text-slate-300 leading-tight">{node.detail}</p>
                    </div>

                    {!isLast && (
                      <div className="hidden md:flex absolute -right-2 top-1/2 -translate-y-1/2 z-10 w-4 h-4 rounded-full bg-cyan-950 border border-cyan-500 items-center justify-center text-cyan-300">
                        <ChevronRight className="w-2.5 h-2.5" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MOBILE PIPELINE: Vertical Flow (320px, 375px, 390px, 414px)               */}
        {/* Business ↓ Data ↓ AI ↓ Automation ↓ Results — NO horizontal overflow      */}
        {/* ========================================================================= */}
        <div className="block sm:hidden">
          <div className="p-4 rounded-2xl bg-gradient-to-b from-[#071329] to-[#040a17] border border-blue-500/30 shadow-xl space-y-3">
            {nodes.map((node, idx) => {
              const Icon = node.icon;
              const isLast = idx === nodes.length - 1;

              return (
                <React.Fragment key={node.id}>
                  {/* Vertical Node Card */}
                  <div className="p-4 rounded-xl bg-[#09152b]/95 border border-blue-900/70 hover:border-cyan-400/50 flex items-start gap-3.5 shadow-md">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 shrink-0 mt-0.5">
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[9px] font-mono font-bold text-cyan-400 bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800">
                          {node.tag}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">STAGE {node.step}</span>
                      </div>
                      
                      <h4 className="text-sm font-bold text-white tracking-wide">{node.title}</h4>
                      <p className="text-[11px] font-mono text-cyan-300 mb-1">{node.subtitle}</p>
                      <p className="text-xs text-slate-300 leading-snug">{node.detail}</p>
                    </div>
                  </div>

                  {/* Downward Vertical Connector */}
                  {!isLast && (
                    <div className="flex flex-col items-center justify-center py-0.5">
                      <div className="w-0.5 h-3 bg-gradient-to-b from-blue-500 to-cyan-400" />
                      <div className="w-5 h-5 rounded-full bg-[#09152b] border border-cyan-400 flex items-center justify-center text-cyan-300 my-0.5 shadow-sm">
                        <ArrowDown className="w-3 h-3 text-cyan-400" />
                      </div>
                      <div className="w-0.5 h-3 bg-gradient-to-b from-cyan-400 to-blue-500" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
