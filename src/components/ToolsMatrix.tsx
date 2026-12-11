import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { TOOLS_DATA } from '../data/portfolioData.ts';
import { ToolItem } from '../types/index.ts';
import { TabsList, TabsTrigger } from './ui/tabs.tsx';
import { Dialog } from './ui/dialog.tsx';
import { Badge } from './ui/badge.tsx';

const TOOL_ICONS: Record<string, string> = {
  'Microsoft 365': './assets/aistudio/Microsoft_365_43de437b.png',
  'Google Workspace': './assets/aistudio/Google_Workspace_dbd5f067.png',
  'Canva': './assets/aistudio/Canva_fe91223d.png',
  'ChatGPT': './assets/aistudio/ChatGPT_22b5b73c.png',
  'Microsoft Copilot': './assets/aistudio/Microsoft_Copilot_d6871487.png',
  'Gemini': './assets/aistudio/Google_Gemini_68161a74.png',
  'Perplexity': './assets/aistudio/Perplexity_b7ce5a86.png',
  'Claude': './assets/aistudio/Claude_c202ec99.png',
  'Google AI Studio': './assets/aistudio/Google_AI_Studio_97c1c656.png',
  'Lovable': './assets/aistudio/Lovable_27cd32c1.png',
  'GitHub': './assets/aistudio/GitHub_dc0659f1.png',
  'Notion': './assets/aistudio/Notion_f1137a11.png',
  'monday.com': './assets/aistudio/Monday.com_fb6f7eb0.png',
  'Trello': './assets/aistudio/Trello_8cddd64a.png',
  'GoHighLevel': './assets/aistudio/GoHighLevel_d3c3ad1a.png',
  'Microsoft Loop': './assets/aistudio/Microsoft_Loop_9ef76f81.png',
  'Microsoft Teams': './assets/aistudio/Microsoft_Teams_ed2675b2.png',
  'Zoom': './assets/aistudio/Zoom_Workspace_16a630bb.png',
  'Slack': './assets/aistudio/Slack_b2ecdf35.png',
};

const DARK_INVERT_ICONS = new Set(['GitHub']);

const TOOL_CATEGORIES = [
  'All',
  'AI & Copilots',
  'Vibe Coding & Dev',
  'Cloud Workspaces',
  'Work Management',
  'CRM & Communications',
];

interface ToolsMatrixProps {
  compact?: boolean;
  limit?: number;
}

export const ToolsMatrix: React.FC<ToolsMatrixProps> = ({ compact = false, limit }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeTool, setActiveTool] = useState<ToolItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredTools = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? TOOLS_DATA
        : TOOLS_DATA.filter((t) => t.category === selectedCategory);
    return limit ? base.slice(0, limit) : base;
  }, [selectedCategory, limit]);

  const getToolVisual = (name: string) => {
    const iconPath = TOOL_ICONS[name];
    if (!iconPath) return null;
    const invertClass = DARK_INVERT_ICONS.has(name) ? 'invert' : '';
    return (
      <img
        src={iconPath}
        alt={`${name} icon`}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-105 ${invertClass}`}
        loading="lazy"
      />
    );
  };

  return (
    <div>
      {!compact && (
        <TabsList label="Tool categories" className="mb-8">
          {TOOL_CATEGORIES.map((cat) => (
            <TabsTrigger
              key={cat}
              active={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </TabsTrigger>
          ))}
        </TabsList>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
        <AnimatePresence mode="popLayout">
          {filteredTools.map((tool, index) => (
            <motion.button
              key={tool.name}
              type="button"
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.2,
                delay: prefersReducedMotion ? 0 : Math.min(index * 0.02, 0.14),
              }}
              onClick={() => setActiveTool(tool)}
              className="group rounded-2xl p-4 flex flex-col items-center text-center justify-between min-h-[138px] border border-stroke bg-surface/65 hover:bg-surface hover:border-brand-blue/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <div className="w-11 h-11 mb-3 p-2 rounded-xl bg-bg border border-stroke flex items-center justify-center shrink-0">
                {getToolVisual(tool.name)}
              </div>
              <div className="flex flex-col items-center w-full">
                <span className="font-medium text-xs sm:text-sm text-text-primary leading-tight mb-1">
                  {tool.name}
                </span>
                <span className="text-[11px] text-muted leading-tight">
                  {tool.proficiencyLevel.split(' ')[0]}
                </span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {/* Accessible Dialog for Tool Specifications */}
      <Dialog
        open={Boolean(activeTool)}
        onOpenChange={(isOpen) => {
          if (!isOpen) setActiveTool(null);
        }}
        title={activeTool?.name}
      >
        {activeTool && (
          <div className="space-y-5">
            <div className="flex items-center gap-3.5 pr-8">
              <div className="w-12 h-12 p-2 rounded-xl bg-bg border border-stroke flex items-center justify-center shrink-0">
                {getToolVisual(activeTool.name)}
              </div>
              <div className="min-w-0">
                <h3 className="font-display italic text-2xl text-text-primary leading-tight">
                  {activeTool.name}
                </h3>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="text-xs text-muted">{activeTool.category}</span>
                  <Badge variant="accent">{activeTool.proficiencyLevel}</Badge>
                </div>
              </div>
            </div>
            <div className="space-y-3 text-sm text-muted">
              <div className="p-3.5 rounded-xl bg-bg border border-stroke">
                <span className="block text-[11px] uppercase tracking-[0.16em] text-muted mb-1">
                  Core Utility
                </span>
                <p className="text-text-primary/90 leading-relaxed">{activeTool.description}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-bg border border-stroke">
                <span className="block text-[11px] uppercase tracking-[0.16em] text-brand-blue mb-1">
                  Primary Workflow Integration
                </span>
                <p className="text-text-primary/90 leading-relaxed">
                  {activeTool.featuredInWorkflow}
                </p>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};
