import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Terminal,
  Activity,
  Cpu,
  Workflow,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Play,
  RotateCw,
  Server,
  Zap
} from 'lucide-react';

interface HeroProps {
  onBuildClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBuildClick }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [executing, setExecuting] = useState(true);
  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([
    'INIT: Neural orchestration engine mounted [v2.8.4]',
    'ROUTING: Inbound webhook verified (Signature: SHA256-OK)',
    'PARSER: Structured JSON payload extracted in 14ms',
    'AI EVAL: Claude 3.5 ICP score calculated -> 94/100 (Tier-1 Enterprise)',
    'EXEC: HubSpot deal created, Slack alert dispatched to #revenue-leads',
  ]);

  const pipelineStages = [
    { label: 'Event Ingestion', icon: Terminal, status: 'Active', latency: '4ms', code: 'POST /webhook/inbound' },
    { label: 'AI Synthesis & OCR', icon: Sparkles, status: 'Active', latency: '420ms', code: 'LLM.extract(schema)' },
    { label: 'Business Logic & Rules', icon: Workflow, status: 'Active', latency: '12ms', code: 'Eval(ICP >= 85)' },
    { label: 'Autonomous Execution', icon: Cpu, status: 'Active', latency: '85ms', code: 'CRM.sync() & Slack.notify()' },
  ];

  useEffect(() => {
    if (!executing) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % pipelineStages.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [executing]);

  const triggerLiveSim = () => {
    const timestamp = new Date().toLocaleTimeString();
    const newLogs = [
      `[${timestamp}] TRIGGER: Manual simulation test payload dispatched`,
      `[${timestamp}] NLP: Vector embedding match 0.963 (Cosine Sim)`,
      `[${timestamp}] AUTONOMOUS: Task scheduled for agent worker-04`,
      `[${timestamp}] COMPLETE: Execution confirmed with zero human intervention`
    ];
    setTelemetryLogs(newLogs);
    setActiveStep(0);
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none mask-radial-gradient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text & Call to Actions */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 shadow-inner">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="text-xs font-mono font-medium text-cyan-300">
                AI Consultancy + AI Automation + Custom Systems
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              AI Systems That{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400">
                Actually Run
              </span>{' '}
              Your Business.
            </h1>

            {/* Supporting Subtext */}
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl font-normal">
              Fennicy designs and deploys intelligent AI systems, workflows, agents, and custom software that automate operations, accelerate growth, and give your team more time to focus on what matters.
            </p>

            {/* CTA Buttons Group */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="hero-primary-cta"
                onClick={onBuildClick}
                className="group relative inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 text-white font-bold text-base shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>Build Your AI System</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                id="hero-secondary-cta"
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 font-semibold text-base transition-all duration-200"
              >
                <span>Explore Services</span>
              </a>
            </div>

            {/* Value Guarantees / Badges */}
            <div className="pt-4 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Enterprise Data Privacy</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Sovereign &amp; Cloud Ready</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Production-Ready Systems</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Technical Visualizer (Opsra-grade UI) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl bg-[#0d121d]/90 border border-slate-700/70 p-5 shadow-2xl shadow-black/80 backdrop-blur-xl">
              
              {/* Header Bar of the Simulation Card */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-xs font-mono text-slate-400 ml-2 font-medium">
                    fennicy-core-orchestrator.ts
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Activity className="w-3 h-3 animate-pulse" /> LIVE
                  </span>
                </div>
              </div>

              {/* Connected Stage Nodes */}
              <div className="py-4 space-y-2.5">
                {pipelineStages.map((stage, idx) => {
                  const IconComponent = stage.icon;
                  const isActive = activeStep === idx;
                  return (
                    <div
                      key={stage.label}
                      onClick={() => setActiveStep(idx)}
                      className={`cursor-pointer flex items-center justify-between p-3 rounded-xl border transition-all duration-200 ${
                        isActive
                          ? 'bg-slate-800/90 border-cyan-500/60 shadow-lg shadow-cyan-500/10 translate-x-1'
                          : 'bg-slate-900/50 border-slate-800/80 hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            isActive
                              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-white flex items-center gap-2">
                            <span>{stage.label}</span>
                            {isActive && (
                              <span className="text-[10px] font-mono text-cyan-400 font-normal">
                                [Processing]
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] font-mono text-slate-400">
                            {stage.code}
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[11px] font-mono text-slate-400">
                          {stage.latency}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Console Output Log */}
              <div className="mt-2 p-3 rounded-xl bg-black/60 border border-slate-800/90 font-mono text-[11px] space-y-1 text-slate-300 overflow-hidden">
                <div className="flex items-center justify-between text-slate-500 text-[10px] pb-1 border-b border-slate-800/50">
                  <span className="flex items-center gap-1">
                    <Terminal className="w-3 h-3 text-cyan-400" /> SYSTEM EXECUTION STREAM
                  </span>
                  <button
                    onClick={triggerLiveSim}
                    className="hover:text-cyan-300 text-slate-400 flex items-center gap-1 text-[10px]"
                    title="Re-run simulation"
                  >
                    <RotateCw className="w-2.5 h-2.5" /> Re-trigger
                  </button>
                </div>
                {telemetryLogs.map((log, index) => (
                  <div key={index} className="truncate flex items-center gap-1 text-slate-400">
                    <span className="text-cyan-400">›</span>
                    <span className={index === telemetryLogs.length - 1 ? 'text-emerald-400 font-medium' : ''}>
                      {log}
                    </span>
                  </div>
                ))}
              </div>

              {/* Live Status Footer */}
              <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-slate-400 px-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                  Status: Operational
                </span>
                <span className="text-slate-400">Avg Latency: 38ms</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
