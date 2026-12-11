import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Layers, RefreshCw, Shield, Sparkles, Wrench } from 'lucide-react';
import { analyzeWorkflowNeeds } from '../utils/recommender.ts';
import { RecommendationResult } from '../types/index.ts';
import { Card } from './ui/card.tsx';
import { Badge } from './ui/badge.tsx';
import { Button } from './ui/button.tsx';
import { Textarea } from './ui/textarea.tsx';

const SAMPLE_PROMPTS = [
  'Launching a custom website or AI vibe-coded web app',
  'Inbox overload and scheduling conflicts',
  'Manual data entry and spreadsheet consolidation',
  'Setting up Google Workspace and security permissions',
];

export const SolutionMatcher: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recommendation, setRecommendation] = useState<RecommendationResult | null>(null);

  const runEngine = (query: string) => {
    setIsAnalyzing(true);
    setRecommendation(null);
    window.setTimeout(() => {
      const result = analyzeWorkflowNeeds(query);
      setRecommendation(result);
      setIsAnalyzing(false);
      window.setTimeout(() => {
        const el = document.getElementById('recommendation-result');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 90);
    }, 320);
  };

  const handleRunAnalysis = (customText?: string) => {
    const textToAnalyze = customText !== undefined ? customText : prompt;
    if (!textToAnalyze.trim()) {
      runEngine('General administrative workflow streamlining and IT automation');
      return;
    }
    runEngine(textToAnalyze);
  };

  const handleSelectSample = (sampleText: string) => {
    setPrompt(sampleText);
    handleRunAnalysis(sampleText);
  };

  return (
    <div className="space-y-8">
      <Card className="p-6 sm:p-8">
        <label
          htmlFor="workflow-prompt-input"
          className="block text-xs uppercase tracking-[0.2em] text-muted mb-3"
        >
          Describe your current operational challenge
        </label>

        <Textarea
          id="workflow-prompt-input"
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your workflow bottlenecks, administrative headaches, website goals, or IT challenges..."
          className="mb-5"
        />

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
          <span className="text-xs text-muted shrink-0">Try a preset bottleneck:</span>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_PROMPTS.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => handleSelectSample(sample)}
                className="px-3.5 py-1.5 rounded-full text-xs bg-bg text-muted hover:text-text-primary border border-stroke hover:border-brand-blue transition-colors"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-stroke">
          <div className="text-xs text-muted flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 text-brand-blue shrink-0" aria-hidden="true" />
            <span>Instant client-side parsing. No prompt data is stored.</span>
          </div>

          <Button
            type="button"
            onClick={() => handleRunAnalysis()}
            disabled={isAnalyzing}
            className="w-full sm:w-auto gap-2"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Analyzing Bottlenecks...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Analyze &amp; Recommend</span>
              </>
            )}
          </Button>
        </div>
      </Card>

      {recommendation && (
        <Card
          id="recommendation-result"
          className="p-6 sm:p-8 border-brand-blue/45 scroll-mt-24"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stroke mb-6">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-brand-blue">
                Recommended Service Tier
              </span>
              <h3 className="text-3xl md:text-4xl font-display italic text-text-primary mt-1">
                {recommendation.primaryTier}
              </h3>
            </div>

            <div className="flex items-center gap-2.5 text-xs tabular-nums">
              <Badge variant="outline">{recommendation.tierTag}</Badge>
              <Badge variant="accent">Match: {recommendation.matchScore}%</Badge>
            </div>
          </div>

          <div className="mb-7">
            <h4 className="text-xs uppercase tracking-[0.2em] text-muted mb-2">
              Strategic Assessment
            </h4>
            <p className="text-sm sm:text-base text-text-primary/90 leading-relaxed bg-bg p-5 rounded-2xl border border-stroke">
              {recommendation.executiveSummary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-7">
            <div className="p-5 rounded-2xl bg-bg border border-stroke">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted mb-3">
                <Wrench className="w-4 h-4 text-brand-blue" aria-hidden="true" />
                <span>Suggested Tool Stack</span>
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-text-primary">
                {recommendation.suggestedTools.map((tool, idx) => (
                  <span key={tool} className="inline-flex items-center gap-2">
                    <span>{tool}</span>
                    {idx < recommendation.suggestedTools.length - 1 && (
                      <span className="text-muted" aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-bg border border-stroke">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted mb-2">
                <Layers className="w-4 h-4 text-brand-blue" aria-hidden="true" />
                <span>Relevant System Pre-Built</span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h5 className="font-display italic text-xl text-text-primary">
                    {recommendation.matchedProject.title}
                  </h5>
                  <p className="text-xs text-muted mt-1">{recommendation.matchedProject.reason}</p>
                </div>
                <a
                  href={recommendation.matchedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-brand-light hover:underline shrink-0 inline-flex items-center gap-1 mt-1"
                >
                  <span>Launch</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="mb-7">
            <h4 className="text-xs uppercase tracking-[0.2em] text-muted mb-3">
              Tailored 3-Phase Execution Roadmap
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recommendation.actionRoadmap.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-bg border border-stroke flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-brand-blue block mb-1">
                      {item.step}
                    </span>
                    <h6 className="font-display italic text-xl text-text-primary mb-2">
                      {item.phase}
                    </h6>
                    <p className="text-xs text-muted leading-relaxed">{item.deliverable}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-stroke flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              to="/contact"
              className="text-xs sm:text-sm text-muted hover:text-text-primary transition-colors"
            >
              Prefer to talk directly? Open Contact &amp; Booking →
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-text-primary text-bg hover:bg-text-primary/90 text-xs sm:text-sm font-medium transition-colors"
            >
              <span>Engage Steve on this Blueprint</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
};
