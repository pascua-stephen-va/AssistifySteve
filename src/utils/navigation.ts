import { getProjectBySlug } from '../data/portfolioData.ts';

export interface NavItem {
  label: string;
  to: string;
  index: string;
  subtitle: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', index: '01', subtitle: 'Overview & Highlights' },
  { label: 'Work', to: '/work', index: '02', subtitle: 'Case Studies & Systems' },
  { label: 'Services', to: '/services', index: '03', subtitle: 'Capabilities & Fit Matcher' },
  { label: 'About', to: '/about', index: '04', subtitle: 'Experience & TESDA Credentials' },
  { label: 'Contact', to: '/contact', index: '05', subtitle: 'Discovery Call & Project Brief' },
];

export interface RouteMeta {
  title: string;
  description: string;
}

export function resolveNavForPathname(pathname: string): string {
  const normalized = pathname === '' ? '/' : pathname;
  if (normalized === '/' || normalized === '/home') return 'Home';
  if (normalized === '/work' || normalized.startsWith('/work/')) return 'Work';
  if (normalized === '/services') return 'Services';
  if (normalized === '/about') return 'About';
  if (normalized === '/contact') return 'Contact';
  return 'Home';
}

export function resolvePageMeta(pathname: string): RouteMeta {
  const normalized = pathname === '' ? '/' : pathname;

  if (normalized.startsWith('/work/')) {
    const slug = normalized.replace('/work/', '').split('/')[0];
    const project = getProjectBySlug(slug);
    if (project) {
      return {
        title: `${project.title} – Case Study | AssistifySteve`,
        description: project.summary,
      };
    }
    return {
      title: 'Project Not Found | AssistifySteve',
      description: 'Browse proprietary engines, AI workflow hubs, and custom websites engineered by Stephen Pascua.',
    };
  }

  switch (normalized) {
    case '/work':
      return {
        title: 'Work & Case Studies | AssistifySteve',
        description:
          'Explore proprietary engines, AI workflow launchers, interactive training labs, and websites engineered by Stephen Pascua.',
      };
    case '/services':
      return {
        title: 'Services & Solution Fit | AssistifySteve',
        description:
          'IT Systems & Security, Executive Administration, Client Care, and AI Vibe Coding Website Creation via WebVibe Creative PH.',
      };
    case '/about':
      return {
        title: 'About & Credentials | AssistifySteve (Stephen Pascua)',
        description:
          '10+ years bridging IT Systems, Executive Operations, AI Vibe Coding websites, and TESDA VA Level III Coaching.',
      };
    case '/contact':
      return {
        title: 'Contact & Discovery Call | AssistifySteve',
        description:
          'Book a discovery call on Cal.com or send a tailored project brief to Stephen Pascua via web form, Email, WhatsApp, or Viber.',
      };
    case '/':
    default:
      return {
        title: 'AssistifySteve – IT, Admin VA & AI Vibe Coding Website Builder',
        description:
          'Portfolio for AssistifySteve (Stephen Pascua), IT & Administrative Virtual Assistant, AI Vibe Coding & Website Builder (WebVibe Creative PH), and TESDA Level III Certified Coach.',
      };
  }
}
