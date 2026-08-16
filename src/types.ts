export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  capabilities: string[];
  deliverables: string[];
  recommendedFor: string;
  iconName: string;
  badge: string;
}

export interface StepItem {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  activities: string[];
  deliverable: string;
  timeline: string;
  iconName: string;
}

export interface UseCaseItem {
  id: string;
  title: string;
  category: string;
  painPoint: string;
  aiSolution: string;
  workflow: string[];
  impactMetric: string;
  iconName: string;
}

export interface TechnologyItem {
  name: string;
  category: 'Foundation Models' | 'Orchestration & Workflow' | 'Communications & APIs' | 'Data & Infrastructure' | 'Private & Sovereign AI';
  description: string;
  useCases: string[];
  badge: string;
  iconName: string;
}

export interface ConceptualCaseStudy {
  id: string;
  badge: string;
  title: string;
  industry: string;
  problem: string;
  aiSystem: string;
  automation: string;
  expectedOperationalImpact: {
    metric: string;
    label: string;
  }[];
  architectureSteps: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  website: string;
  requirements: string;
  scope: string;
  preferredContact: string;
}
