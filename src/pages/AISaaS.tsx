import React from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Rocket,
  CreditCard,
  Users,
  Shield,
  Server,
  Code,
  Zap,
  Boxes,
  TrendingUp,
  Cpu
} from 'lucide-react';

export const AISaaS: React.FC = () => {
  const saasPhases = [
    {
      phase: 'Phase 01',
      title: 'Strategy & Product Architecture',
      desc: 'Define the core AI value proposition, monetization model, technical feasibility, and proprietary data strategy.',
      items: [
        'AI feature differentiation & moat analysis',
        'Model selection (commercial API vs. self-hosted open weight)',
        'Token economics & cost-per-query margin modeling',
        'Multi-tenant database schema & API blueprint',
      ],
    },
    {
      phase: 'Phase 02',
      title: 'Rapid MVP Engineering',
      desc: 'Build a production-ready Minimum Viable Product with modern UI, streaming responses, and reliable model pipelines.',
      items: [
        'React / TypeScript modern responsive frontend',
        'Node.js / FastAPI backend with asynchronous task queues',
        'Streaming LLM outputs with instant user feedback',
        'Custom prompt orchestration and output validators',
      ],
    },
    {
      phase: 'Phase 03',
      title: 'User Systems & Monetization',
      desc: 'Integrate multi-tenant authentication, organization workspaces, and usage-based Stripe billing.',
      items: [
        'Supabase / Firebase / Auth0 multi-tenant authentication',
        'Stripe billing integration (subscriptions & token credits)',
        'Granular role-based access control (Admin, Member, Viewer)',
        'Team workspace sharing and invitation flows',
      ],
    },
    {
      phase: 'Phase 04',
      title: 'Telemetry, Deployment & Scale',
      desc: 'Launch to production with automated CI/CD, semantic caching, error tracking, and auto-scaling infrastructure.',
      items: [
        'Dockerized deployments on AWS / GCP / Cloudflare edge',
        'Semantic Redis caching to slash token bills by 40-70%',
        'Real-time observability via OpenTelemetry & Sentry',
        'Auto-scaling workers to handle traffic surges smoothly',
      ],
    },
  ];

  const coreFeatures = [
    {
      title: 'Token Metering & Billing',
      desc: 'Built-in credit systems, monthly subscription tiers, and hard caps preventing runaway API costs.',
      icon: CreditCard,
    },
    {
      title: 'Multi-Tenant Architecture',
      desc: 'Strict tenant data isolation with isolated vector namespaces and database row-level security (RLS).',
      icon: Users,
    },
    {
      title: 'Interactive AI Dashboards',
      desc: 'Rich analytical charts, exportable reports, dynamic filters, and real-time generation previews.',
      icon: TrendingUp,
    },
    {
      title: 'Integrated AI Agents',
      desc: 'Embed background worker agents that perform continuous asynchronous tasks for your SaaS users.',
      icon: Cpu,
    },
  ];

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#080a0f] text-slate-100">
      {/* Page Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-4">
            <Rocket className="w-3.5 h-3.5" />
            <span>Product Engineering &amp; Launch</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            AI SaaS Product Development
          </h1>
          <p className="mt-4 text-lg text-slate-400 leading-relaxed">
            Turn your business insight or operational workflow into a market-ready, scalable AI SaaS product. We build end-to-end applications from architecture to deployment.
          </p>
        </div>
      </section>

      {/* 4-Phase Roadmap */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
            Product Lifecycle
          </span>
          <h2 className="text-3xl font-bold text-white mt-2">
            How We Build &amp; Launch Your AI SaaS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {saasPhases.map((p, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-gradient-to-b from-slate-900/70 to-slate-950/90 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between group shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-cyan-400 font-bold tracking-wider px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/20">
                    {p.phase}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  {p.desc}
                </p>

                <div className="space-y-2 border-t border-slate-800/80 pt-4">
                  {p.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core SaaS Infrastructure Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-900">
        <div className="mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
            Production Essentials
          </span>
          <h2 className="text-3xl font-bold text-white mt-2">
            Built-in SaaS Infrastructure
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreFeatures.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-cyan-500/40 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{feat.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-900">
        <div className="p-10 rounded-3xl bg-gradient-to-r from-slate-900 via-[#0a1224] to-slate-900 border border-cyan-500/30 text-center space-y-6">
          <h3 className="text-3xl font-bold text-white max-w-2xl mx-auto">
            Ready to build and monetize your AI product?
          </h3>
          <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
            Schedule a technical advisory session to review product feasibility, token unit economics, and launch timeline.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all"
            >
              <span>Build Your AI SaaS →</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
