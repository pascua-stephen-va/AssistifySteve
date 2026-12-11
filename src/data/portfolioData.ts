import { PortfolioItem, ServiceItem, ToolItem } from '../types/index.ts';

export const BRAND_DATA = {
  name: 'AssistifySteve',
  fullName: 'Stephen Pascua',
  title: 'IT, Admin VA & AI Vibe Coding Website Builder',
  credibilityAnchor: 'TESDA Virtual Assistant Services Level III Coach / Trainer',
  tagline: 'Simplify. Organize. Automate. Assistified.',
  yearsExperience: '10+',
  valueProposition:
    '10+ years of hands-on experience bridging IT Systems & Technical Support, Executive Operations, AI Vibe Coding & Website Building, and VA Coaching.',
  email: 'steve@webvi.be',
  booking: 'https://cal.com/webvibe/assistifysteve',
  studioUrl: 'https://webvi.be',
  whatsapp: 'https://wa.me/639922442290',
  viber: 'viber://chat?number=%2B639922442290',
  phone: 'tel:+639922442290',
  displayPhone: '+63 992 244 2290',
  social: {
    upwork: 'https://www.upwork.com/freelancers/~010762ea62e477008c',
    linkedin: 'https://www.linkedin.com/in/assistifysteveph',
    facebook: 'https://www.facebook.com/AssistifyStevePH',
    instagram: 'https://www.instagram.com/assistifysteveph/',
  },
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'it-support',
    title: 'IT Support & Systems Management',
    tag: 'Technical Rigor',
    tagColor: 'bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    summary:
      'Robust enterprise technical stewardship: cloud tenant administration, fine-grained access control, SaaS automation, and zero-trust identity policies.',
    scope: [
      'Workspace & Tenant Administration (Google Workspace, Microsoft 365, Azure AD/Entra)',
      'Multi-tiered technical troubleshooting, desktop & cloud environment diagnostics',
      'API & webhook software integrations (Zapier, Make, native platform connectors)',
      'Role-based access control (RBAC), multi-factor authentication (MFA) enforcement',
      'Data security protocols, backup cadence, and safe offboarding runbooks',
    ],
    deliverables: [
      'Tenant Security & Permissions Audit Matrix',
      'Automated App Integration Pipelines',
      'IT Support Ticket SLA Resolution Workflows',
      'Standardized Employee IT Onboarding/Offboarding Checklists',
    ],
    icon: 'Terminal',
  },
  {
    id: 'admin-operations',
    title: 'Administrative & Operations Support',
    tag: 'Executive Ready',
    tagColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    summary:
      'High-bandwidth executive operations: proactive calendar protection, priority inbox filtering, seamless global travel logistics, and bulletproof SOP authoring.',
    scope: [
      'Executive calendar triage, priority scheduling defense, and buffer optimization',
      'Inbox zero methodology, VIP contact escalation, and asynchronous draft replies',
      'End-to-end domestic & international travel itineraries and logistics booking',
      'Authoring comprehensive Standard Operating Procedures (SOPs) with visual playbooks',
      'Cross-functional project coordination and executive board deck preparation',
    ],
    deliverables: [
      'Inbox Zero SLA Filtering System & Rulebook',
      'Dynamic Executive Master Calendar & Time-Block Grid',
      'Living SOP Repository in Notion / Microsoft Loop',
      'Travel Dossiers with Real-Time Itinerary Tracking',
    ],
    icon: 'Briefcase',
  },
  {
    id: 'customer-care',
    title: 'Customer & Client Care',
    tag: 'Relationship Focus',
    tagColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    summary:
      'White-glove client success cadences: responsive multi-channel support, CRM pipeline discipline, empathetic escalation handling, and customer retention systems.',
    scope: [
      'Multi-channel inbound communication (Email, Chat, Helpdesk, WhatsApp, Social)',
      'CRM pipeline administration, lead lifecycle tracking, and lifecycle hygiene',
      'High-touch escalation management and rapid-resolution recovery playbooks',
      'Structured client onboarding sequences and recurring retention check-in cadences',
      'Customer satisfaction scoring (CSAT/NPS) and recurring operational feedback loops',
    ],
    deliverables: [
      'Multi-Tier Customer Support Routing Guide',
      'Cleaned CRM Database with Automated Milestone Triggers',
      'VIP Retention Outreach Calendar & Scripts',
      'Executive Support Performance Scorecard',
    ],
    icon: 'HeartHandshake',
  },
  {
    id: 'web-vibe-coding',
    title: 'AI Vibe Coding & Website Creation',
    tag: 'WebVibe Creative PH',
    tagColor: 'bg-violet-100 text-violet-800 dark:bg-violet-950/80 dark:text-violet-300 border-violet-200 dark:border-violet-800',
    summary:
      'Strategy-led website design, AI vibe coding, and modern web engineering through WebVibe Creative PH—building fast, conversion-focused websites and interactive web apps.',
    scope: [
      'Website Design & Build: flagship marketing sites, storefronts, and custom React platforms (4–6 weeks)',
      'AI Vibe Coding & Rapid Prototyping: transforming concepts and internal workflows into live web applications',
      'Website Refresh: UX & conversion audits, visual modernization, and responsive layout polish (2–3 weeks)',
      'Ongoing Website Care: monthly retainer for iterative landing pages, uptime, speed checks & security updates',
      'Core Web Vitals optimization (< 1.0s mobile target), technical SEO foundations & clean DNS launch',
    ],
    deliverables: [
      'Creative Brief, Sitemap & Interactive Wireframe Prototypes',
      'Custom Responsive Visual System & Production React Codebase',
      'Core Web Vitals, Technical SEO & Analytics Launch QA',
      'Walkthrough Guides, CMS Handoff & Ongoing Website Care',
    ],
    icon: 'Globe',
    externalUrl: 'https://webvi.be',
    externalLabel: 'Visit WebVibe Creative PH',
  },
];

export const FEATURED_WORK: PortfolioItem[] = [
  {
    id: 'task-adjust',
    slug: 'task-adjust',
    step: '01',
    title: 'TaskAdjust',
    url: 'https://taskadjust.webvi.be/',
    badge: 'Internal Financial Engine',
    summary:
      'Internal financial engine to calculate contract cancellations, retainer prorations, client refunds, and billable overtime with automated invoice and spreadsheet exports.',
    category: 'Enterprise Calculations & Audits',
    role: 'System Architect & Developer',
    timeline: 'Production · Live App',
    stackTags: ['React', 'TypeScript', 'Financial Logic', 'CSV/Invoice Export'],
    problem:
      'Manual spreadsheet prorations for mid-cycle cancellations, overtime adjustments, and client refunds often caused billing discrepancies and slow finance sign-offs.',
    solution:
      'Engineered a deterministic browser-based financial engine with rule-validated proration math, transparent breakdown tables, and one-click invoice and spreadsheet exports.',
    outcome:
      'Eliminated calculation errors across client billing adjustments and cut finance audit preparation time down to seconds.',
    accent: 'from-blue-600 to-indigo-600',
    accentBorder: 'hover:border-blue-500/50',
    capabilities: [
      'Contract cancellation and retainer proration calculators across billing cycles',
      'Deterministic client refund breakdowns and billable overtime computation',
      'Audit-ready policy verification before client or payroll approval',
      'Automated invoice generation and clean spreadsheet exports',
    ],
    impactMetric:
      'Calculates contract cancellations, retainer prorations, client refunds, and billable overtime with automated exports',
  },
  {
    id: 'task-script',
    slug: 'task-script',
    step: '02',
    title: 'TaskScript',
    url: 'https://taskscript.webvi.be/',
    badge: 'Prompt & SOP Repository',
    summary:
      'Centralized prompt and SOP repository giving virtual assistants and project managers 1-click access to standardized AI workflows across every department.',
    category: 'AI Workflow & SOP Automation',
    role: 'Workflow Designer & Builder',
    timeline: 'Production · Live App',
    stackTags: ['React', 'TypeScript', 'Prompt Engineering', 'SOP Architecture'],
    problem:
      'Distributed virtual assistants and project managers stored high-performing AI prompts across scattered docs, leading to inconsistent output quality.',
    solution:
      'Built a centralized, searchable repository organizing vetted prompts and living SOPs by department with instant copy-and-launch workflow cards.',
    outcome:
      'Standardized AI execution across operations, admin, and client care while shortening new-hire onboarding ramp time.',
    accent: 'from-indigo-600 to-purple-600',
    accentBorder: 'hover:border-indigo-500/50',
    capabilities: [
      'Centralized cross-department library of vetted prompts and living SOPs',
      '1-click workflow launch tailored for virtual assistants and project managers',
      'Role-organized playbooks eliminating ambiguity during team delegation',
      'Standardized AI execution workflows across operations, admin, and client care',
    ],
    impactMetric:
      '1-click access to standardized AI workflows, prompts, and SOPs across every department',
  },
  {
    id: 'task-pulse',
    slug: 'task-pulse',
    step: '03',
    title: 'TaskPulse',
    url: 'https://taskpulse.webvi.be/',
    badge: 'Client Health & Touchpoint Hub',
    summary:
      'Client health tracker and touchpoint automation hub designed to monitor check-in cadences, flag overdue accounts, and generate tailored Gmail drafts directly from Sheets.',
    category: 'Retention & Client Cadence',
    role: 'Operations & Automation Engineer',
    timeline: 'Production · Live App',
    stackTags: ['React', 'Google Sheets', 'Gmail Automation', 'Retention Ops'],
    problem:
      'High-touch account teams lacked real-time visibility into overdue check-ins, risking silent client churn when follow-up cadences slipped.',
    solution:
      'Created a client health dashboard synced with Google Sheets that automatically flags overdue touchpoints and composes tailored Gmail drafts on demand.',
    outcome:
      'Kept active client rosters on predictable outreach cadences and saved hours of repetitive follow-up drafting each week.',
    accent: 'from-cyan-500 to-violet-600',
    accentBorder: 'hover:border-cyan-500/50',
    capabilities: [
      'Live check-in cadence monitoring across active client rosters',
      'Automated overdue-account flagging before follow-up gaps risk churn',
      'Direct Google Sheets workflow generating tailored Gmail drafts on demand',
      'Structured touchpoint visibility for proactive client retention',
    ],
    impactMetric:
      'Tracks check-in cadences, flags overdue accounts & generates Gmail drafts from Sheets',
  },
  {
    id: 'da-101',
    slug: 'da-101',
    step: '04',
    title: 'Data Analytics 101',
    url: 'https://data-analytics-101.webvi.be/',
    badge: 'Interactive Spreadsheet & SQL Lab',
    summary:
      'Data Analytics 101 is an interactive, web laboratory for mastering spreadsheet transformation and SQL fundamentals through four hands-on modules—featuring a live in-browser Excel engine with real-time Bar/Pie chart visualization, interactive SQL query labs, per-account cloud progress sync, verifiable PDF/PNG module result reports, and an Instructor Access Control panel.',
    category: 'Technical Education & Skills Lab',
    role: 'Curriculum & Platform Engineer',
    timeline: 'Production · Live Lab',
    stackTags: ['React', 'In-Browser SQL', 'Spreadsheet Engine', 'PDF/PNG Reports'],
    problem:
      'Learners transitioning into technical VA and analytics roles needed hands-on spreadsheet and SQL practice without complex local database installs.',
    solution:
      'Engineered an all-in-browser laboratory with four progressive modules, a live Excel formula and chart sandbox, interactive SQL execution, cloud progress sync, and verifiable completion reports.',
    outcome:
      'Enabled trainees to practice real data transformations immediately in the browser while giving instructors auditable module assessments.',
    accent: 'from-emerald-600 to-teal-600',
    accentBorder: 'hover:border-emerald-500/50',
    capabilities: [
      'Four hands-on modules covering spreadsheet transformation and SQL fundamentals',
      'Live in-browser Excel engine with real-time Bar and Pie chart visualization',
      'Interactive SQL query labs with per-account cloud progress synchronization',
      'Verifiable PDF/PNG module result reports and an Instructor Access Control panel',
    ],
    impactMetric:
      'Interactive 4-module Excel & SQL web lab with live Bar/Pie charts, cloud sync & verifiable PDF/PNG reports',
  },
  {
    id: 'script-to-scene',
    slug: 'script-to-scene',
    step: '05',
    title: 'A Script 2 Scene',
    url: 'https://script-to-scene.webvi.be/',
    badge: 'Prompt & Video Workflow Studio',
    summary:
      'Interactive studio for prompt engineering, negative prompting, 5-scene JSON structuring, video scripting, and voiceover workflows.',
    category: 'Generative AI & Prompt Engineering',
    role: 'Product Designer & Developer',
    timeline: 'Production · Live Studio',
    stackTags: ['React', 'JSON Schemas', 'Video Prompts', 'Voiceover Sync'],
    problem:
      'Multi-scene generative video projects frequently lost visual continuity when creators wrote unstructured free-text prompts shot by shot.',
    solution:
      'Developed a guided studio that enforces positive and negative prompt hygiene, builds consistent 5-scene JSON payloads, and aligns voiceover timing.',
    outcome:
      'Turned ad-hoc AI video experimentation into repeatable storyboard exports ready for production rendering.',
    accent: 'from-fuchsia-600 to-rose-600',
    accentBorder: 'hover:border-fuchsia-500/50',
    capabilities: [
      'Prompt engineering and negative prompting controls for predictable AI outputs',
      'Structured 5-scene JSON builders for consistent multi-shot storyboarding',
      'Integrated video scripting alongside timing-ready voiceover workflows',
      'Production-ready exports built for generative video pipelines',
    ],
    impactMetric:
      'Prompt engineering, negative prompting, 5-scene JSON structuring, video scripting & voiceover workflows',
  },
  {
    id: 'webvibe-studio',
    slug: 'webvibe-studio',
    step: '06',
    title: 'WebVibe Creative PH',
    url: 'https://webvi.be/',
    badge: 'Boutique Web Design & Development Agency',
    summary:
      'A boutique web design and development agency crafting high-converting digital experiences for ambitious brands worldwide.',
    category: 'Web Design & AI Vibe Coding',
    role: 'Founder & Lead Builder',
    timeline: 'Flagship Agency · Active',
    stackTags: ['React', 'Tailwind CSS', 'AI Vibe Coding', 'Technical SEO'],
    problem:
      'Growing founders needed modern, fast-loading websites without slow agency timelines or bloated page builders that hurt Core Web Vitals.',
    solution:
      'Launched WebVibe Creative PH to combine strategy-led visual design, AI vibe-coded prototyping, clean React builds, and ongoing website care.',
    outcome:
      'Delivered conversion-ready websites and custom web applications with crisp responsive polish and clear client handoffs.',
    accent: 'from-violet-600 to-indigo-600',
    accentBorder: 'hover:border-violet-500/50',
    capabilities: [
      'Custom website design and modern production development tailored to brand strategy',
      'Conversion-focused UX journeys, responsive layouts, and sharp visual systems',
      'Rapid website refreshes, Core Web Vitals tuning, and technical SEO foundations',
      'Ongoing website care supporting ambitious founders and global brands',
    ],
    impactMetric:
      'Boutique web design and development agency crafting high-converting digital experiences worldwide',
  },
  {
    id: 'kinetic-type',
    slug: 'kinetic-type',
    step: '07',
    title: 'KineticType',
    url: 'https://kinetictype.webvi.be/',
    badge: 'Typing Benchmark & 109-Key Diagnostic',
    summary:
      'A high-precision typing speed benchmark, blind typing arena, and 109-key mechanical keyboard diagnostic tester with live telemetry, switch audio, and downloadable history.',
    category: 'Typing & Hardware Diagnostics',
    role: 'Creator & Frontend Engineer',
    timeline: 'Production · Live App',
    stackTags: ['React', 'Web Audio API', 'Key Telemetry', '109-Key Matrix'],
    problem:
      'Standard typing tests lacked full 109-key mechanical hardware diagnostics, acoustic switch feedback, and blind-typing practice in one responsive tool.',
    solution:
      'Built KineticType with sub-millisecond keystroke telemetry, synthesized mechanical switch audio, a blind typing arena, and downloadable session history logs.',
    outcome:
      'Gave keyboard enthusiasts, VAs, and QA testers a unified suite to verify every physical switch and benchmark typing cadence.',
    accent: 'from-sky-500 to-blue-600',
    accentBorder: 'hover:border-sky-500/50',
    capabilities: [
      'High-precision WPM typing speed benchmark with real-time accuracy & cadence telemetry',
      'Blind typing arena built to sharpen muscle-memory speed and consistency',
      'Full 109-key mechanical keyboard diagnostic matrix tester with realistic switch audio',
      'Downloadable session history logs for hardware QA and longitudinal speed tracking',
    ],
    impactMetric:
      'Typing speed benchmark, blind typing arena & 109-key switch tester with telemetry',
  },
  {
    id: 'vibe-bill',
    slug: 'vibe-bill',
    step: '08',
    title: 'VibeBill',
    url: 'https://billing.webvi.be/',
    badge: 'Billing & Statement of Account Portal',
    summary:
      'Fast, print-ready billing and Statement of Account portal for VA Level III trainers—with split-tranche tracking, multi-batch cohorts, EWT calculation, tax-free reimbursements, and QR Ph remittance.',
    category: 'Billing & Trainer Portals',
    role: 'Product Architect & Developer',
    timeline: 'Production · Live Portal',
    stackTags: ['React', 'Print/PDF SOA', 'EWT Tax Engine', 'QR Ph'],
    problem:
      'TESDA VA Level III trainers managing multiple cohort batches had to assemble split-tranche Statements of Account, withholding tax, and reimbursements manually.',
    solution:
      'Designed VibeBill to compute split-tranche payouts, Expanded Withholding Tax (EWT), and tax-free reimbursements alongside print-ready SOAs and QR Ph remittance.',
    outcome:
      'Turned multi-batch trainer invoicing into an instant, print-ready workflow with accurate tax deductions and faster settlement.',
    accent: 'from-blue-500 to-cyan-600',
    accentBorder: 'hover:border-cyan-500/50',
    capabilities: [
      'Print-ready Statements of Account (SOA) built for VA Level III trainer engagements',
      'Split-tranche payment tracking across multi-batch training cohorts',
      'Automated Expanded Withholding Tax (EWT) calculations and tax-free reimbursements',
      'Integrated QR Ph remittance details for fast, zero-friction payout settlement',
    ],
    impactMetric:
      'Print-ready billing & SOA portal with split-tranche tracking, batch cohorts, EWT & QR Ph remittance',
  },
];

export const WORK_CATEGORIES: string[] = [
  'All',
  ...Array.from(new Set(FEATURED_WORK.map((item) => item.category))),
];

export const SHORT_CATEGORY_LABELS: Record<string, string> = {
  All: 'All Systems',
  'Enterprise Calculations & Audits': 'Financial Engine',
  'AI Workflow & SOP Automation': 'AI & SOPs',
  'Retention & Client Cadence': 'Client Retention',
  'Technical Education & Skills Lab': 'Analytics Lab',
  'Generative AI & Prompt Engineering': 'Video Prompts',
  'Web Design & AI Vibe Coding': 'Web Design',
  'Typing & Hardware Diagnostics': 'Keyboard Lab',
  'Billing & Trainer Portals': 'Billing Portal',
};

export const CREDIBILITY_STATS = [
  {
    value: '10+',
    label: 'Years Experience',
    detail: 'IT Systems, Executive Operations & Web Engineering',
  },
  {
    value: '95+',
    label: 'Workflows & Sites Built',
    detail: 'Custom SOP hubs, operational tools & WebVibe launches',
  },
  {
    value: '99.4%',
    label: 'Resolution SLA',
    detail: 'Consistent turnaround across global business hours',
  },
];

export const EXPERIENCE_PILLARS = [
  {
    id: 'it-systems',
    subtitle: 'Technical Rigor',
    title: 'IT & Cloud Governance',
    description:
      'Microsoft 365 & Google Workspace tenant administration, RBAC access controls, MFA enforcement, and zero-trust offboarding runbooks.',
  },
  {
    id: 'exec-ops',
    subtitle: 'Executive Support',
    title: 'Structured Systems First',
    description:
      'Proactive calendar defense, Inbox Zero SLA filtering, travel logistics, and living Notion/Loop SOP repositories.',
  },
  {
    id: 'web-vibe',
    subtitle: 'WebVibe Creative PH',
    title: 'AI Vibe Coding & Web Builds',
    description:
      'Strategy-led website builds, rapid UX refreshes, and custom interactive React applications engineered for fast launches.',
  },
  {
    id: 'tesda-coach',
    subtitle: 'National Competency',
    title: 'TESDA Level III Coaching',
    description:
      'Certified Virtual Assistant Services Level III Coach / Trainer upskilling remote teams with trainer-grade documentation.',
  },
];

export const WORKFLOW_PROCESS = [
  {
    step: '01',
    title: 'Operational Audit',
    detail:
      'Map existing tools, tenant permissions, inbox bottlenecks, or website conversion gaps before writing code or SOPs.',
  },
  {
    step: '02',
    title: 'System Architecture',
    detail:
      'Design deterministic workflows, clear role boundaries, and high-contrast wireframes tailored to your team.',
  },
  {
    step: '03',
    title: 'Build & Automate',
    detail:
      'Ship internal calculators, prompt repositories, CRM cadences, or responsive React web builds with tight QA checks.',
  },
  {
    step: '04',
    title: 'Documented Handoff',
    detail:
      'Deliver living playbooks, walkthrough guides, and trainer-grade onboarding so every system scales cleanly.',
  },
];

export function getProjectBySlug(slug?: string): PortfolioItem | undefined {
  if (!slug) return undefined;
  return FEATURED_WORK.find((item) => item.slug === slug || item.id === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: PortfolioItem | null;
  next: PortfolioItem | null;
} {
  const index = FEATURED_WORK.findIndex((item) => item.slug === slug || item.id === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? FEATURED_WORK[index - 1] : null,
    next: index < FEATURED_WORK.length - 1 ? FEATURED_WORK[index + 1] : null,
  };
}

export const TOOLS_DATA: ToolItem[] = [
  {
    name: 'Microsoft 365',
    category: 'Cloud Workspaces',
    description: 'Enterprise Outlook, Excel, OneDrive, SharePoint & Admin Center governance.',
    featuredInWorkflow: 'Executive Calendar, Financial Tables & Enterprise Email',
    proficiencyLevel: 'Expert (10+ yrs)',
  },
  {
    name: 'Google Workspace',
    category: 'Cloud Workspaces',
    description: 'Gmail, Google Drive, Docs, Sheets, Forms, Apps Script & Domain Admin.',
    featuredInWorkflow: 'Collaborative SOPs, Permissions & Multi-Tenant Setup',
    proficiencyLevel: 'Expert (10+ yrs)',
  },
  {
    name: 'Canva',
    category: 'AI & Copilots',
    description: 'Executive pitch presentations, social media kits, and brand asset systems.',
    featuredInWorkflow: 'Board Decks & Visual SOP Diagrams',
    proficiencyLevel: 'Advanced',
  },
  {
    name: 'ChatGPT',
    category: 'AI & Copilots',
    description: 'Custom GPT prompt engineering, structured content transformation & code assist.',
    featuredInWorkflow: 'Draft Triage & Workflow Automation Scripts',
    proficiencyLevel: 'Advanced Prompting',
  },
  {
    name: 'Microsoft Copilot',
    category: 'AI & Copilots',
    description: 'Deep M365 document synthesis, Excel formula generation & Teams summaries.',
    featuredInWorkflow: 'Meeting Synthesis & Rapid Spreadsheet Modeling',
    proficiencyLevel: 'Advanced',
  },
  {
    name: 'Gemini',
    category: 'AI & Copilots',
    description: 'Multimodal research, Google Workspace integrations, and large context synthesis.',
    featuredInWorkflow: 'Market Research & Document Analysis',
    proficiencyLevel: 'Advanced',
  },
  {
    name: 'Perplexity',
    category: 'AI & Copilots',
    description: 'Cited real-time deep web research, competitive benchmarking, and fact-checking.',
    featuredInWorkflow: 'Executive Briefings & Market Intelligence',
    proficiencyLevel: 'Advanced',
  },
  {
    name: 'Notion',
    category: 'Work Management',
    description: 'Relational knowledge bases, team wikis, project sprints, and living SOP hubs.',
    featuredInWorkflow: 'Company Wiki & Procedure Playbooks',
    proficiencyLevel: 'Expert Architecture',
  },
  {
    name: 'monday.com',
    category: 'Work Management',
    description: 'Visual cross-department workflow automation, timeline tracking & workload views.',
    featuredInWorkflow: 'Project Deliverable Tracking & Resource Planning',
    proficiencyLevel: 'Advanced',
  },
  {
    name: 'Trello',
    category: 'Work Management',
    description: 'Agile Kanban boards, Butler rule automations, and quick client delegation cards.',
    featuredInWorkflow: 'Daily Task Dispatch & Rapid Project Boards',
    proficiencyLevel: 'Advanced',
  },
  {
    name: 'GoHighLevel',
    category: 'CRM & Communications',
    description: 'All-in-one sales pipeline CRM, SMS/Email marketing cadences, and client funnels.',
    featuredInWorkflow: 'Client Lifecycle Automation & Retention Heartbeat',
    proficiencyLevel: 'Advanced CRM',
  },
  {
    name: 'Microsoft Loop',
    category: 'Work Management',
    description: 'Portable real-time dynamic workspaces, co-creation components, and agenda sync.',
    featuredInWorkflow: 'Live Meeting Notes & Synchronized Agendas',
    proficiencyLevel: 'Advanced',
  },
  {
    name: 'Microsoft Teams',
    category: 'CRM & Communications',
    description: 'Secure enterprise channels, meeting recordings, app tabs, and guest permissions.',
    featuredInWorkflow: 'Executive Coordination & Team Standups',
    proficiencyLevel: 'Expert Admin',
  },
  {
    name: 'Zoom',
    category: 'CRM & Communications',
    description: 'Webinar hosting, breakout room facilitation, cloud recording & transcript triage.',
    featuredInWorkflow: 'Client Consultations & Coaching Workshops',
    proficiencyLevel: 'Host / Admin',
  },
  {
    name: 'Slack',
    category: 'CRM & Communications',
    description: 'Async team channels, automated workflow builder alerts, guest access & client workspaces.',
    featuredInWorkflow: 'Executive Operations, Client Retainers & Incident Triage',
    proficiencyLevel: 'Expert Admin',
  },
  {
    name: 'Claude',
    category: 'AI & Copilots',
    description: 'Long-context reasoning, structured SOP drafting, technical writing & AI pair-programming.',
    featuredInWorkflow: 'AI Vibe Coding, System Architecture & Executive Copy',
    proficiencyLevel: 'Advanced',
  },
  {
    name: 'Google AI Studio',
    category: 'Vibe Coding & Dev',
    description: 'Rapid AI vibe coding, multimodal Gemini prototyping, and full-stack web app generation.',
    featuredInWorkflow: 'AI Vibe Coding & Custom Web Application Launches',
    proficiencyLevel: 'Advanced Builder',
  },
  {
    name: 'Lovable',
    category: 'Vibe Coding & Dev',
    description: 'Prompt-driven React UI generation, rapid MVP iteration, and modern responsive web builds.',
    featuredInWorkflow: 'Rapid Website Prototyping & Client Concept Demos',
    proficiencyLevel: 'Advanced Builder',
  },
  {
    name: 'GitHub',
    category: 'Vibe Coding & Dev',
    description: 'Version control, automated GitHub Actions CI/CD pipelines, Pages hosting & release management.',
    featuredInWorkflow: 'Website Deployment, Source Control & Automated Publishing',
    proficiencyLevel: 'Advanced',
  },
];
