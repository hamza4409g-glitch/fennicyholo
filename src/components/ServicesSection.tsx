import React, { useState } from 'react';
import {
  Compass,
  Workflow,
  Bot,
  Code,
  MessageSquareText,
  TrendingUp,
  Cpu,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Layers,
  FileCheck
} from 'lucide-react';
import { SERVICES_DATA } from '../data/fennicyData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onRequestQuote: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService, onRequestQuote }) => {
  const [filter, setFilter] = useState<string>('all');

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

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'strategy', label: 'Strategy & Architecture' },
    { id: 'automation', label: 'Workflows & Agents' },
    { id: 'enterprise', label: 'Enterprise & Private AI' },
  ];

  const filteredServices = SERVICES_DATA.filter((s) => {
    if (filter === 'all') return true;
    if (filter === 'strategy') return s.id === 'ai-consultancy' || s.id === 'custom-ai-saas';
    if (filter === 'automation') return s.id === 'ai-workflow-automation' || s.id === 'custom-ai-agents' || s.id === 'ai-sales-lead-automation' || s.id === 'ai-chatbots-cx';
    if (filter === 'enterprise') return s.id === 'ai-business-systems' || s.id === 'private-local-ai';
    return true;
  });

  return (
    <section id="services" className="py-24 relative bg-[#090b10] border-t border-slate-800/80">
      {/* Background radial gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-cyan-950/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-xs font-mono text-cyan-400">
            <Layers className="w-3.5 h-3.5" />
            CORE CAPABILITIES
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            AI Built Around Your Business.
          </h2>
          
          <p className="text-lg text-slate-300 leading-relaxed">
            From a single workflow to an entire AI-powered operating system, we design technology around the way your business actually works.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  filter === cat.id
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/25'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid (8 Services) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => {
            const IconComponent = iconMap[service.iconName] || Bot;
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className="group relative rounded-2xl bg-[#0d121d]/90 border border-slate-800/90 hover:border-cyan-500/40 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/30 backdrop-blur-sm"
              >
                {/* Number & Badge */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-slate-400 group-hover:text-cyan-400 transition-colors">
                      {service.number}
                    </span>
                    <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                      {service.badge}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/10 group-hover:border-cyan-500/30 transition-all duration-300 mb-5">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-xs font-mono text-slate-400 mb-3">
                    {service.tagline}
                  </p>

                  {/* Description from prompt */}
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Capabilities List */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-slate-800/80">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold block">
                      Core Scope
                    </span>
                    {service.capabilities.slice(0, 3).map((cap, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectService(service)}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 group/btn"
                  >
                    <span>View Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => onRequestQuote(service.title)}
                    className="px-3 py-1 rounded-md text-[11px] font-medium bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-300 transition-colors"
                  >
                    Request
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner Note */}
        <div className="mt-14 p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-[#0d1424] to-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-left">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Need a blended multi-service architecture?
            </h4>
            <p className="text-sm text-slate-400">
              Most enterprise deployments combine strategy, custom n8n workflows, and private model endpoints.
            </p>
          </div>
          <button
            onClick={() => onRequestQuote('Custom Multi-Service Architecture')}
            className="flex-shrink-0 px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-md shadow-cyan-500/20"
          >
            Design Custom Scope
          </button>
        </div>

      </div>
    </section>
  );
};
