import React from 'react';
import { Link } from 'react-router-dom';
import {
  Code,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Server,
  Database,
  Lock,
  Boxes,
  Terminal,
  Zap,
  Globe,
  Sliders,
  Laptop
} from 'lucide-react';

export const CustomAI: React.FC = () => {
  const customCategories = [
    {
      title: 'Custom AI Web Applications',
      subtitle: 'Modern Full-Stack Applications Powered by Frontier Models',
      icon: Laptop,
      desc: 'Bespoke customer-facing web applications and client portals designed with React, TypeScript, Node.js/Python backends, and low-latency LLM streaming.',
      features: [
        'Real-time streaming LLM responses with optimistic UI updates',
        'Custom authentication, role-based access control (RBAC), and team management',
        'Interactive data visualizers, canvas renderers, and structured data tables',
        'Production CI/CD, containerized Docker infrastructure, and edge caching',
      ],
    },
    {
      title: 'Internal AI Tools & Dashboards',
      subtitle: 'Proprietary Operational Cockpits for Your Workforce',
      icon: Sliders,
      desc: 'Tailored internal tools that combine data from your internal databases, spreadsheets, and APIs into an intelligent interface with natural language querying and automated actions.',
      features: [
        'Text-to-SQL intelligence allowing non-technical teams to query Postgres/Snowflake',
        'Automated document summarization, anomaly detection, and KPI rollups',
        'Custom workflow dispatchers with single-click human approval triggers',
        'Audit logs, activity telemetry, and granular permission boundaries',
      ],
    },
    {
      title: 'Private AI & Sovereign Infrastructure',
      subtitle: 'Air-Gapped Foundation Models on Dedicated GPU Clusters',
      icon: ShieldCheck,
      desc: 'Deploy open-weight foundation models (Llama 3, DeepSeek, Mistral, Qwen) on dedicated private cloud servers or on-premise hardware with zero data egress to third-party providers.',
      features: [
        'Complete data isolation adhering to strict GDPR, HIPAA, and SOC2 compliance',
        'Domain-specific fine-tuning on proprietary company documents and codebases',
        'Self-hosted vector databases (Qdrant / Milvus / pgvector) behind private VPCs',
        'Predictable, cost-capped infrastructure with zero per-token third-party fees',
      ],
    },
    {
      title: 'Custom AI Middleware & API Microservices',
      subtitle: 'Secure Gateways Connecting Legacy and Frontier AI Systems',
      icon: Terminal,
      desc: 'High-performance backend microservices that handle prompt routing, semantic caching, token rate limiting, and output validation between your legacy systems and AI models.',
      features: [
        'Multi-model fallback routing (e.g., GPT-4o → Claude 3.5 Sonnet → Local Llama)',
        'Semantic Redis caching to cut latency by 80% and lower API operating costs',
        'Strict JSON schema validation and deterministic output formatting',
        'End-to-end latency profiling and telemetry monitoring via OpenTelemetry',
      ],
    },
  ];

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#080a0f] text-slate-100">
      {/* Page Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-4">
            <Code className="w-3.5 h-3.5" />
            <span>Full-Stack AI Engineering</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Custom AI Development &amp; Software
          </h1>
          <p className="mt-4 text-lg text-slate-400 leading-relaxed">
            We engineer bespoke AI applications, internal tools, intelligent dashboards, and sovereign private AI infrastructure tailored to your exact business requirements.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {customCategories.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-gradient-to-b from-slate-900/70 to-slate-950/90 border border-slate-800 hover:border-indigo-500/40 transition-all flex flex-col justify-between group shadow-xl"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-xs font-mono text-indigo-400/90 mb-4">{item.subtitle}</p>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {item.desc}
                  </p>

                  <div className="space-y-2 border-t border-slate-800/80 pt-4 mb-6">
                    <div className="text-[11px] font-mono uppercase text-slate-400 mb-2 font-semibold">
                      Engineering Highlights:
                    </div>
                    {item.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400">Custom Scoping</span>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    <span>Request Proposal</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tech Stack Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-900">
        <div className="p-10 rounded-3xl bg-slate-900/40 border border-slate-800">
          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold">
              Modern Full-Stack Architecture
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-4">
              Engineered with High-Performance Tech
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              We build using React, TypeScript, Next.js, Node.js, FastAPI, PostgreSQL, pgvector, Redis, and Docker. Everything is written cleanly, fully typed, and ready for continuous deployment.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/ai-saas"
                className="px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium text-white transition-colors"
              >
                Explore AI SaaS →
              </Link>
              <Link
                to="/contact"
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/35 transition-all"
              >
                Discuss Custom Project
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
