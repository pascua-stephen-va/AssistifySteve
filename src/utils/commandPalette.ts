import { BRAND_DATA, FEATURED_WORK } from '../data/portfolioData.ts';

export type CommandGroup = 'Pages' | 'Case Studies' | 'Quick Actions';
export type CommandActionType = 'route' | 'copy-email' | 'external';

export interface CommandPaletteItem {
  id: string;
  label: string;
  description: string;
  group: CommandGroup;
  keywords: string[];
  actionType: CommandActionType;
  target: string;
  shortcut?: string;
}

const CASE_STUDY_ITEMS: CommandPaletteItem[] = FEATURED_WORK.map((project) => ({
  id: `case-${project.slug}`,
  label: project.title,
  description: `${project.badge} · ${project.summary}`,
  group: 'Case Studies',
  keywords: [
    project.slug,
    project.category.toLowerCase(),
    project.badge.toLowerCase(),
    ...project.stackTags.map((tag) => tag.toLowerCase()),
  ],
  actionType: 'route',
  target: `/work/${project.slug}`,
}));

export const COMMAND_PALETTE_ITEMS: CommandPaletteItem[] = [
  {
    id: 'page-home',
    label: 'Home',
    description: 'Overview, credibility stats, featured systems & toolchain preview',
    group: 'Pages',
    keywords: ['hero', 'landing', 'start', 'stephen', 'pascua', 'intro'],
    actionType: 'route',
    target: '/',
    shortcut: '1',
  },
  {
    id: 'page-work',
    label: 'Work & Case Studies',
    description: 'Filterable archive of all 8 proprietary engines, AI labs & websites',
    group: 'Pages',
    keywords: ['projects', 'portfolio', 'archive', 'systems', 'case studies'],
    actionType: 'route',
    target: '/work',
    shortcut: '2',
  },
  {
    id: 'page-services',
    label: 'Services & Fit Matcher',
    description: 'IT Support, Executive Admin, Client Care, WebVibe Creative PH & Solution Matcher',
    group: 'Pages',
    keywords: ['capabilities', 'it', 'admin', 'operations', 'customer', 'care', 'matcher', 'recommender'],
    actionType: 'route',
    target: '/services',
    shortcut: '3',
  },
  {
    id: 'page-about',
    label: 'About & TESDA Credentials',
    description: '10+ years experience, TESDA VA Level III Coach / Trainer & 19-tool stack',
    group: 'Pages',
    keywords: ['tesda', 'about', 'resume', 'bio', 'credentials', 'coach', 'trainer', 'tools', 'stack'],
    actionType: 'route',
    target: '/about',
    shortcut: '4',
  },
  {
    id: 'page-contact',
    label: 'Contact & Discovery Call',
    description: 'Book on Cal.com or send a brief via web form, WhatsApp, or Viber',
    group: 'Pages',
    keywords: ['contact', 'hire', 'book', 'whatsapp', 'viber', 'reach out', 'inquiry', 'brief'],
    actionType: 'route',
    target: '/contact',
    shortcut: '5',
  },
  ...CASE_STUDY_ITEMS,
  {
    id: 'action-book-call',
    label: 'Book a Discovery Call',
    description: 'Schedule a 1:1 consultation directly on Cal.com',
    group: 'Quick Actions',
    keywords: ['cal', 'calendar', 'booking', 'call', 'schedule', 'consultation'],
    actionType: 'external',
    target: BRAND_DATA.booking,
  },
  {
    id: 'action-copy-email',
    label: 'Copy Email Address',
    description: BRAND_DATA.email,
    group: 'Quick Actions',
    keywords: ['clipboard', 'mail', 'pascua', 'copy'],
    actionType: 'copy-email',
    target: BRAND_DATA.email,
  },
  {
    id: 'action-whatsapp',
    label: 'Message on WhatsApp',
    description: `Direct chat (${BRAND_DATA.displayPhone})`,
    group: 'Quick Actions',
    keywords: ['chat', 'phone', 'whatsapp', 'message'],
    actionType: 'external',
    target: BRAND_DATA.whatsapp,
  },
  {
    id: 'action-webvibe',
    label: 'Visit WebVibe Creative PH',
    description: 'AI Vibe Coding & Website Creation (webvi.be)',
    group: 'Quick Actions',
    keywords: ['webvibe', 'webvibe creative ph', 'webvi.be', 'website', 'vibe coding', 'design'],
    actionType: 'external',
    target: BRAND_DATA.studioUrl,
  },
  {
    id: 'action-upwork',
    label: 'View Upwork Profile',
    description: 'Open Stephen Pascua on Upwork',
    group: 'Quick Actions',
    keywords: ['freelance', 'upwork', 'reviews', 'profile'],
    actionType: 'external',
    target: BRAND_DATA.social.upwork,
  },
];

const GROUP_ORDER: CommandGroup[] = ['Pages', 'Case Studies', 'Quick Actions'];

function scoreCommandItem(item: CommandPaletteItem, tokens: string[]): number {
  const label = item.label.toLowerCase();
  const description = item.description.toLowerCase();
  const group = item.group.toLowerCase();
  const keywords = item.keywords.map((k) => k.toLowerCase());
  const haystack = `${label} ${description} ${group} ${keywords.join(' ')}`;

  for (const token of tokens) {
    if (!haystack.includes(token)) {
      return -1;
    }
  }

  let score = 0;
  for (const token of tokens) {
    if (label === token) score += 100;
    else if (label.startsWith(token)) score += 60;
    else if (label.includes(token)) score += 35;
    else if (keywords.some((k) => k.startsWith(token))) score += 25;
    else if (keywords.some((k) => k.includes(token))) score += 15;
    else if (description.includes(token)) score += 10;
    else score += 5;
  }

  return score;
}

export function filterCommandItems(
  items: CommandPaletteItem[],
  query: string
): CommandPaletteItem[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return items;

  const tokens = trimmed.split(/\s+/).filter(Boolean);
  return items
    .map((item, idx) => ({ item, idx, score: scoreCommandItem(item, tokens) }))
    .filter((entry) => entry.score >= 0)
    .sort((a, b) => b.score - a.score || a.idx - b.idx)
    .map((entry) => entry.item);
}

export interface GroupedCommandSection {
  group: CommandGroup;
  items: CommandPaletteItem[];
}

export function groupCommandItems(items: CommandPaletteItem[]): GroupedCommandSection[] {
  return GROUP_ORDER.map((group) => ({
    group,
    items: items.filter((item) => item.group === group),
  })).filter((section) => section.items.length > 0);
}

export function getNextCommandIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) return -1;
  const base = currentIndex < 0 ? 0 : currentIndex;
  return (base + delta + total) % total;
}
