import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES_DATA } from '../data/fennicyData';
import { ServiceItem } from '../types';
import {
  Compass,
  Workflow,
  Bot,
  Code,
  MessageSquareText,
  TrendingUp,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Layers,
  Zap,
  Server,
  Database,
  Lock,
  ArrowUpRight
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Compass,
  Workflow,
  Bot,
  Code,
  MessageSquareText,
  TrendingUp,
  Cpu,
  ShieldCheck,
};

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getDetailLink = (id: string) => {
    switch (id) {
      case 'ai-workflow-automation':
      case 'ai-sales-lead-automation':
        return '/ai-automation';
      case 'custom-ai-agents':
      case 'ai-chatbots-cx':
        return '/ai-agents';
      case 'custom-ai-saas':
        return '/ai-saas';
      case 'private-local-ai':
      case 'ai-business-systems':
        return '/custom-ai';
      default:
        return '/contact';
    }
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#080a0f] text-slate-100">
      {/* Page Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Fennicy Engineering &amp; Advisory</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            AI Services &amp; Enterprise Architecture
          </h1>
          <p className="mt-4 text-lg text-slate-400 leading-relaxed">
            From strategic discovery and workflow automation to autonomous agents and bespoke SaaS products, we design and build AI infrastructure that operates reliably in production.
          </p>
        </div>

        {/* Quick Service Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-slate-900">
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80">
            <div className="text-2xl font-bold font-mono text-cyan-400">8 Core</div>
            <div className="text-xs text-slate-400 mt-1">Specialized Service Disciplines</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80">
            <div className="text-2xl font-bold font-mono text-blue-400">24/7</div>
            <div className="text-xs text-slate-400 mt-1">Autonomous Execution &amp; Uptime</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80">
            <div className="text-2xl font-bold font-mono text-indigo-400">Air-Gapped</div>
            <div className="text-xs text-slate-400 mt-1">Private AI &amp; Zero-Egress Options</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80">
            <div className="text-2xl font-bold font-mono text-emerald-400">Deterministic</div>
            <div className="text-xs text-slate-400 mt-1">Strict Guardrails &amp; Validation</div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES_DATA.map((service) => {
            const Icon = iconMap[service.iconName] || Cpu;
            const targetUrl = getDetailLink(service.id);

            return (
              <div
                key={service.id}
                className="p-8 rounded-2xl bg-gradient-to-b from-slate-900/70 to-slate-950/90 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between group shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 group-hover:border-cyan-500/40 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-slate-400 uppercase tracking-wider font-semibold">
                        Service {service.number}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {service.badge}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-xs font-mono text-slate-400 mb-4">{service.tagline}</p>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-2 mb-6 border-t border-slate-800/80 pt-4">
                    <div className="text-xs font-mono uppercase text-slate-400 mb-2 font-semibold">
                      Key Capabilities:
                    </div>
                    {service.capabilities.map((cap, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/60 mb-6">
                    <div className="text-[11px] font-mono uppercase text-slate-400 mb-1">
                      Deliverables:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {service.deliverables.map((del, i) => (
                        <span
                          key={i}
                          className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60"
                        >
                          {del}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <Link
                    to={targetUrl}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>Deep Dive</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <Link
                    to="/contact"
                    className="text-xs font-mono text-slate-400 hover:text-white transition-colors"
                  >
                    Request Scope →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process & Delivery Standard */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-900">
        <div className="p-10 rounded-3xl bg-slate-900/40 border border-slate-800">
          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
              The Fennicy Standard
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-4">
              Deterministic, Secure, Production AI
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              We do not deploy fragile API wrappers or unmonitored scripts. Every system built by Fennicy undergoes rigorous latency profiling, schema validation, fallback routing, and observability telemetry.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/ai-automation"
                className="px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium text-white transition-colors"
              >
                Explore Automation →
              </Link>
              <Link
                to="/contact"
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all"
              >
                Schedule Architecture Call
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
