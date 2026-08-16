import React from 'react';
import {
  X,
  CheckCircle2,
  PackageCheck,
  Compass,
  Workflow,
  Bot,
  Code,
  MessageSquareText,
  TrendingUp,
  Cpu,
  ShieldCheck,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestThisService: (title: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  onClose,
  onRequestThisService,
}) => {
  if (!service) return null;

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

  const Icon = iconMap[service.iconName] || Bot;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#0d121e] border border-slate-700/80 shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 flex-shrink-0">
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase">
              Service 0{service.number} • {service.badge}
            </span>
            <h3 className="text-2xl font-bold text-white">
              {service.title}
            </h3>
            <p className="text-xs font-mono text-slate-400">
              {service.tagline}
            </p>
          </div>
        </div>

        {/* Core Description */}
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          {service.description}
        </p>

        {/* Recommended For Box */}
        <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold block">
            Target Fit &amp; Applicability:
          </span>
          <p className="text-xs text-slate-300">
            {service.recommendedFor}
          </p>
        </div>

        {/* Capabilities Checklist */}
        <div className="space-y-2.5">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold block">
            Technical Capabilities &amp; Scope:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {service.capabilities.map((cap, i) => (
              <div key={i} className="flex items-start gap-2 p-2.5 rounded-xl bg-black/40 border border-slate-800/80 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Deliverables */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold block">
            Standard Production Deliverables:
          </span>
          <div className="flex flex-wrap gap-2">
            {service.deliverables.map((del, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-lg bg-cyan-950/40 text-cyan-300 text-xs font-mono border border-cyan-800"
              >
                ✓ {del}
              </span>
            ))}
          </div>
        </div>

        {/* CTA in modal */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white text-xs font-semibold"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onRequestThisService(service.title);
            }}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20"
          >
            <span>Request {service.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
