import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Bot,
  Workflow,
  Database,
  Globe2,
  Building2,
  Cpu,
  Zap,
  Activity,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Layers,
  Sparkles,
  RefreshCw,
  Terminal,
  Server
} from 'lucide-react';

interface SystemNode {
  id: string;
  name: string;
  category: string;
  icon: React.ElementType;
  status: 'ACTIVE' | 'PROCESSING' | 'SYNCED';
  latency: string;
  throughput: string;
  description: string;
  input: string;
  output: string;
  connectedTo: string[];
  techTags: string[];
}

export const InteractiveAIShowcase: React.FC = () => {
  const [activeNodeId, setActiveNodeId] = useState<string>('agent');
  const [pulseCount, setPulseCount] = useState<number>(0);
  const [simulatedLog, setSimulatedLog] = useState<string[]>([]);

  const nodes: SystemNode[] = [
    {
      id: 'agent',
      name: 'Autonomous AI Agent',
      category: 'Intelligence Core',
      icon: Bot,
      status: 'ACTIVE',
      latency: '18ms',
      throughput: '1.4k req/min',
      description: 'Multi-modal cognitive agent with structured JSON outputs, deterministic validation schemas, and real-time reasoning loops.',
      input: 'Unstructured customer inquiry / webhook trigger',
      output: 'Validated decision matrix & tool-call payload',
      connectedTo: ['workflow', 'crm'],
      techTags: ['Llama 3.3', 'GPT-4o', 'vLLM', 'Schema Guard'],
    },
    {
      id: 'workflow',
      name: 'Event Workflow Engine',
      category: 'Orchestration',
      icon: Workflow,
      status: 'PROCESSING',
      latency: '12ms',
      throughput: '4.8k jobs/min',
      description: 'High-throughput visual & microservice workflow orchestration engine handling asynchronous retries, branching logic, and error boundaries.',
      input: 'Agent tool-call & event webhooks',
      output: 'Multi-system synchronized updates & dispatched actions',
      connectedTo: ['agent', 'api', 'business'],
      techTags: ['n8n Engine', 'Temporal', 'BullMQ', 'EventBus'],
    },
    {
      id: 'crm',
      name: 'Lead & CRM Engine',
      category: 'Client Intelligence',
      icon: Database,
      status: 'SYNCED',
      latency: '24ms',
      throughput: '890 syncs/min',
      description: 'Bi-directional real-time synchronization with HubSpot, Salesforce, and custom PostgreSQL data stores with automated deduplication.',
      input: 'Enriched customer metadata & conversation logs',
      output: 'Scored prospect profiles & automated deal stage updates',
      connectedTo: ['agent', 'business'],
      techTags: ['HubSpot API', 'Salesforce', 'Vector Store', 'Dedupe'],
    },
    {
      id: 'api',
      name: 'Secure API Gateway',
      category: 'Interface & Egress',
      icon: Globe2,
      status: 'ACTIVE',
      latency: '8ms',
      throughput: '12.5k req/min',
      description: 'Zero-trust API proxy with automated rate limiting, TLS 1.3 encryption, and private VPC interconnect for strict data residency.',
      input: 'External webhooks, WhatsApp API & REST calls',
      output: 'Authenticated, sanitized operational payloads',
      connectedTo: ['workflow', 'business'],
      techTags: ['GraphQL', 'FastAPI', 'OAuth 2.1', 'Zero Egress'],
    },
    {
      id: 'business',
      name: 'Core Business System',
      category: 'Enterprise Ops',
      icon: Building2,
      status: 'SYNCED',
      latency: '31ms',
      throughput: '2.1k ops/min',
      description: 'Direct operational integrations with SAP, QuickBooks, Stripe, Slack, and internal proprietary relational databases.',
      input: 'Validated workflow execution commands',
      output: 'Invoice generation, inventory reserve, Slack alerts',
      connectedTo: ['workflow', 'crm', 'api'],
      techTags: ['PostgreSQL', 'Stripe', 'Slack Webhooks', 'ERP Bridge'],
    },
  ];

  const activeNode = nodes.find((n) => n.id === activeNodeId) || nodes[0];
  const ActiveIcon = activeNode.icon;

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseCount((prev) => prev + 1);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const logs = [
      `[AUTH] Intercepted payload from Gateway (Node: API) -> 200 OK`,
      `[ROUTING] Handed off to Autonomous Agent (${activeNode.name})`,
      `[GUARDRAIL] Output passed 100% deterministic schema check`,
      `[DISPATCH] Synchronizing with downstream nodes (${activeNode.connectedTo.join(', ')})`,
    ];
    setSimulatedLog(logs);
  }, [activeNodeId, pulseCount]);

  return (
    <section className="relative py-20 bg-gradient-to-b from-[#060c1c] via-[#081226] to-[#060c1c] border-y border-blue-900/30 overflow-hidden">
      {/* Cinematic Blue Atmospheric Lighting */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[350px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[350px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-cyan-400 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
            <span>Interactive Architecture Live Demo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            How Fennicy AI Systems{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 bg-clip-text text-transparent">
              Orchestrate
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Click any node below to inspect real-time data flows, latency guarantees, and integration boundaries across our autonomous systems stack.
          </p>
        </div>

        {/* Interactive Interactive Topology Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left / Top: Interactive Visual Node Grid */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            
            {/* System Nodes Selector Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {nodes.map((node) => {
                const Icon = node.icon;
                const isSelected = activeNodeId === node.id;
                const isConnected = activeNode.connectedTo.includes(node.id);

                return (
                  <button
                    key={node.id}
                    onClick={() => setActiveNodeId(node.id)}
                    className={`text-left p-4.5 rounded-2xl border transition-all duration-300 relative cursor-pointer group ${
                      isSelected
                        ? 'bg-gradient-to-br from-blue-950/80 via-slate-900 to-blue-900/40 border-cyan-400 shadow-xl shadow-cyan-500/20 scale-[1.02]'
                        : isConnected
                        ? 'bg-slate-900/70 border-blue-500/40 hover:border-cyan-500/60 shadow-md shadow-blue-500/10'
                        : 'bg-[#091122]/80 border-blue-950 hover:border-blue-800/80 hover:bg-slate-900/60'
                    }`}
                  >
                    {/* Active Glowing Indicator */}
                    {isSelected && (
                      <div className="absolute top-0 left-4 right-4 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
                    )}

                    <div className="flex items-center justify-between mb-3">
                      <div className={`p-2.5 rounded-xl transition-all ${
                        isSelected
                          ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30'
                          : 'bg-blue-950/80 text-cyan-400 border border-blue-800/50 group-hover:border-cyan-500/40'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="flex items-center gap-2">
                        {isConnected && !isSelected && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-cyan-300 border border-blue-500/30">
                            LINKED
                          </span>
                        )}
                        <span className="flex h-2 w-2 relative">
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                            isSelected ? 'bg-cyan-400' : 'bg-blue-400'
                          }`} />
                          <span className={`relative inline-flex rounded-full h-2 w-2 ${
                            isSelected ? 'bg-cyan-400' : 'bg-blue-500'
                          }`} />
                        </span>
                      </div>
                    </div>

                    <div className="text-[11px] font-mono text-cyan-400/90 uppercase tracking-wider mb-0.5">
                      {node.category}
                    </div>
                    <div className="text-base font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {node.name}
                    </div>

                    <div className="mt-3 flex items-center justify-between pt-2.5 border-t border-blue-900/40 text-[11px] font-mono text-slate-400">
                      <span>Latency: <strong className="text-cyan-300">{node.latency}</strong></span>
                      <span>Flow: <strong className="text-blue-300">{node.throughput}</strong></span>
                    </div>
                  </button>
                );
              })}

              {/* 5th Node spanning or fitting cleanly */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/40 to-slate-900/40 border border-blue-900/40 flex items-center justify-between sm:col-span-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-cyan-400">
                    <Activity className="w-4 h-4 animate-spin text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-semibold text-white">Continuous Mesh Orchestration</div>
                    <div className="text-[11px] text-slate-400">All 5 layers communicate with sub-second event propagation</div>
                  </div>
                </div>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-cyan-300 text-xs font-mono font-medium border border-blue-500/40 transition-colors"
                >
                  <span>Specs</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Live Terminal Stream Simulator */}
            <div className="p-4 rounded-2xl bg-[#040813] border border-blue-900/50 font-mono text-xs text-slate-300 shadow-inner">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-blue-950 text-slate-500 text-[11px]">
                <span className="flex items-center gap-1.5 text-cyan-400 font-semibold">
                  <Terminal className="w-3.5 h-3.5" />
                  LIVE SYSTEM TELEMETRY
                </span>
                <span>STATUS: 200 SYNCHRONIZED</span>
              </div>
              <div className="space-y-1 text-[11px]">
                {simulatedLog.map((log, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-slate-300 truncate">
                    <span className="text-cyan-500">&gt;</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Detailed Node Inspector Surface */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="h-full p-7 rounded-3xl bg-gradient-to-b from-[#0a152e] via-[#081226] to-[#060c1a] border border-blue-500/30 shadow-2xl flex flex-col justify-between space-y-6">
              
              <div className="space-y-5">
                {/* Node Header */}
                <div className="flex items-start justify-between pb-4 border-b border-blue-900/50">
                  <div className="flex items-center gap-3.5">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/30">
                      <ActiveIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase text-cyan-400 font-semibold tracking-wider">
                        {activeNode.category}
                      </span>
                      <h3 className="text-2xl font-bold text-white">{activeNode.name}</h3>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-700/60 font-bold">
                    {activeNode.status}
                  </span>
                </div>

                {/* Node Description */}
                <p className="text-sm text-slate-200 leading-relaxed">
                  {activeNode.description}
                </p>

                {/* Input / Output Contracts */}
                <div className="space-y-3 pt-1">
                  <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-900/60 text-xs">
                    <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase block mb-1">
                      Incoming Event / Ingestion:
                    </span>
                    <span className="text-slate-200">{activeNode.input}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-900/60 text-xs">
                    <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block mb-1">
                      Deterministic Execution / Dispatch:
                    </span>
                    <span className="text-slate-200">{activeNode.output}</span>
                  </div>
                </div>

                {/* Tech Stack Chips */}
                <div>
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-2 font-semibold">
                    Engineered Frameworks &amp; Protocols:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeNode.techTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900/90 text-cyan-300 border border-blue-800/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="pt-4 border-t border-blue-900/50">
                <Link
                  to="/contact"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
                >
                  <span>Architect This Pipeline For Your Team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
