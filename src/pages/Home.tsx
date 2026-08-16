import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Workflow,
  Bot,
  Code,
  Layers,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Cpu,
  Search,
  PenTool,
  Terminal,
  Rocket,
  Zap,
  Globe2,
  Server
} from 'lucide-react';
import { Hero19 } from '../components/Hero19';
import { FennicyLuminous } from '../components/FennicyLuminous';
import { InteractiveAIShowcase } from '../components/InteractiveAIShowcase';
import { IntelligenceConnected } from '../components/IntelligenceConnected';

export const Home: React.FC = () => {
  // 5 Core Services
  const servicesList = [
    {
      id: 'consultancy',
      title: 'AI Consultancy',
      tagline: 'Strategic Feasibility & Roadmap',
      desc: 'Audit manual bottlenecks, evaluate high-leverage AI opportunities, and architect an executable engineering plan with clear ROI metrics.',
      path: '/services',
      icon: Compass,
      badge: 'Advisory',
    },
    {
      id: 'automation',
      title: 'AI Automation',
      tagline: 'Multi-App & Event Orchestration',
      desc: 'Connect disparate CRMs, ERPs, accounting tools, and communication channels into self-healing, automated event-driven workflows.',
      path: '/ai-automation',
      icon: Workflow,
      badge: 'Orchestration',
    },
    {
      id: 'agents',
      title: 'AI Agents',
      tagline: 'Autonomous 24/7 Operations',
      desc: 'Deploy autonomous cognitive agents that handle customer support, outbound qualification, meeting bookings, and deep technical research.',
      path: '/ai-agents',
      icon: Bot,
      badge: 'Autonomous',
    },
    {
      id: 'custom-ai',
      title: 'Custom AI Systems',
      tagline: 'Proprietary Software & Models',
      desc: 'Engineer tailored machine learning pipelines, semantic search engines (RAG), and air-gapped on-premise foundation models.',
      path: '/custom-ai',
      icon: Code,
      badge: 'Full Stack',
    },
    {
      id: 'ai-saas',
      title: 'AI SaaS Development',
      tagline: 'From Concept to Production MVP',
      desc: 'Build, launch, and scale revenue-generating AI web products with token margin economics, streaming UX, and Stripe billing.',
      path: '/ai-saas',
      icon: Layers,
      badge: 'Commercial',
    },
  ];

  // What We Build: 3 Cinematic Showcases
  const showcases = [
    {
      id: 'showcase-agents',
      category: 'Autonomous Workforce',
      title: 'AI Agents That Drive Revenue & Resolve Inquiries',
      desc: 'Custom-tuned conversational and analytical agents integrated directly into WhatsApp, Slack, Zendesk, and CRMs. They handle lead qualification, appointment booking, and complex multi-step support tickets 24/7.',
      path: '/ai-agents',
      cta: 'Explore AI Agents',
      accentColor: 'from-blue-600 to-cyan-500',
      specs: ['Structured JSON Validation', '24/7 Multi-Channel Ingestion', 'Deterministic Schema Guardrails'],
    },
    {
      id: 'showcase-automation',
      category: 'Orchestration Pipelines',
      title: 'End-to-End Workflow & Data Synchronization',
      desc: 'Eliminate repetitive manual data entry. We design automated microservice workflows with n8n and Python that extract invoice data, reconcile banking feeds, and trigger real-time operational actions.',
      path: '/ai-automation',
      cta: 'Explore Automation Systems',
      accentColor: 'from-cyan-500 to-teal-500',
      specs: ['Sub-Second Event Triggers', 'Enterprise API & Webhook Mesh', 'Automatic Error Recovery'],
    },
    {
      id: 'showcase-products',
      category: 'Commercial AI Engineering',
      title: 'High-Margin AI SaaS & Internal Web Platforms',
      desc: 'Turn proprietary company data or frontier AI capabilities into market-ready SaaS applications. Complete with high-throughput streaming LLM interfaces, semantic caching, and granular usage metering.',
      path: '/ai-saas',
      cta: 'Explore AI SaaS Builds',
      accentColor: 'from-indigo-600 to-blue-500',
      specs: ['Semantic Vector Caching', 'Stripe Usage-Based Metering', 'Sovereign VPC Deployments'],
    },
  ];

  // How Fennicy Works: 4 Simple Steps
  const workflowSteps = [
    {
      step: '01',
      title: 'Discover',
      subtitle: 'Technical Audit & Feasibility',
      desc: 'We map your existing software stack, interview stakeholders, and pinpoint operational bottlenecks with high ROI potential.',
      icon: Search,
    },
    {
      step: '02',
      title: 'Design',
      subtitle: 'System Architecture & Schemas',
      desc: 'We engineer data flow diagrams, security boundaries, model selection frameworks, and deterministic fallback contracts.',
      icon: PenTool,
    },
    {
      step: '03',
      title: 'Build',
      subtitle: 'Full-Stack Implementation',
      desc: 'Our engineers build production-ready agent loops, workflow pipelines, APIs, and interfaces with rigorous automated testing.',
      icon: Terminal,
    },
    {
      step: '04',
      title: 'Deploy',
      subtitle: 'Production Launch & Optimization',
      desc: 'We roll out to your live environment with 24/7 telemetry, rate-limiting guardrails, and ongoing latency optimization.',
      icon: Rocket,
    },
  ];

  // Core Capabilities
  const capabilities = [
    {
      title: 'Custom AI Architecture',
      desc: 'Bespoke machine learning pipelines, semantic reasoning architectures, and fine-tuned models engineered for specific business workflows.',
      icon: Cpu,
    },
    {
      title: 'AI Agent Engineering',
      desc: 'Autonomous multi-modal agents with deterministic tool-calling, strict schema validation, and structured output execution.',
      icon: Bot,
    },
    {
      title: 'Business Workflow Automation',
      desc: 'High-throughput event orchestration synchronizing disparate CRMs, ERPs, databases, and operational webhooks.',
      icon: Workflow,
    },
    {
      title: 'Private AI Deployment Options',
      desc: 'Zero-data-egress architecture, on-premise GPU hosting, and sovereign cloud infrastructure for enterprise privacy.',
      icon: Lock,
    },
    {
      title: 'API & Systems Integration',
      desc: 'Robust API gateways, bi-directional database sync, and secure microservice bridges across legacy and modern software.',
      icon: Globe2,
    },
    {
      title: 'Production-Ready AI Systems',
      desc: 'Engineered for operational resilience with structured error boundaries, continuous telemetry monitoring, and graceful fallback logic.',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#050b18] via-[#071126] to-[#040814] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-100">
      
      {/* 1. HERO 19 */}
      <Hero19 />

      {/* 2. INTERACTIVE FENNICY LUMINOUS SECTION */}
      <FennicyLuminous />

      {/* 3. INTERACTIVE AI SHOWCASE */}
      <InteractiveAIShowcase />

      {/* 3. SERVICES (Only 5 Concise Cards Navigating to Real Dedicated Routes) */}
      <section className="relative py-24 bg-[#071022] border-t border-blue-900/30 overflow-hidden">
        {/* Soft Blue Bloom */}
        <div className="absolute top-1/2 left-1/3 w-[600px] h-[300px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-cyan-400 text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Core Engineering Capabilities</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Specialized AI Services
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Architected for speed, reliability, and measurable operational returns.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-950/80 hover:bg-blue-900/80 border border-blue-700/60 text-cyan-300 hover:text-white text-xs font-mono font-semibold transition-all shrink-0"
            >
              <span>View All 8 Disciplines</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className={`p-7 rounded-2xl bg-gradient-to-b from-[#09142b]/90 to-[#070e1e]/90 border border-blue-900/50 hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between group shadow-xl hover:shadow-cyan-500/10 ${
                    idx === 3 ? 'md:col-span-1 lg:col-span-1' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30 text-cyan-400 group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-blue-950 text-cyan-300 border border-blue-800">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400/80 mb-3">{service.tagline}</p>
                    <p className="text-xs text-slate-300 leading-relaxed mb-6">{service.desc}</p>
                  </div>

                  <div className="pt-4 border-t border-blue-950/80 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400">Dedicated Service Page</span>
                    <Link
                      to={service.path}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-200 group-hover:translate-x-0.5 transition-all"
                    >
                      <span>Explore Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}

            {/* Scoping CTA Card */}
            <div className="p-7 rounded-2xl bg-gradient-to-br from-blue-950/90 via-[#0a1835] to-blue-900/40 border border-cyan-500/40 flex flex-col justify-between shadow-2xl">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold block mb-2">
                  CUSTOM SCOPE
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  Need a Multi-Discipline Architecture?
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed mb-6">
                  Most enterprise deployments blend autonomous agents, event orchestration, and custom database integrations.
                </p>
              </div>

              <Link
                to="/contact"
                className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/25"
              >
                <span>Request Custom Scoping</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 4. INTELLIGENCE, CONNECTED. (Inserted exactly after Services and before What We Build) */}
      <IntelligenceConnected />

      {/* 5. WHAT WE BUILD (3 Cinematic Showcases) */}
      <section className="relative py-24 bg-gradient-to-b from-[#071022] via-[#08152e] to-[#060e20] border-t border-blue-900/40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 text-xs font-mono">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>Production Workflows</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              What We Build
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Three pillars of modern AI software engineered for autonomous operations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {showcases.map((sc, i) => (
              <div
                key={sc.id}
                className="p-8 rounded-3xl bg-[#09142a]/80 border border-blue-900/50 hover:border-cyan-400/40 transition-all duration-300 flex flex-col justify-between group shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest font-semibold">
                      {sc.category}
                    </span>
                    <span className="text-xs font-mono text-blue-400/70">0{i+1}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-200 transition-colors">
                    {sc.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {sc.desc}
                  </p>

                  <div className="space-y-2 mb-8 pt-4 border-t border-blue-950">
                    <div className="text-[10px] font-mono uppercase text-slate-400 font-semibold">
                      Engineering Specs:
                    </div>
                    {sc.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Link
                    to={sc.path}
                    className="w-full py-3.5 rounded-xl bg-blue-950/90 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 text-cyan-300 hover:text-slate-950 border border-blue-800 hover:border-transparent font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    <span>{sc.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. HOW FENNICY WORKS (Discover -> Design -> Build -> Deploy) */}
      <section className="relative py-24 bg-[#060d1d] border-t border-blue-900/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-cyan-400 text-xs font-mono">
              <Workflow className="w-3.5 h-3.5 text-cyan-400" />
              <span>Engineering Lifecycle</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              How Fennicy Works
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              A structured 4-phase delivery framework that takes your system from initial audit to production launch.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.step}
                  className="p-6 rounded-2xl bg-gradient-to-b from-[#09152e]/80 to-[#060e20]/90 border border-blue-900/40 relative overflow-hidden flex flex-col justify-between"
                >
                  {/* Subtle Step Index Watermark */}
                  <span className="absolute top-3 right-4 font-mono text-3xl font-extrabold text-blue-900/20">
                    {step.step}
                  </span>

                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-cyan-400 mb-4">
                      <Icon className="w-5 h-5" />
                    </div>

                    <span className="text-[11px] font-mono text-cyan-400 font-bold uppercase tracking-wider block mb-1">
                      Phase {step.step}
                    </span>

                    <h3 className="text-xl font-bold text-white mb-1">{step.title}</h3>
                    <p className="text-xs font-mono text-slate-400 mb-3">{step.subtitle}</p>
                    <p className="text-xs text-slate-300 leading-relaxed">{step.desc}</p>
                  </div>

                  <div className="pt-4 mt-6 border-t border-blue-950 flex items-center gap-1.5 text-[11px] font-mono text-cyan-400">
                    <span>Step {step.step} of 04</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 7. CAPABILITIES & SYSTEMS ARCHITECTURE (6 Core Capability Pillars) */}
      <section className="relative py-20 bg-gradient-to-b from-[#060d1d] to-[#071126] border-t border-blue-900/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-cyan-400 text-xs font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Technical Foundations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Enterprise AI Capabilities
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Deterministic architectures engineered for privacy, speed, and real-world business integration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-[#09152b]/80 hover:bg-[#0b1b36] border border-blue-900/40 hover:border-cyan-500/40 transition-all flex flex-col justify-between shadow-lg"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-white mb-2">{cap.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{cap.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 8. FINAL CTA: "YOUR BUSINESS HAS WORK TO AUTOMATE." */}
      <section className="relative py-24 bg-gradient-to-b from-[#071126] via-[#0b1b3d] to-[#050b18] border-t border-blue-800/40 overflow-hidden">
        {/* Intense Cyan/Blue Glow Bloom */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[800px] h-[400px] bg-cyan-500/10 rounded-full blur-[160px]" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>Operational Transformation Starts Here</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight uppercase font-mono">
            YOUR BUSINESS HAS WORK TO AUTOMATE.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Stop losing hours to manual bottlenecks. Partner with Fennicy to design, build, and deploy production-grade AI systems tailored to your workflows.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-base shadow-xl shadow-cyan-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Build With Fennicy</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/services"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-blue-950/80 hover:bg-slate-900 border border-blue-700/60 hover:border-cyan-500/50 text-slate-200 hover:text-white font-semibold text-base transition-all flex items-center justify-center"
            >
              <span>Explore All Capabilities</span>
            </Link>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Direct Engineering Consultation
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              Fixed-Scope Deliverable Blueprint
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
              24-Hour Response Guarantee
            </span>
          </div>

        </div>
      </section>

    </div>
  );
};
