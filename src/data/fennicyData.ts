import { ServiceItem, StepItem, UseCaseItem, TechnologyItem, ConceptualCaseStudy, FAQItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'ai-consultancy',
    number: '01',
    title: 'AI Consultancy',
    tagline: 'Strategic advisory & operational roadmap',
    description: 'Identify where AI can create measurable operational, financial, and competitive advantages across your business.',
    capabilities: [
      'Operational AI readiness & bottleneck assessment',
      'Cost-benefit & ROI modeling for automation pipelines',
      'Model selection (commercial vs. open-weight private)',
      'Security, data governance & compliance audit',
    ],
    deliverables: ['Custom AI Implementation Roadmap', 'ROI & Feasibility Matrix', 'Architecture Specification Doc'],
    recommendedFor: 'Founders & Operations Leaders seeking high-leverage AI deployment without wasted R&D.',
    iconName: 'Compass',
    badge: 'Strategy & Advisory'
  },
  {
    id: 'ai-workflow-automation',
    number: '02',
    title: 'AI Workflow Automation',
    tagline: 'End-to-end multi-app automation',
    description: 'Automate repetitive processes, connect your tools, and turn manual workflows into intelligent systems.',
    capabilities: [
      'Complex multi-step n8n & custom script automation',
      'Unstructured document extraction (PDFs, receipts, contracts)',
      'Human-in-the-loop review & approval gates',
      'Self-healing error recovery & alert dispatching',
    ],
    deliverables: ['Production Workflow Engine', 'Webhook & Event Triggers', 'Admin Monitoring Dashboard'],
    recommendedFor: 'Companies bogged down by repetitive manual data transfers and high-friction operations.',
    iconName: 'Workflow',
    badge: 'Core Automation'
  },
  {
    id: 'custom-ai-agents',
    number: '03',
    title: 'Custom AI Agents',
    tagline: 'Autonomous multi-step business workers',
    description: 'Deploy AI agents capable of handling research, customer support, sales, operations, and internal business tasks.',
    capabilities: [
      'Multi-agent collaborative swarms & role-specific logic',
      'Tool-calling & real-time database querying',
      'Long-term context memory & state management',
      'Deterministic output validation & guardrails',
    ],
    deliverables: ['Autonomous Agent Service', 'Tool Execution Integrations', 'Telemetry & Feedback UI'],
    recommendedFor: 'Organizations looking to scale capacity without linear hiring for complex knowledge work.',
    iconName: 'Bot',
    badge: 'Autonomous Systems'
  },
  {
    id: 'custom-ai-saas',
    number: '04',
    title: 'Custom AI SaaS',
    tagline: 'Bespoke AI-powered software products',
    description: 'Turn your business idea or internal process into a custom AI-powered software product.',
    capabilities: [
      'Full-stack React / Node / Python software engineering',
      'Multi-tenant architecture & role-based access control',
      'Billing, subscription & token metering integration',
      'Optimized model streaming & low-latency caching',
    ],
    deliverables: ['Production Web/API Application', 'CI/CD & Cloud Infrastructure', 'Admin Management Suite'],
    recommendedFor: 'Entrepreneurs and established companies monetizing proprietary domain intelligence.',
    iconName: 'Code',
    badge: 'Software Engineering'
  },
  {
    id: 'ai-chatbots-cx',
    number: '05',
    title: 'AI Chatbots & Customer Experience',
    tagline: 'Omnichannel conversational intelligence',
    description: 'Build intelligent customer-facing systems across websites, WhatsApp, social platforms, and other channels.',
    capabilities: [
      'Context-aware knowledge base (RAG) with brand tone matching',
      'WhatsApp Business API & web chat widget deployment',
      'Automated appointment scheduling & order lookups',
      'Seamless human agent fallback & escalation protocols',
    ],
    deliverables: ['Omnichannel Chat Infrastructure', 'Dynamic Knowledge Ingestion', 'Live Agent Handoff Bridge'],
    recommendedFor: 'Businesses receiving high volumes of repetitive inquiries seeking 24/7 instant resolution.',
    iconName: 'MessageSquareText',
    badge: 'Conversational AI'
  },
  {
    id: 'ai-sales-lead-automation',
    number: '06',
    title: 'AI Sales & Lead Automation',
    tagline: 'Intelligent lead intake & pipeline acceleration',
    description: 'Capture, qualify, follow up with, and route leads automatically using AI-powered workflows.',
    capabilities: [
      'Instant AI qualification based on ideal customer profile (ICP)',
      'Dynamic multi-channel personalized email & SMS follow-ups',
      'Automated meeting booking & calendar sync',
      'Real-time enrichment via firmographic & social APIs',
    ],
    deliverables: ['Inbound Lead Orchestration Pipeline', 'Personalized Cadence Engine', 'CRM Sync & Scoring Logic'],
    recommendedFor: 'High-growth B2B and service companies wanting to eliminate slow lead response times.',
    iconName: 'TrendingUp',
    badge: 'Revenue Operations'
  },
  {
    id: 'ai-business-systems',
    number: '07',
    title: 'AI Business Systems',
    tagline: 'Unified operational nervous system',
    description: 'Connect CRM, communication, invoicing, operations, analytics, and AI into one intelligent workflow.',
    capabilities: [
      'Deep two-way CRM integration (HubSpot, Salesforce, Pipedrive)',
      'Automated invoice generation, payment tracking & reconciliation',
      'Executive KPI synthesis & cross-department summaries',
      'Automated inventory & supplier coordination',
    ],
    deliverables: ['Centralized System Orchestrator', 'Cross-System Data Pipelines', 'Executive Analytics Feed'],
    recommendedFor: 'Mid-market businesses suffering from disconnected silos and fragmented software stacks.',
    iconName: 'Cpu',
    badge: 'Enterprise Architecture'
  },
  {
    id: 'private-local-ai',
    number: '08',
    title: 'Private & Local AI',
    tagline: 'Air-gapped & sovereign infrastructure',
    description: 'Deploy private or local AI infrastructure when security, control, or data privacy requires it.',
    capabilities: [
      'On-premise GPU cluster & private VPC server deployment',
      'Open-weight models (Llama 3, DeepSeek, Mistral, Qwen)',
      'Zero-data-egress compliance with strict GDPR / HIPAA controls',
      'Domain fine-tuning & local vector database hosting',
    ],
    deliverables: ['Sovereign AI Deployment', 'Data Boundary & Security Config', 'Benchmarking & Monitoring Stack'],
    recommendedFor: 'Healthcare, financial services, legal, and defense teams with strict regulatory boundaries.',
    iconName: 'ShieldCheck',
    badge: 'Security & Privacy'
  }
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    step: '01',
    title: 'Discover',
    subtitle: 'Deep operational immersion',
    description: 'Understand the business, workflows, bottlenecks, systems and objectives.',
    activities: [
      'Map current manual steps, software tools, and data flows',
      'Identify highest-ROI automation opportunities and time sinks',
      'Define success metrics (hours saved, error reduction, pipeline speed)',
      'Evaluate technical feasibility, data cleanliness, and security constraints'
    ],
    deliverable: 'Operational Blueprint & Technical Feasibility Report',
    timeline: 'Week 1',
    iconName: 'Search'
  },
  {
    step: '02',
    title: 'Design',
    subtitle: 'Architectural blueprint & UX',
    description: 'Architect the AI solution, automation logic, integrations, agents and user experience.',
    activities: [
      'Design end-to-end data schemas and API trigger architectures',
      'Establish system guardrails, fallback thresholds, and human review steps',
      'Select optimal foundation models (commercial vs. private local)',
      'Prototype workflow logic in isolated sandbox environments'
    ],
    deliverable: 'Complete System Architecture & Prompt Engine Specifications',
    timeline: 'Week 2',
    iconName: 'Layers'
  },
  {
    step: '03',
    title: 'Build',
    subtitle: 'Production engineering & integration',
    description: 'Develop and connect AI models, workflows, APIs, databases and business systems.',
    activities: [
      'Write production-grade workflow automation logic (n8n, Python, Node.js)',
      'Connect APIs, webhooks, CRMs, ERPs, and database layers',
      'Implement context retrieval (RAG) and structured output validators',
      'Rigorous stress testing, edge-case hardening, and security tests'
    ],
    deliverable: 'Fully Functional Staging System & Automated Test Suite',
    timeline: 'Weeks 3 — 5',
    iconName: 'Terminal'
  },
  {
    step: '04',
    title: 'Deploy & Optimize',
    subtitle: 'Live launch & continuous tuning',
    description: 'Launch the system, monitor performance and continuously improve it.',
    activities: [
      'Execute staged production rollout with zero downtime',
      'Conduct interactive team training and provide operational manuals',
      'Implement real-time telemetry, latency monitoring, and cost tracking',
      'Continuous prompt tuning, dataset updates, and performance tuning'
    ],
    deliverable: 'Live Production Deployment, Telemetry Dashboard & Operational Support',
    timeline: 'Week 6 & Ongoing',
    iconName: 'Zap'
  }
];

export const AUTOMATION_NODES = [
  { id: 'website', label: 'Website', category: 'Inbound', icon: 'Globe', desc: 'Prospect visits landing page / submits inquiry' },
  { id: 'lead_capture', label: 'Lead Capture', category: 'Ingestion', icon: 'FileText', desc: 'Form webhook / WhatsApp message ingested' },
  { id: 'ai_qualification', label: 'AI Qualification', category: 'Intelligence', icon: 'Sparkles', desc: 'AI evaluates ICP, budget, intent & urgency' },
  { id: 'crm', label: 'CRM', category: 'Database', icon: 'Database', desc: 'Lead record enriched & deal staged in CRM' },
  { id: 'follow_up', label: 'Follow-Up', category: 'Outreach', icon: 'Mail', desc: 'Tailored email / SMS response generated instantly' },
  { id: 'sales', label: 'Sales', category: 'Closing', icon: 'Calendar', desc: 'Meeting scheduled with matching account exec' },
  { id: 'invoice', label: 'Invoice', category: 'Finance', icon: 'Receipt', desc: 'Contract & billing trigger generated automatically' },
  { id: 'operations', label: 'Operations', category: 'Execution', icon: 'Boxes', desc: 'Project workspace provisioned & tasks dispatched' },
  { id: 'analytics', label: 'Analytics', category: 'Insights', icon: 'BarChart3', desc: 'End-to-end attribution & telemetry logged' }
];

export const USE_CASES_DATA: UseCaseItem[] = [
  {
    id: 'sales',
    title: 'Sales',
    category: 'Revenue',
    painPoint: 'Sales reps spend 60% of their time on manual CRM updates and lead research.',
    aiSolution: 'Autonomous pre-call research agents, automated call notes summarization, and instant CRM enrichment.',
    workflow: ['Inbound lead arrives', 'Enrich with company telemetry', 'Generate tailored pitch brief', 'Sync directly to CRM'],
    impactMetric: 'Eliminates 12+ hours/week per rep of manual data entry',
    iconName: 'TrendingUp'
  },
  {
    id: 'customer-support',
    title: 'Customer Support',
    category: 'Operations',
    painPoint: 'Support queues back up with repetitive tier-1 questions while complex issues wait.',
    aiSolution: 'RAG-powered conversational support bots handling 70%+ of tier-1 requests with zero latency.',
    workflow: ['Ticket created', 'Search private docs', 'Synthesize accurate resolution', 'Escalate complex edge cases'],
    impactMetric: 'Sub-second initial response time with 75% resolution rate',
    iconName: 'Headphones'
  },
  {
    id: 'lead-generation',
    title: 'Lead Generation',
    category: 'Growth',
    painPoint: 'Manual prospecting is slow and cold outreach suffers from low personalization.',
    aiSolution: 'AI agents that identify buying signals, extract decision makers, and draft hyper-contextual openers.',
    workflow: ['Monitor market signals', 'Identify target accounts', 'Verify decision makers', 'Draft tailored outreach'],
    impactMetric: '3.4x higher response rates through deep contextual personalization',
    iconName: 'Target'
  },
  {
    id: 'marketing',
    title: 'Marketing',
    category: 'Growth',
    painPoint: 'Repurposing long-form content across channels requires substantial manual effort.',
    aiSolution: 'Automated content repurposing engines that convert webinars, podcasts, and articles into multi-channel campaigns.',
    workflow: ['Ingest raw transcript', 'Extract core insights', 'Format for LinkedIn, X & newsletter', 'Schedule into CMS'],
    impactMetric: '10x content output from a single source asset',
    iconName: 'Megaphone'
  },
  {
    id: 'operations',
    title: 'Operations',
    category: 'Efficiency',
    painPoint: 'Disconnected SaaS tools force employees to act as manual "human copy-paste bridges".',
    aiSolution: 'Bi-directional n8n and API orchestrators that sync state and validate schemas across all tools.',
    workflow: ['Event triggered in App A', 'AI parses & normalizes payload', 'Validates business rules', 'Updates App B & App C'],
    impactMetric: 'Zero human data re-entry with 99.9% sync accuracy',
    iconName: 'Sliders'
  },
  {
    id: 'finance',
    title: 'Finance',
    category: 'Efficiency',
    painPoint: 'Accounts payable teams manually key in invoices and cross-reference bank statements.',
    aiSolution: 'Vision AI document extraction matching purchase orders to invoices and flagging anomalies.',
    workflow: ['Invoice received via email', 'Vision model extracts line items', 'Reconciles against PO', 'Routes for payment approval'],
    impactMetric: '85% reduction in invoice cycle time',
    iconName: 'DollarSign'
  },
  {
    id: 'hr',
    title: 'HR & Recruiting',
    category: 'Talent',
    painPoint: 'Recruiters spend hours screening hundreds of resumes with varying formatting.',
    aiSolution: 'Objective resume parsing against structured rubric criteria and automated candidate screening.',
    workflow: ['Resume uploaded', 'Parse skills & experience', 'Score against role rubric', 'Draft candidate interview guide'],
    impactMetric: 'Cuts initial screening review time by 80%',
    iconName: 'Users'
  },
  {
    id: 'data-reporting',
    title: 'Data & Reporting',
    category: 'Intelligence',
    painPoint: 'Executives wait days for analysts to build SQL queries and compile weekly PDF decks.',
    aiSolution: 'Natural-language-to-SQL agents that auto-generate executive summary digests and anomaly alerts.',
    workflow: ['Query database directly', 'Detect trend variations', 'Generate executive commentary', 'Deliver daily via Slack/email'],
    impactMetric: 'Real-time decision intelligence delivered every morning',
    iconName: 'PieChart'
  },
  {
    id: 'research',
    title: 'Research',
    category: 'Knowledge',
    painPoint: 'Competitive analysis and regulatory research take days of manual web scanning.',
    aiSolution: 'Autonomous research agents that crawl public databases, synthesize findings, and cite sources.',
    workflow: ['Define research objective', 'Execute targeted multi-source queries', 'Deduplicate & cross-verify', 'Generate structured brief'],
    impactMetric: 'Comprehensive industry dossiers in minutes instead of days',
    iconName: 'BookOpen'
  },
  {
    id: 'internal-knowledge',
    title: 'Internal Knowledge',
    category: 'Knowledge',
    painPoint: 'Employees lose 1.8 hours daily looking for policies, specs, and SOPs buried across tools.',
    aiSolution: 'Unified enterprise semantic search index connecting Notion, Slack, Google Drive, and Jira.',
    workflow: ['Employee asks query', 'Semantic search across all drives', 'Answer generated with source links', 'Instant verification'],
    impactMetric: 'Instant verified knowledge retrieval across all company tools',
    iconName: 'FolderGit2'
  },
  {
    id: 'ecommerce',
    title: 'E-commerce',
    category: 'Commerce',
    painPoint: 'Product catalogs require manual copywriting, SEO tags, and multi-language translation.',
    aiSolution: 'Automated catalog enrichment, dynamic pricing adjustment alerts, and personalized recommendation workflows.',
    workflow: ['New SKU ingested', 'Generate high-converting description', 'Auto-tag SEO attributes', 'Publish across storefronts'],
    impactMetric: 'Launch hundreds of new product pages in minutes',
    iconName: 'ShoppingBag'
  },
  {
    id: 'real-estate',
    title: 'Real Estate',
    category: 'Specialized',
    painPoint: 'Inbound buyer/tenant leads go cold when inquiries arrive outside business hours.',
    aiSolution: '24/7 WhatsApp & SMS AI agents that qualify buyers, answer property questions, and book viewings.',
    workflow: ['Listing inquiry received', 'Answer price & amenities instantly', 'Pre-qualify budget & timeline', 'Schedule live showing'],
    impactMetric: '100% immediate response rate for every prospective buyer',
    iconName: 'Building'
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    category: 'Specialized',
    painPoint: 'Medical clinics lose hours to patient intake transcription and appointment scheduling.',
    aiSolution: 'HIPAA-compliant voice and text intake agents that summarize symptoms and automate schedule management.',
    workflow: ['Patient submits intake', 'AI formats clinical summary', 'Verifies insurance eligibility', 'Confirms appointment slot'],
    impactMetric: 'Reduces intake administration by over 65%',
    iconName: 'HeartPulse'
  },
  {
    id: 'professional-services',
    title: 'Professional Services',
    category: 'Specialized',
    painPoint: 'Consultants and legal practices spend disproportionate hours drafting boilerplate agreements.',
    aiSolution: 'Custom contract drafting and redlining assistants that compare terms against internal standards.',
    workflow: ['Draft agreement ingested', 'Scan for non-standard clauses', 'Generate proposed redlines', 'Prepare attorney review sheet'],
    impactMetric: 'Accelerates agreement turnaround from days to hours',
    iconName: 'Briefcase'
  }
];

export const TECHNOLOGIES_DATA: TechnologyItem[] = [
  {
    name: 'OpenAI',
    category: 'Foundation Models',
    description: 'GPT-4o, o1, and specialized reasoning models for structured logic, function calling, and multimodal inputs.',
    useCases: ['Reasoning workflows', 'Structured JSON extraction', 'Complex analysis'],
    badge: 'State-of-the-Art',
    iconName: 'Cpu'
  },
  {
    name: 'Anthropic',
    category: 'Foundation Models',
    description: 'Claude 3.5 Sonnet and Opus for large-context document analysis, nuanced writing, and advanced coding.',
    useCases: ['200k context document parsing', 'Nuanced copywriting', 'Code generation'],
    badge: 'Extended Context',
    iconName: 'Sparkles'
  },
  {
    name: 'Google Gemini',
    category: 'Foundation Models',
    description: 'Gemini 2.0 / 1.5 Flash and Pro for ultra-long context windows, multimodal video/audio parsing, and fast inference.',
    useCases: ['1M+ context analysis', 'Audio & video processing', 'Real-time voice'],
    badge: 'Multimodal Power',
    iconName: 'Zap'
  },
  {
    name: 'n8n',
    category: 'Orchestration & Workflow',
    description: 'Self-hosted and cloud orchestration engine for building complex multi-step automated logic and data pipelines.',
    useCases: ['Complex node logic', 'Self-hosted data security', '500+ prebuilt connectors'],
    badge: 'Visual Orchestration',
    iconName: 'Workflow'
  },
  {
    name: 'WhatsApp Business API',
    category: 'Communications & APIs',
    description: 'Direct conversational commerce, automated customer service, and instant interactive notifications.',
    useCases: ['24/7 customer chat', 'Automated reminders', 'Direct lead qualification'],
    badge: 'Mobile Messaging',
    iconName: 'MessageSquare'
  },
  {
    name: 'REST APIs & Webhooks',
    category: 'Communications & APIs',
    description: 'Custom microservices, event-driven webhooks, and secure integration gateways connecting legacy and modern stacks.',
    useCases: ['Real-time event sync', 'Microservice architecture', 'Legacy tool modernization'],
    badge: 'Custom Middleware',
    iconName: 'Network'
  },
  {
    name: 'Enterprise CRMs',
    category: 'Data & Infrastructure',
    description: 'Deep two-way synchronization with HubSpot, Salesforce, Pipedrive, Zoho, and customized relational schemas.',
    useCases: ['Automated pipeline routing', 'Bi-directional data sync', 'Custom properties'],
    badge: 'Data Layer',
    iconName: 'Database'
  },
  {
    name: 'Modern Databases & Vector Stores',
    category: 'Data & Infrastructure',
    description: 'PostgreSQL, Supabase, Redis, Pinecone, Qdrant, and pgvector for semantic retrieval and high-speed state storage.',
    useCases: ['Semantic RAG search', 'Ephemeral state caching', 'ACID transaction storage'],
    badge: 'Storage & Memory',
    iconName: 'Server'
  },
  {
    name: 'Cloud Infrastructure',
    category: 'Data & Infrastructure',
    description: 'Dockerized microservices, serverless compute, AWS, Google Cloud, and Cloudflare Workers for global low-latency execution.',
    useCases: ['Scalable deployment', 'Edge compute', 'Zero-downtime CI/CD'],
    badge: 'Enterprise Hosting',
    iconName: 'Cloud'
  },
  {
    name: 'Local AI & Sovereign LLMs',
    category: 'Private & Sovereign AI',
    description: 'Llama 3, DeepSeek, Mistral, and vLLM deployed on air-gapped or dedicated GPU instances for absolute data privacy.',
    useCases: ['Zero data egress', 'HIPAA/GDPR compliance', 'Cost-capped high throughput'],
    badge: 'Air-Gapped Privacy',
    iconName: 'Shield'
  }
];

export const CONCEPT_CASE_STUDIES: ConceptualCaseStudy[] = [
  {
    id: 'sales-automation',
    badge: 'Concept Architecture 01',
    title: 'AI Sales Automation — Concept',
    industry: 'B2B Professional Services & SaaS',
    problem: 'An inbound consultancy generates 400+ weekly inquiries but loses 35% of high-intent prospects due to an average 18-hour manual response delay. Reps spend excessive hours manually researching companies and typing preliminary intro emails.',
    aiSystem: 'Fennicy Inbound Pipeline Engine: Event-driven webhook ingestion triggered at form submission, instant AI lead enrichment via public data sources, algorithmic ICP scoring, and dynamic personalized calendar invitation generation within 90 seconds.',
    automation: 'Webhook → Clearbit/Apollo API Enrichment → Gemini / Claude ICP Assessment → HubSpot Stage Assignment → Slack Channel Alert → Dynamic Personalized Email Dispatch with One-Click Calendar Link.',
    expectedOperationalImpact: [
      { metric: '< 90s', label: 'Lead Response Time (down from 18 hrs)' },
      { metric: '+42%', label: 'Qualified Meeting Booking Rate' },
      { metric: '15 hrs', label: 'Saved per sales rep every week' }
    ],
    architectureSteps: [
      'Inbound Form Submission (Webhook Trigger)',
      'Firmographic & Social Profile Auto-Enrichment',
      'AI ICP Evaluation & Intent Classification Engine',
      'Automated CRM Lead Routing & Deal Creation',
      'Personalized Email Generation & Calendar Link Dispatch'
    ]
  },
  {
    id: 'customer-support-agent',
    badge: 'Concept Architecture 02',
    title: 'Customer Support Agent — Concept',
    industry: 'E-commerce & Digital Platforms',
    problem: 'Customer support team receives 1,200+ monthly tickets regarding order tracking, returns, and product compatibility. High wait times during peak hours lead to customer frustration and increased support overhead.',
    aiSystem: 'Fennicy Autonomous CX Resolver: Omnichannel support system deployed across website chat and WhatsApp Business API. Integrates directly with Shopify/ERP and private knowledge bases to resolve order queries and handle returns autonomously.',
    automation: 'Omnichannel Ingestion → Vector RAG Search → Order Status API Check → Autonomous Solution Generation → Customer Approval → Automated Shopify Action / Human Escalation Gate.',
    expectedOperationalImpact: [
      { metric: '72%', label: 'Inquiries Resolved Autonomously' },
      { metric: '0.8s', label: 'Average Response Time 24/7' },
      { metric: '58%', label: 'Reduction in Support Operating Costs' }
    ],
    architectureSteps: [
      'Multi-Channel Ingestion (WhatsApp, Web, Email)',
      'Intent & Emotion Classification Guardrail',
      'Semantic Vector Search across Company SOPs & FAQs',
      'Secure Live Order Database Query & Action Execution',
      'Automated Resolution or Context-Preserved Human Handoff'
    ]
  },
  {
    id: 'operations-automation',
    badge: 'Concept Architecture 03',
    title: 'Business Operations Automation — Concept',
    industry: 'Logistics & Multi-Vendor Operations',
    problem: 'Operations managers spend 25+ hours weekly manually extracting data from supplier PDFs, cross-referencing inventory levels in ERP software, and typing purchase orders across three different platforms.',
    aiSystem: 'Fennicy Enterprise Ops Sync: Intelligent document parsing pipeline that ingests supplier invoices, validates quantities against warehouse thresholds, and automatically coordinates reconciliation and invoice drafts.',
    automation: 'Email Invoice Ingestion → Vision Model OCR & Line-Item Extraction → ERP Inventory Reconciliation → Auto-Draft Purchase Order in Accounting → Slack Notification to Ops Lead for One-Click Approval.',
    expectedOperationalImpact: [
      { metric: '94%', label: 'Reduction in Manual Data Entry' },
      { metric: '0%', label: 'Human Transcription Errors' },
      { metric: '3.5x', label: 'Faster Supplier Order Turnaround' }
    ],
    architectureSteps: [
      'Automated Ingestion of PDF Invoices & Vendor Emails',
      'Multimodal Document Vision Extraction & Validation',
      'Cross-System ERP Inventory Level Verification',
      'Automated Accounting Entry & PO Draft Generation',
      'Human-in-the-Loop Slack Approval Gateway'
    ]
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What does Fennicy do?',
    answer: 'Fennicy is an AI consultancy and AI automation company. We design, build, integrate, and deploy custom AI systems, autonomous agents, workflow automations, and bespoke AI software for businesses looking to solve operational bottlenecks and accelerate growth.',
    category: 'General'
  },
  {
    id: 'faq-2',
    question: 'What types of AI systems can you build?',
    answer: 'We build end-to-end automation pipelines, autonomous multi-step AI agents, conversational customer support systems across Web and WhatsApp, custom AI SaaS products, internal knowledge search engines (RAG), automated lead qualification workflows, and air-gapped private AI deployments.',
    category: 'Capabilities'
  },
  {
    id: 'faq-3',
    question: 'Can you automate our existing business workflows?',
    answer: 'Yes. We specialize in connecting your existing software stack (such as CRMs, ERPs, communication tools, and databases) into cohesive, intelligent workflows. We do not force you to replace tools that are already working; we make them communicate seamlessly.',
    category: 'Workflows'
  },
  {
    id: 'faq-4',
    question: 'Can Fennicy build custom AI software?',
    answer: 'Yes. Our team has deep full-stack software engineering expertise. We build production-ready AI applications, customer-facing web platforms, internal tooling, and SaaS MVPs with modern architectures, authentication, and secure database backends.',
    category: 'Software'
  },
  {
    id: 'faq-5',
    question: 'Can you integrate AI with our existing CRM and tools?',
    answer: 'Absolutely. We regularly integrate with HubSpot, Salesforce, Pipedrive, Google Workspace, Slack, Notion, Stripe, WhatsApp Business API, and any platform offering a REST API or webhook interface.',
    category: 'Integrations'
  },
  {
    id: 'faq-6',
    question: 'Can you build AI chatbots for WhatsApp and websites?',
    answer: 'Yes. We design context-aware, omnichannel conversational agents grounded in your private documentation. These systems handle customer inquiries, qualify leads, schedule appointments, and seamlessly hand off to human agents when required.',
    category: 'Chatbots'
  },
  {
    id: 'faq-7',
    question: 'Can you deploy private or local AI?',
    answer: 'Yes. For clients in regulated sectors like healthcare, finance, or legal services, we deploy open-weight foundation models (such as Llama 3 or DeepSeek) on dedicated private cloud servers or on-premise hardware with zero data egress to third parties.',
    category: 'Security'
  },
  {
    id: 'faq-8',
    question: 'How does an AI automation project start?',
    answer: 'Every project begins with a structured Discovery session where we map your current operations, identify the highest-leverage bottlenecks, and define a clear technical architecture and ROI model before writing a single line of code.',
    category: 'Process'
  }
];
