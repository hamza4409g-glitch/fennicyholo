import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Sparkles,
  ArrowRight,
  Workflow,
  Bot,
  Layers,
  Compass,
  Cpu,
  ShieldCheck,
  Search,
  Mail,
  CheckCircle2,
  Terminal,
  FileCode,
  Lock
} from 'lucide-react';

export const Insights: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  const categories = [
    'all',
    'AI Automation',
    'AI Agents',
    'AI SaaS',
    'AI Strategy',
    'Business AI',
    'Technology',
  ];

  const articles = [
    {
      id: 'evaluating-autonomous-agents-production',
      title: 'Architecting Deterministic Guardrails for Autonomous AI Agents',
      category: 'AI Agents',
      readTime: '8 min read',
      tagline: 'Technical Blueprint',
      summary: 'A deep dive into building structured JSON schemas, execution timeouts, permission sandboxes, and automated fallback logic to ensure AI agents operate reliably in production.',
      keyPoints: [
        'Deterministic JSON schema parsing vs. unconstrained natural language outputs',
        'State persistence and long-term memory management in multi-turn dialogues',
        'Tool-calling security and rate-limiting patterns for external APIs',
      ],
    },
    {
      id: 'n8n-vs-custom-python-workflows',
      title: 'Event-Driven Workflow Automation: Choosing Between n8n and Custom Microservices',
      category: 'AI Automation',
      readTime: '6 min read',
      tagline: 'Architecture Guide',
      summary: 'When to leverage visual orchestration engines like n8n for rapid webhook integration versus when to deploy dedicated Python/Node microservices for high-throughput data pipelines.',
      keyPoints: [
        'Throughput, latency, and resource footprint benchmarks',
        'Self-hosting considerations for strict data residency and GDPR compliance',
        'Hybrid architectures combining n8n visual flow with custom container workers',
      ],
    },
    {
      id: 'token-economics-ai-saas',
      title: 'AI SaaS Unit Economics: Managing Token Margins and Semantic Caching',
      category: 'AI SaaS',
      readTime: '10 min read',
      tagline: 'Product Economics',
      summary: 'How to model cost-per-query economics, prevent runaway API expenditures, and implement Redis-based semantic vector caching to slash model costs by up to 60%.',
      keyPoints: [
        'Cost modeling for streaming LLMs with variable prompt and output lengths',
        'Implementing multi-tier caching (exact match, embedding similarity, domain rules)',
        'Designing user tier credit limits and automated throttling policies',
      ],
    },
    {
      id: 'private-open-weight-llm-deployment',
      title: 'Deploying Sovereign AI: Air-Gapped Foundation Models on Private Cloud',
      category: 'Technology',
      readTime: '12 min read',
      tagline: 'Infrastructure Deep Dive',
      summary: 'A guide to provisioning dedicated GPU instances, serving quantized open-weight models (Llama 3, DeepSeek) with vLLM, and guaranteeing zero data egress.',
      keyPoints: [
        'GPU hardware sizing and memory bandwidth requirements for 8B vs. 70B models',
        'vLLM high-throughput continuous batching setup',
        'Zero-egress VPC networking and local vector storage configuration',
      ],
    },
    {
      id: 'identifying-highest-roi-automation',
      title: 'The AI Readiness Matrix: Identifying High-Leverage Operational Bottlenecks',
      category: 'AI Strategy',
      readTime: '7 min read',
      tagline: 'Executive Framework',
      summary: 'A structured evaluation framework for founders and COOs to audit manual business workflows, estimate automation ROI, and prioritize implementation order.',
      keyPoints: [
        'Assessing data cleanliness, API availability, and task repetitiveness',
        'Calculating fully burdened hourly labor costs against implementation investment',
        'Mitigating organizational change management friction during AI adoption',
      ],
    },
    {
      id: 'rag-architecture-enterprise-search',
      title: 'Advanced Retrieval-Augmented Generation (RAG) for Internal Knowledge',
      category: 'Business AI',
      readTime: '9 min read',
      tagline: 'Engineering Guide',
      summary: 'Moving beyond naive chunking: implementing hybrid keyword-vector search, contextual document re-ranking, and metadata filtering for enterprise documentation.',
      keyPoints: [
        'Chunking strategies tailored for technical documentation, contracts, and spreadsheets',
        'BM25 + Vector hybrid retrieval with cross-encoder re-ranking',
        'Preventing hallucinated answers with confidence threshold filters',
      ],
    },
  ];

  const filteredArticles = selectedCategory === 'all'
    ? articles
    : articles.filter((a) => a.category.toLowerCase() === selectedCategory.toLowerCase());

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setEmailSubscribed(true);
    }
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#080a0f] text-slate-100">
      {/* Page Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Technical Research &amp; Engineering Blueprints</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Fennicy Insights &amp; Architecture Hub
          </h1>
          <p className="mt-4 text-lg text-slate-400 leading-relaxed">
            Practical engineering guides, architectural blueprints, and operational frameworks for leaders building autonomous AI systems.
          </p>
        </div>

        {/* Categories Bar */}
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
              {cat === 'all' ? 'All Research' : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              className="p-8 rounded-2xl bg-gradient-to-b from-slate-900/70 to-slate-950/90 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between group shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    {article.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {article.readTime}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors leading-snug">
                  {article.title}
                </h3>
                <div className="text-xs font-mono text-cyan-400/80 mb-3">{article.tagline}</div>
                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  {article.summary}
                </p>

                <div className="space-y-1.5 border-t border-slate-800/80 pt-4 mb-6">
                  <div className="text-[11px] font-mono uppercase text-slate-400 mb-1 font-semibold">
                    Core Engineering Topics:
                  </div>
                  {article.keyPoints.map((kp, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{kp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">Technical Report</span>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
                >
                  <span>Request Full Spec</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Subscription Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-900">
        <div className="p-10 rounded-3xl bg-slate-900/40 border border-slate-800 max-w-3xl mx-auto text-center space-y-6">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mx-auto">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">Subscribe to Fennicy Engineering Dispatches</h3>
            <p className="text-sm text-slate-400 mt-2 max-w-md mx-auto">
              Periodic technical deep-dives on production agent architecture, workflow orchestration, and enterprise AI systems.
            </p>
          </div>

          {emailSubscribed ? (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm font-mono inline-block">
              ✓ You are subscribed to Fennicy technical briefings.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                placeholder="engineering@company.com"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-sm transition-colors shadow-lg shadow-cyan-500/20 shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
