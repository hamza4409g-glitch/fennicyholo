import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Workflow,
  Code,
  Layers,
  Zap,
  Target,
  Users,
  Compass,
  Server
} from 'lucide-react';

export const About: React.FC = () => {
  const principles = [
    {
      number: '01',
      title: 'Deterministic AI Over Fragile Wrappers',
      desc: 'We do not build flimsy wrapper scripts that break on unexpected inputs. Every pipeline we engineer uses strict schema validation, structured outputs, and automated fallback logic.',
    },
    {
      number: '02',
      title: 'Systems Thinking & Tool Agnosticism',
      desc: 'We do not force you to discard your existing tech stack. We connect your CRMs, ERPs, databases, and communication channels into one coherent, intelligent operational nervous system.',
    },
    {
      number: '03',
      title: 'Zero Data Compromise & Security First',
      desc: 'Your proprietary operational data and customer records remain yours. We design private VPC deployments, air-gapped open-weight LLMs, and strict zero-data-egress architectures.',
    },
    {
      number: '04',
      title: 'Measurable Operational ROI',
      desc: 'Every system we build is justified by clear financial and operational metrics: hours eliminated, response latency reduced, error rates dropped, and top-line velocity accelerated.',
    },
  ];

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#080a0f] text-slate-100">
      {/* Page Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Fennicy</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Engineering the AI-First Enterprise
          </h1>
          <p className="mt-4 text-lg text-slate-400 leading-relaxed">
            Fennicy is an AI consultancy and software engineering company. We partner with ambitious leaders to architect, deploy, and scale production-grade AI systems that transform operational performance.
          </p>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
              Our Mission
            </span>
            <h2 className="text-3xl font-bold text-white leading-tight">
              Moving beyond hype into deterministic, mission-critical execution.
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              While the world has been inundated with toy chatbots and surface-level demonstrations, real businesses need software that integrates deeply with legacy infrastructure, honors strict security compliance, and works predictably every single day.
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              At Fennicy, we bring rigorous full-stack software engineering discipline to artificial intelligence. We believe the winning companies of the next decade will be those that systematically embed autonomous intelligence across sales, operations, customer support, and product engineering.
            </p>

            <div className="pt-4 flex items-center gap-6 text-sm font-mono text-slate-400">
              <div>
                <span className="text-2xl font-bold text-cyan-400 block">100%</span>
                <span>Code Ownership</span>
              </div>
              <div className="border-l border-slate-800 pl-6">
                <span className="text-2xl font-bold text-blue-400 block">24/7</span>
                <span>Autonomous Ops</span>
              </div>
              <div className="border-l border-slate-800 pl-6">
                <span className="text-2xl font-bold text-indigo-400 block">Zero</span>
                <span>Vendor Lock-in</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 relative overflow-hidden shadow-2xl">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 font-semibold">
                Core Focus Areas
              </div>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">Strategic AI Advisory</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Identifying high-leverage bottlenecks and building clear technical roadmaps before writing code.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                    <Workflow className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">Autonomous Automation</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Connecting APIs, CRMs, ERPs, and databases into reliable self-healing workflows.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                    <Code className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">Custom Software Engineering</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Building full-stack AI SaaS products, internal tools, and private on-premise infrastructure.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Philosophy & Principles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-900">
        <div className="mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
            Our Philosophy
          </span>
          <h2 className="text-3xl font-bold text-white mt-2">
            Engineering Principles We Live By
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {principles.map((p) => (
            <div
              key={p.number}
              className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-cyan-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-2xl font-bold text-cyan-400/60 mb-4 block">
                  {p.number}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{p.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-900">
        <div className="p-10 rounded-3xl bg-gradient-to-r from-slate-900 via-[#0b1424] to-slate-900 border border-cyan-500/30 text-center space-y-6">
          <h3 className="text-3xl font-bold text-white max-w-2xl mx-auto">
            Ready to partner with an engineering-first AI consultancy?
          </h3>
          <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
            Let's discuss your current operational bottlenecks, explore feasible AI architectures, and calculate your automation ROI.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all"
            >
              <span>Build With Fennicy →</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
