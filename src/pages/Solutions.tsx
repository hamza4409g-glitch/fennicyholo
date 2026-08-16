import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building,
  ShoppingBag,
  HeartPulse,
  DollarSign,
  Briefcase,
  Rocket,
  Shield,
  Utensils,
  Megaphone,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Workflow
} from 'lucide-react';

export const Solutions: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const solutions = [
    {
      id: 'real-estate',
      title: 'Real Estate & Property Management',
      category: 'Real Estate',
      icon: Building,
      badge: 'High Impact',
      painPoint: 'Inbound buyer and tenant inquiries sit unanswered for hours outside business hours, losing qualified deals to competitors.',
      aiSolution: 'Autonomous 24/7 WhatsApp and web agents that qualify prospect budgets, answer property amenities/rules from listings, and book in-person viewings directly onto agent calendars.',
      workflow: [
        'Listing inquiry captured via Web, WhatsApp, or Zillow webhook',
        'Instant answers provided on price, square footage, and pet policies',
        'Pre-qualification on move-in timeline, credit tier, and income',
        'Automated calendar sync booking confirmed showing slot with agent',
      ],
      impact: '100% immediate response rate 24/7 and 45% increase in verified showings booked.',
    },
    {
      id: 'ecommerce',
      title: 'E-commerce & Direct-to-Consumer',
      category: 'E-commerce',
      icon: ShoppingBag,
      badge: 'High Volume',
      painPoint: 'Customer support teams are overwhelmed by "Where is my order?" (WISMO) tickets and product catalog enrichment requires huge manual copy effort.',
      aiSolution: 'Omnichannel support agents integrated with Shopify/Klaviyo to resolve order status queries and autonomous catalog enrichment engines that generate SEO-optimized product copy in seconds.',
      workflow: [
        'Customer submits tracking or return inquiry on Web or WhatsApp',
        'AI verifies order ID against live Shopify API and courier tracking',
        'Autonomous return label generation or tracking status delivery',
        'Product SKU ingestion with automated multi-channel copy generation',
      ],
      impact: '72% autonomous resolution of customer tickets with sub-second turnaround.',
    },
    {
      id: 'restaurants',
      title: 'Restaurants & Hospitality',
      category: 'Hospitality',
      icon: Utensils,
      badge: 'Local Commerce',
      painPoint: 'Host staff miss phone calls during dinner rushes, resulting in lost table reservations and catering inquiry drop-offs.',
      aiSolution: 'Voice and WhatsApp booking agents that manage table reservations, answer dietary and menu questions, and route large group/event inquiries to management.',
      workflow: [
        'Inbound phone call or WhatsApp message received during peak rush',
        'Voice AI answers menu, parking, and allergen inquiries smoothly',
        'Checks OpenTable / Resy API for open table slots and confirms reservation',
        'Large event inquiries automatically formatted and sent to General Manager',
      ],
      impact: 'Zero missed phone reservations and 30% reduction in front-of-house phone workload.',
    },
    {
      id: 'healthcare',
      title: 'Healthcare & Medical Practices',
      category: 'Healthcare',
      icon: HeartPulse,
      badge: 'HIPAA & Compliance',
      painPoint: 'Clinical staff spend hours daily transcribing patient intake forms, checking insurance verification, and managing rescheduled appointments.',
      aiSolution: 'HIPAA-compliant conversational intake agents and scheduling bots that collect patient symptom descriptions, pre-verify eligibility, and coordinate appointments.',
      workflow: [
        'Patient accesses secure digital intake prior to consultation',
        'AI summarizes clinical history into standardized EHR notes format',
        'Automated insurance eligibility pre-check triggered via healthcare API',
        'Automated appointment reminder & reschedule coordinator dispatched via SMS',
      ],
      impact: 'Cuts front-desk intake admin by 65% and reduces no-show rates by 38%.',
    },
    {
      id: 'finance',
      title: 'Finance & Accounting Firms',
      category: 'Finance',
      icon: DollarSign,
      badge: 'High Accuracy',
      painPoint: 'Accounts payable teams manually key in thousands of vendor invoices, cross-referencing line items against purchase orders across multiple tools.',
      aiSolution: 'Vision AI document extraction and automated reconciliation pipelines matching bank feeds, invoices, and accounting software.',
      workflow: [
        'Vendor PDF invoices ingested automatically from AP inbox',
        'Vision model extracts line items, tax numbers, and payment terms',
        '3-way automated matching against warehouse PO and bank statement',
        'Automated payment draft generated in QuickBooks / Xero for one-click approval',
      ],
      impact: '85% reduction in invoice processing cycle time with 99.9% data accuracy.',
    },
    {
      id: 'professional-services',
      title: 'Professional Services & Legal',
      category: 'Professional Services',
      icon: Briefcase,
      badge: 'Knowledge Work',
      painPoint: 'Attorneys and consultants waste hundreds of billable hours searching across past client memos and redlining standardized NDAs/MSAs.',
      aiSolution: 'Private semantic search engine (RAG) across historical company dossiers and automated contract redlining assistants.',
      workflow: [
        'Draft client agreement uploaded to internal portal',
        'AI compares clauses against firm standard fallback positions',
        'Generates side-by-side redlines highlighting high-risk liabilities',
        'Consultant searches private document repository for matching historical precedents',
      ],
      impact: 'Accelerates agreement turnaround from 4 days to 45 minutes.',
    },
    {
      id: 'agencies',
      title: 'Marketing & Creative Agencies',
      category: 'Agencies',
      icon: Megaphone,
      badge: 'Scale Capacity',
      painPoint: 'Account managers spend hours manually gathering data across Meta, Google Ads, and TikTok to assemble weekly client slide decks.',
      aiSolution: 'Automated reporting pipelines that ingest ad spend metrics, generate natural-language performance insights, and auto-format presentation decks.',
      workflow: [
        'API connector pulls weekly spend, ROAS, and CTR across all ad accounts',
        'AI synthesizes top-performing creative insights and budget recommendations',
        'Auto-compiles formatted client deck with branded charts and takeaways',
        'Dispatches preview to Account Manager Slack channel for signoff',
      ],
      impact: 'Saves 6+ hours per client account weekly while delivering higher-quality insights.',
    },
    {
      id: 'startups',
      title: 'Startups & Scaleups',
      category: 'Startups',
      icon: Rocket,
      badge: 'Rapid Velocity',
      painPoint: 'Early-stage founders need to rapidly integrate frontier AI features to achieve product-market fit without hiring expensive machine learning PhDs.',
      aiSolution: 'End-to-end full-stack AI engineering, streaming LLM integrations, prompt engineering guardrails, and rapid MVP builds.',
      workflow: [
        'Product architecture definition and token unit economic modeling',
        'Frontend and backend engineering with React, TypeScript, and FastAPI',
        'Integration of prompt pipelines, vector search, and model fallback chains',
        'Production cloud deployment with CI/CD, analytics, and Stripe billing',
      ],
      impact: 'Go from concept to production-ready AI SaaS MVP in under 4 weeks.',
    },
    {
      id: 'enterprise',
      title: 'Enterprise & Multi-National Ops',
      category: 'Enterprise',
      icon: Shield,
      badge: 'Private & Secure',
      painPoint: 'Enterprise organizations face strict compliance and data security barriers preventing the use of public cloud AI services.',
      aiSolution: 'Air-gapped private AI deployments, open-weight foundation models on dedicated VPC clusters, and SOC2/GDPR compliance.',
      workflow: [
        'Security boundary assessment and data classification audit',
        'On-premise GPU cluster or private cloud VPC provisioning',
        'Deployment of fine-tuned open-weight models (Llama 3, DeepSeek) with zero data egress',
        'Enterprise SSO, RBAC, and immutable audit logging integration',
      ],
      impact: 'Full sovereign AI capability with 100% data governance and zero vendor lock-in.',
    },
  ];

  const categories = ['all', 'Real Estate', 'E-commerce', 'Hospitality', 'Healthcare', 'Finance', 'Professional Services', 'Agencies', 'Startups', 'Enterprise'];

  const filteredSolutions = selectedCategory === 'all'
    ? solutions
    : solutions.filter((s) => s.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#080a0f] text-slate-100">
      {/* Page Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tailored Industry Architectures</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Industry Solutions &amp; Use Cases
          </h1>
          <p className="mt-4 text-lg text-slate-400 leading-relaxed">
            Discover how Fennicy builds custom AI automations, autonomous agents, and software architectures tailored to the operational realities of your specific industry.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-slate-900">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono font-medium transition-all ${
                selectedCategory.toLowerCase() === cat.toLowerCase()
                  ? 'bg-cyan-500 text-black font-bold shadow-lg shadow-cyan-500/20'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              {cat === 'all' ? 'All Industries' : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Solutions Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSolutions.map((sol) => {
            const Icon = sol.icon;
            return (
              <div
                key={sol.id}
                className="p-8 rounded-2xl bg-gradient-to-b from-slate-900/70 to-slate-950/90 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between group shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-slate-800 text-cyan-400 border border-slate-700/80">
                      {sol.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {sol.title}
                  </h3>

                  <div className="mb-4 p-3 rounded-xl bg-rose-500/5 border border-rose-500/20 text-xs text-rose-300">
                    <span className="font-semibold block mb-0.5">The Bottleneck:</span>
                    {sol.painPoint}
                  </div>

                  <div className="mb-4 text-xs text-slate-300 leading-relaxed">
                    <span className="font-semibold text-cyan-400 block mb-0.5 font-mono">Fennicy AI Solution:</span>
                    {sol.aiSolution}
                  </div>

                  <div className="space-y-1.5 border-t border-slate-800/80 pt-4 mb-6">
                    <div className="text-[11px] font-mono uppercase text-slate-400 mb-1 font-semibold">
                      Automated Pipeline:
                    </div>
                    {sol.workflow.map((step, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="font-mono text-cyan-400 text-[10px] shrink-0 mt-0.5">0{i+1}.</span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
                  <div className="text-xs font-mono text-emerald-400">
                    ✓ {sol.impact}
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-between p-2.5 rounded-lg bg-slate-800/80 hover:bg-cyan-500/10 text-xs font-semibold text-white group-hover:text-cyan-300 border border-slate-700/60 hover:border-cyan-500/30 transition-all"
                  >
                    <span>Request Custom Industry Solution</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Custom Scoping Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-900">
        <div className="p-10 rounded-3xl bg-slate-900/40 border border-slate-800 text-center space-y-6">
          <h3 className="text-3xl font-bold text-white max-w-2xl mx-auto">
            Don't see your specific industry listed?
          </h3>
          <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
            Our systems architecture methodology applies to any data-driven operational workflow. Book a technical discovery session to map your exact requirements.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all"
            >
              <span>Schedule Operational Discovery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
