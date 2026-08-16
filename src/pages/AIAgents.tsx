import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bot,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Headphones,
  Search,
  Cpu,
  Mic,
  MessageSquare,
  Network,
  ShieldCheck,
  Zap,
  Terminal,
  Database,
  Layers
} from 'lucide-react';

export const AIAgents: React.FC = () => {
  const [selectedAgent, setSelectedAgent] = useState<string>('sales');

  const agentTypes = [
    {
      id: 'sales',
      title: 'Sales & Inbound AI Agents',
      subtitle: '24/7 Prospect Engagement & Lead Qualification',
      icon: TrendingUp,
      desc: 'Autonomous agents that research prospective companies in real time, evaluate inbound lead fit against your ICP, conduct dynamic qualification dialogues, and schedule appointments directly on your account executives’ calendars.',
      capabilities: [
        'Real-time firmographic & social enrichment during live conversation',
        'Dynamic multi-turn qualification based on budget, urgency, and authority',
        'Direct integration with Google Calendar, Calendly, and CRM deal stages',
        'Automatic generation of comprehensive prospect briefing dossiers before discovery calls',
      ],
      tools: ['HubSpot / Salesforce API', 'Apollo / Clearbit API', 'Google Calendar', 'Slack Webhook'],
      outputMetric: 'Sub-90-second response with 3.4x higher meeting booking rates',
    },
    {
      id: 'support',
      title: 'Autonomous Customer Support Agents',
      subtitle: 'Context-Aware Resolution Across Web & WhatsApp',
      icon: Headphones,
      desc: 'AI support agents grounded in your private documentation and live APIs. They resolve repetitive tier-1 issues instantly, process order inquiries, update customer records, and escalate difficult edge cases to human reps with a structured summary.',
      capabilities: [
        'Vector RAG knowledge retrieval across company SOPs, manuals, and FAQs',
        'Real-time transactional actions (order lookups, address updates, return processing)',
        'Tone alignment tailored to brand guidelines and customer sentiment',
        'Context-preserved human escalation when confidence falls below safety thresholds',
      ],
      tools: ['Pinecone / pgvector', 'Shopify / Stripe API', 'Zendesk / Intercom', 'WhatsApp Business'],
      outputMetric: '70%+ autonomous resolution rate with sub-second latency',
    },
    {
      id: 'research',
      title: 'Autonomous Research & Intelligence Agents',
      subtitle: 'Multi-Source Synthesis & Market Dossiers',
      icon: Search,
      desc: 'Digital research analysts that autonomously execute complex web search trees, crawl regulatory databases, synthesize competitor activities, and compile comprehensive executive briefs with fully verifiable source citations.',
      capabilities: [
        'Automated multi-query decomposition and cross-source verification',
        'Extraction of structured data points from unstructured PDF filings and articles',
        'Continuous monitoring of competitor pricing, press releases, and patent filings',
        'Export to structured Markdown, PDF executive summaries, or Notion databases',
      ],
      tools: ['Web Scraping Clusters', 'Vector Stores', 'Claude 3.5 Sonnet', 'Notion / Drive API'],
      outputMetric: 'Delivers 10-page verified industry briefs in under 4 minutes',
    },
    {
      id: 'internal',
      title: 'Internal Business Operations Agents',
      subtitle: 'Employee Workflow Copilots & Task Dispatchers',
      icon: Cpu,
      desc: 'Autonomous internal copilots deployed directly into Slack or Microsoft Teams. They answer complex employee SOP queries, coordinate cross-department approval chains, generate contract drafts, and query relational databases in natural language.',
      capabilities: [
        'Natural-language-to-SQL querying across Postgres and internal data warehouses',
        'Automated onboarding workflows and task assignment coordination',
        'Boilerplate contract drafting and policy compliance checks',
        'Proactive daily summaries of pending operational approvals',
      ],
      tools: ['PostgreSQL', 'Slack Bolt API', 'Google Docs / Notion', 'Jira / Linear'],
      outputMetric: 'Saves 8+ hours per employee weekly on routine search & task routing',
    },
    {
      id: 'voice',
      title: 'Conversational Voice AI Agents',
      subtitle: 'Ultra-Low Latency Phone & Audio Intelligence',
      icon: Mic,
      desc: 'Real-time voice agents that answer inbound phone calls, schedule appointments, handle customer triage, and conduct outbound customer satisfaction surveys with natural human pacing and sub-500ms voice turnaround.',
      capabilities: [
        'Sub-500ms voice latency utilizing modern WebRTC and streaming speech synthesis',
        'Interruption handling and conversational barge-in support',
        'Live transcription and automatic CRM call note logging',
        'Seamless telephony bridge to human phone lines for complex calls',
      ],
      tools: ['Twilio Voice / SIP', 'WebRTC Pipeline', 'Whisper / Deepgram', 'ElevenLabs / Cartesia'],
      outputMetric: 'Zero wait times on inbound telephone lines 24/7/365',
    },
    {
      id: 'multi-agent',
      title: 'Multi-Agent Collaborative Swarms',
      subtitle: 'Orchestrated Role-Based Problem Solving',
      icon: Network,
      desc: 'Coordinated clusters of specialized agents working together. A Manager Agent decomposes high-level business goals into sequential sub-tasks, dispatches them to Researcher, Writer, and Reviewer agents, and validates the final output against deterministic guardrails.',
      capabilities: [
        'Hierarchical supervisor-worker agent architectures with iterative self-correction',
        'Shared context memory and distributed state synchronization',
        'Deterministic validation loops preventing hallucinated facts or invalid code',
        'Autonomous error recovery and sub-task retry logic',
      ],
      tools: ['LangGraph / CrewAI Logic', 'Redis State Cache', 'Dockerized Code Sandboxes', 'OpenAI o1 / Claude'],
      outputMetric: 'Executes complex 20-step projects with verifiable quality control',
    },
  ];

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#080a0f] text-slate-100">
      {/* Page Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-4">
            <Bot className="w-3.5 h-3.5" />
            <span>Autonomous Intelligence Systems</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Custom AI Agents for Enterprise Scale
          </h1>
          <p className="mt-4 text-lg text-slate-400 leading-relaxed">
            Deploy specialized digital workers capable of reasoning, calling tools, querying private databases, and executing multi-step business tasks autonomously.
          </p>
        </div>
      </section>

      {/* Agents Catalog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agentTypes.map((agent) => {
            const Icon = agent.icon;
            return (
              <div
                key={agent.id}
                className="p-8 rounded-2xl bg-gradient-to-b from-slate-900/70 to-slate-950/90 border border-slate-800 hover:border-blue-500/40 transition-all flex flex-col justify-between group shadow-xl"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">
                    {agent.title}
                  </h2>
                  <p className="text-xs font-mono text-blue-400/90 mb-4">{agent.subtitle}</p>
                  <p className="text-xs text-slate-300 leading-relaxed mb-6">
                    {agent.desc}
                  </p>

                  <div className="space-y-2 border-t border-slate-800/80 pt-4 mb-6">
                    <div className="text-[11px] font-mono uppercase text-slate-400 mb-1 font-semibold">
                      Key Capabilities:
                    </div>
                    {agent.capabilities.map((cap, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/60 mb-6">
                    <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">
                      Tool Integrations:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {agent.tools.map((t, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <div className="text-[11px] font-mono text-emerald-400">
                    ✓ {agent.outputMetric.split('with')[0]}
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    <span>Deploy</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Agent Guardrails & Safety Architecture */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-900">
        <div className="p-10 rounded-3xl bg-slate-900/40 border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-blue-400 font-semibold">
                Reliability Engineering
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Deterministic Guardrails &amp; Tool Security
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Autonomous agents in production require strict guardrails. Fennicy enforces JSON schema validation, tool permission sandboxing, rate limits, and automated fallback thresholds to guarantee zero hallucinations and zero rogue actions.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                to="/contact"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-sm text-center shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all"
              >
                Discuss Agent Deployment
              </Link>
              <Link
                to="/services"
                className="w-full py-3 px-6 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs text-center transition-colors"
              >
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
