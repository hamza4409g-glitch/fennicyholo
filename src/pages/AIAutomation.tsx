import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Workflow,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Zap,
  TrendingUp,
  MessageSquare,
  Mail,
  Calendar,
  Database,
  FileText,
  Boxes,
  BarChart3,
  Globe,
  Bot,
  Layers,
  ChevronRight,
  ShieldCheck,
  Send,
  RefreshCw,
  Bell
} from 'lucide-react';

export const AIAutomation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sales' | 'support' | 'operations' | 'marketing'>('sales');

  const automationAreas = [
    {
      id: 'workflow-orchestration',
      title: 'Multi-Step Workflow Orchestration',
      desc: 'Self-healing automation pipelines built on n8n, custom Python microservices, and webhook event busses.',
      icon: Workflow,
      features: [
        'Multi-app state synchronization across ERPs, CRMs, and databases',
        'Unstructured document vision OCR (PDFs, receipts, vendor contracts)',
        'Human-in-the-loop validation checkpoints & Slack/email approval triggers',
        'Automatic retry logic, error isolation, and operational alert dispatch',
      ],
    },
    {
      id: 'sales-lead-automation',
      title: 'Sales & Lead Intake Automation',
      desc: 'Instant lead ingestion, ICP qualification, real-time enrichment, and automated personalized booking cadences.',
      icon: TrendingUp,
      features: [
        'Instant AI qualification based on ideal customer profile (ICP)',
        'Sub-90-second response via dynamic tailored email & SMS',
        'Automated calendar sync and account executive routing',
        'Firmographic enrichment via Apollo, Clearbit, and social APIs',
      ],
    },
    {
      id: 'crm-sync',
      title: 'Deep CRM Automation & Enrichment',
      desc: 'Zero-human data entry with automated deal staging, transcript synthesis, and custom property calculation.',
      icon: Database,
      features: [
        'Bi-directional sync with HubSpot, Salesforce, Pipedrive, and Zoho',
        'Automated call transcript summarization into deal timeline',
        'Predictive deal health scoring and stalled pipeline alerts',
        'Automated contact deduplication and schema normalization',
      ],
    },
    {
      id: 'omnichannel-messaging',
      title: 'Omnichannel Chat & Social Messaging',
      desc: 'Automated 24/7 conversational commerce and support across WhatsApp, Instagram, Messenger, and Telegram.',
      icon: MessageSquare,
      features: [
        'Official WhatsApp Business API integration with interactive buttons',
        'Instagram Direct Message & Facebook Messenger automated intake',
        'Telegram bot automation for alerts, commands, and customer inquiries',
        'Seamless live-agent fallback with preserved conversation context',
      ],
    },
    {
      id: 'order-processing',
      title: 'Order Processing & Financial Operations',
      desc: 'Automated invoice generation, payment reconciliation, purchase order extraction, and inventory coordination.',
      icon: Boxes,
      features: [
        'Vision AI extraction for vendor invoices and packing slips',
        'Automated 3-way matching against purchase orders and bank records',
        'Stripe / QuickBooks / Xero automated billing workflows',
        'Inventory threshold monitoring with supplier reorder triggers',
      ],
    },
    {
      id: 'reporting-intelligence',
      title: 'Automated Reporting & Telemetry',
      desc: 'Synthesized daily executive digests, KPI anomaly alerts, and automated cross-department metric rollups.',
      icon: BarChart3,
      features: [
        'Natural-language-to-SQL automated queries across databases',
        'Daily automated Slack/email briefings for executive leadership',
        'Anomaly detection flagging unusual spikes in churn or error rates',
        'Automated monthly board deck metric compilation',
      ],
    },
  ];

  const workflowTabs = {
    sales: {
      title: 'AI Inbound Sales Pipeline',
      steps: [
        { label: 'Form Ingestion', tool: 'Website / WhatsApp Webhook', desc: 'Prospect submits inquiry with company name and requirements' },
        { label: 'AI ICP Scoring', tool: 'Fennicy Scoring Model', desc: 'Evaluates budget, timeline, employee count, and technological fit' },
        { label: 'CRM Enrichment', tool: 'HubSpot / Salesforce API', desc: 'Auto-creates contact, enriches company data, and sets deal stage' },
        { label: 'Instant Outreach', tool: 'Dynamic Email / SMS', desc: 'Sends hyper-personalized reply with direct booking link in < 90s' },
      ],
      impact: 'Reduces lead response latency from 18 hours to 90 seconds, lifting meeting booking rates by 42%.',
    },
    support: {
      title: 'Omnichannel Customer Support Bot',
      steps: [
        { label: 'Message Ingestion', tool: 'WhatsApp / Web Chat', desc: 'Customer asks question regarding order status or technical policy' },
        { label: 'Vector RAG Query', tool: 'Pinecone + SOP Index', desc: 'Retrieves verified internal documentation and company return rules' },
        { label: 'Database Action', tool: 'Shopify / ERP API', desc: 'Checks live tracking status and validates customer identity' },
        { label: 'Resolution / Handoff', tool: 'Autonomous Response', desc: 'Resolves request instantly or routes edge-cases to human rep with summary' },
      ],
      impact: 'Resolves 70%+ of tier-1 inquiries autonomously with sub-second response times 24/7.',
    },
    operations: {
      title: 'Supplier Invoice & Order Sync',
      steps: [
        { label: 'PDF Invoice Received', tool: 'Inbox Listener', desc: 'Vendor emails multi-page PDF invoice attachment' },
        { label: 'Vision Model OCR', tool: 'Multimodal Vision AI', desc: 'Extracts line items, tax IDs, unit costs, and purchase order numbers' },
        { label: 'ERP Reconciliation', tool: 'Accounting API', desc: 'Matches invoice items against warehouse receiving logs' },
        { label: 'Approval Gateway', tool: 'Slack Interactive Button', desc: 'Alerts Ops Lead with single-click approval to authorize payment' },
      ],
      impact: 'Cuts manual data entry by 94% with zero human transcription errors.',
    },
    marketing: {
      title: 'Omnichannel Content Repurposing',
      steps: [
        { label: 'Raw Asset Ingest', tool: 'Video / Audio / Article', desc: 'Long-form podcast, webinar, or technical case study uploaded' },
        { label: 'Semantic Extraction', tool: 'Claude 3.5 / Gemini', desc: 'Extracts core arguments, high-impact quotes, and actionable takeaways' },
        { label: 'Platform Formatting', tool: 'Multi-Format Engine', desc: 'Generates Twitter threads, LinkedIn posts, email newsletters & summaries' },
        { label: 'CMS Auto-Schedule', tool: 'Buffer / Typefully API', desc: 'Drafts queue directly in social scheduling tools for human review' },
      ],
      impact: 'Produces 10x content output from a single source asset without sacrificing editorial voice.',
    },
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#080a0f] text-slate-100">
      {/* Page Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>Autonomous Process Architecture</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            AI Workflow Automation Systems
          </h1>
          <p className="mt-4 text-lg text-slate-400 leading-relaxed">
            Eliminate repetitive operational friction. We connect your software tools, databases, and communication channels into reliable event-driven systems that run 24/7.
          </p>
        </div>
      </section>

      {/* Interactive Workflow Visualizer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-slate-900/90 to-slate-950/95 border border-cyan-500/30 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
                Architecture Blueprint
              </span>
              <h2 className="text-2xl font-bold text-white mt-1">
                {workflowTabs[activeTab].title}
              </h2>
            </div>

            {/* Tab Controls */}
            <div className="flex flex-wrap gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('sales')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  activeTab === 'sales' ? 'bg-cyan-500 text-black font-bold shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                Sales Pipeline
              </button>
              <button
                onClick={() => setActiveTab('support')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  activeTab === 'support' ? 'bg-cyan-500 text-black font-bold shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                Support Bot
              </button>
              <button
                onClick={() => setActiveTab('operations')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  activeTab === 'operations' ? 'bg-cyan-500 text-black font-bold shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                Operations &amp; Invoicing
              </button>
              <button
                onClick={() => setActiveTab('marketing')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  activeTab === 'marketing' ? 'bg-cyan-500 text-black font-bold shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                Content Automation
              </button>
            </div>
          </div>

          {/* Workflow Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {workflowTabs[activeTab].steps.map((step, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 relative group hover:border-cyan-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-cyan-400 font-semibold">
                      STEP 0{idx + 1}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-1">{step.label}</h4>
                  <div className="text-xs font-mono text-slate-400 mb-3 bg-slate-950/60 px-2 py-1 rounded border border-slate-800/80">
                    {step.tool}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Impact Banner */}
          <div className="mt-8 p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center gap-3 text-xs sm:text-sm text-cyan-200">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>
              <strong>Expected Operational Impact:</strong> {workflowTabs[activeTab].impact}
            </span>
          </div>
        </div>
      </section>

      {/* Core Automation Capabilities Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
            Capabilities
          </span>
          <h2 className="text-3xl font-bold text-white mt-2">
            Comprehensive Automation Modules
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {automationAreas.map((area) => {
            const Icon = area.icon;
            return (
              <div
                key={area.id}
                className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-cyan-500/40 transition-all flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{area.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-6">
                    {area.desc}
                  </p>

                  <div className="space-y-2 border-t border-slate-800/80 pt-4">
                    {area.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800/80">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-mono font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>Request This Pipeline</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-900">
        <div className="p-10 rounded-3xl bg-gradient-to-r from-slate-900 via-[#0b1424] to-slate-900 border border-cyan-500/30 text-center space-y-6">
          <h3 className="text-3xl font-bold text-white max-w-2xl mx-auto">
            Ready to automate your most time-consuming business processes?
          </h3>
          <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
            Our engineers will map your current manual steps, design the automated data flow, and deliver a production-ready workflow in weeks.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all"
            >
              <span>Build Your Automation System</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
