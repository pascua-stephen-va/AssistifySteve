export type ThemeMode = 'dark' | 'light';

export interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  tagColor: string;
  summary: string;
  scope: string[];
  deliverables: string[];
  icon: string;
  externalUrl?: string;
  externalLabel?: string;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  step: string;
  title: string;
  url: string;
  badge: string;
  summary: string;
  category: string;
  role: string;
  timeline: string;
  stackTags: string[];
  problem: string;
  solution: string;
  outcome: string;
  accent: string;
  accentBorder: string;
  capabilities: string[];
  impactMetric: string;
}

export interface ExplorationItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  imageKey: 'adjust' | 'script' | 'pulse' | 'analytics' | 'scene' | 'arch';
  rotation: string;
}

export interface ToolItem {
  name: string;
  category:
    | 'AI & Copilots'
    | 'Vibe Coding & Dev'
    | 'Cloud Workspaces'
    | 'Work Management'
    | 'CRM & Communications';
  description: string;
  featuredInWorkflow: string;
  proficiencyLevel: string;
}

export interface RecommendationResult {
  primaryTier:
    | 'IT Support & Systems Management'
    | 'Administrative & Operations Support'
    | 'Customer & Client Care'
    | 'AI Vibe Coding & Website Creation';
  tierTag: string;
  matchScore: number;
  executiveSummary: string;
  suggestedTools: string[];
  matchedProject: {
    title: string;
    url: string;
    badge: string;
    reason: string;
  };
  actionRoadmap: {
    step: string;
    phase: string;
    deliverable: string;
  }[];
  detectedPainPoints: string[];
}
