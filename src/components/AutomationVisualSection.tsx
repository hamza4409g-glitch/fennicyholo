import React, { useState, useEffect } from 'react';
import {
  Globe,
  FileText,
  Sparkles,
  Database,
  Mail,
  Calendar,
  Receipt,
  Boxes,
  BarChart3,
  Play,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  Activity,
  Zap,
  Terminal
} from 'lucide-react';
import { AUTOMATION_NODES } from '../data/fennicyData';

export const AutomationVisualSection: React.FC = () => {
  const [activeNodeIndex, setActiveNodeIndex] = useState<number | null>(null);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [selectedNodeDetails, setSelectedNodeDetails] = useState<number>(2); // Default to AI Qualification
  const [simLog, setSimLog] = useState<string[]>([
    'SYSTEM READY: 10/10 nodes online with bi-directional webhooks',
    'ORCHESTRATOR: Awaiting trigger event or live simulation input',
  ]);

  const iconComponents: Record<string, React.ElementType> = {
    Globe,
    FileText,
    Sparkles,
    Database,
    Mail,
    Calendar,
    Receipt,
    Boxes,
    BarChart3,
  };

  const startPipelineSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveNodeIndex(0);

    const logs: string[] = [
      'SIMULATION START: Inbound visitor hits pricing page & submits enquiry',
    ];
    setSimLog([...logs]);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < AUTOMATION_NODES.length) {
        setActiveNodeIndex(step);
        setSelectedNodeDetails(step);
        const node = AUTOMATION_NODES[step];
        setSimLog((prev) => [
          ...prev,
          `STAGE ${step + 1} [${node.label}]: ${node.desc}`,
        ]);
      } else {
        clearInterval(interval);
        setIsSimulating(false);
        setSimLog((prev) => [
          ...prev,
          'PIPELINE COMPLETE: Lead qualified, contract sent, workspace active & metrics logged in 1.4 seconds.',
        ]);
      }
    }, 900);
  };

  return (
    <section id="architecture-simulator" className="py-24 relative bg-[#090c14] border-t border-slate-800 overflow-hidden">
      {/* Background Grid & Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-cyan-900/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-xs font-mono text-cyan-400">
            <Activity className="w-3.5 h-3.5" />
            END-TO-END ORCHESTRATION
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Your Business Doesn't Need More Software.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              It Needs Systems That Work Together.
            </span>
          </h2>
          
          <p className="text-lg text-slate-300 leading-relaxed">
            Eliminate isolated SaaS silos. Fennicy connects every stage of your business into a self-executing, data-synchronized operational pipeline.
          </p>

          {/* Simulation Control Button */}
          <div className="pt-4 flex justify-center items-center gap-4">
            <button
              id="run-simulation-btn"
              onClick={startPipelineSimulation}
              disabled={isSimulating}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all duration-200 shadow-lg ${
                isSimulating
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-700 cursor-not-allowed'
                  : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-cyan-500/25'
              }`}
            >
              {isSimulating ? (
                <>
                  <RotateCcw className="w-4 h-4 animate-spin" />
                  <span>Simulating Real-Time Lead Flow...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>Run Live Automation Flow</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* The 10 Connected Node Architecture Visualizer */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0b0f19]/95 border border-slate-800 shadow-2xl backdrop-blur-xl mb-8">
          
          {/* Node Flow Grid / Pipeline */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3 relative">
            {AUTOMATION_NODES.map((node, index) => {
              const IconComp = iconComponents[node.icon] || Sparkles;
              const isActive = activeNodeIndex === index;
              const isSelected = selectedNodeDetails === index;
              
              return (
                <div key={node.id} className="relative flex flex-col items-center">
                  <button
                    onClick={() => {
                      setSelectedNodeDetails(index);
                      setActiveNodeIndex(index);
                    }}
                    className={`w-full p-4 rounded-2xl border text-center transition-all duration-300 flex flex-col items-center gap-2.5 ${
                      isActive
                        ? 'bg-cyan-500/20 border-cyan-400 shadow-lg shadow-cyan-500/30 scale-105'
                        : isSelected
                        ? 'bg-slate-800/90 border-cyan-500/50'
                        : 'bg-slate-900/60 border-slate-800/80 hover:bg-slate-800/60 hover:border-slate-700'
                    }`}
                  >
                    {/* Node Icon */}
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-cyan-500 text-slate-950 font-bold'
                          : isSelected
                          ? 'bg-cyan-950 text-cyan-300 border border-cyan-700'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      <IconComp className="w-5 h-5" />
                    </div>

                    {/* Step Number & Label */}
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block font-semibold">
                        0{index + 1}
                      </span>
                      <span className="text-xs font-bold text-white truncate block">
                        {node.label}
                      </span>
                    </div>

                    {/* Active pulse */}
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping absolute -top-1 -right-1" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Connected Flow Arrow Indicator Banner */}
          <div className="hidden lg:flex items-center justify-between mt-4 px-4 py-2 bg-slate-900/40 rounded-xl border border-slate-800/60 text-[11px] font-mono text-slate-400">
            <span>START: Inbound Capture</span>
            <div className="flex items-center gap-1 text-cyan-400">
              <span>● Autonomous Event-Driven Handshakes ●</span>
              <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            </div>
            <span>END: Continuous Telemetry</span>
          </div>

          {/* Lower Inspector & Live Stream Log */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-slate-800">
            
            {/* Selected Node Detailed Schema */}
            <div className="lg:col-span-6 p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-xs font-mono font-bold">
                    Node 0{selectedNodeDetails + 1}
                  </span>
                  <h4 className="text-base font-bold text-white">
                    {AUTOMATION_NODES[selectedNodeDetails].label}
                  </h4>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  {AUTOMATION_NODES[selectedNodeDetails].category}
                </span>
              </div>

              <p className="text-sm text-slate-300">
                {AUTOMATION_NODES[selectedNodeDetails].desc}
              </p>

              <div className="pt-2 flex flex-wrap gap-2 text-[11px] font-mono text-slate-400">
                <span className="px-2 py-1 rounded bg-black/40 border border-slate-800 text-cyan-300">
                  Trigger: Webhook Payload
                </span>
                <span className="px-2 py-1 rounded bg-black/40 border border-slate-800 text-emerald-300">
                  Validation: Deterministic
                </span>
                <span className="px-2 py-1 rounded bg-black/40 border border-slate-800 text-slate-300">
                  Latency: &lt; 80ms
                </span>
              </div>
            </div>

            {/* Live Terminal Stream Log */}
            <div className="lg:col-span-6 p-5 rounded-2xl bg-black/70 border border-slate-800 font-mono text-xs text-slate-300 space-y-2 max-h-48 overflow-y-auto">
              <div className="flex items-center justify-between text-slate-400 text-[11px] pb-2 border-b border-slate-800">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <Terminal className="w-3.5 h-3.5" />
                  Live Event Bus Stream
                </span>
                <span>Port 443 / TLS 1.3</span>
              </div>

              {simLog.map((log, idx) => (
                <div key={idx} className="flex items-start gap-2 text-slate-300 text-[11px]">
                  <span className="text-cyan-400 select-none">›</span>
                  <span className={idx === simLog.length - 1 ? 'text-emerald-400 font-medium' : ''}>
                    {log}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
