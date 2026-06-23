import React from 'react';
import { type ModelConfig, countWords, estimateCost, formatPrice } from '../utils/helpers';
import { Hash, AlignLeft, FileSpreadsheet, DollarSign } from 'lucide-react';

interface StatsPanelProps {
  tokenCount: number;
  charCount: number;
  text: string;
  selectedModel: ModelConfig;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({
  tokenCount,
  charCount,
  text,
  selectedModel,
}) => {
  const wordCount = countWords(text);
  const cost = estimateCost(tokenCount, selectedModel.costPer1MTokens);
  const charactersPerToken = tokenCount > 0 ? (charCount / tokenCount).toFixed(1) : '0.0';

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Tokens Stat */}
      <div className="bg-openai-card border border-openai-border rounded-xl p-4 shadow-sm hover:border-openai-green/40 transition-all group">
        <div className="flex items-center justify-between text-openai-muted mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider select-none">Tokens</span>
          <Hash className="w-4 h-4 text-openai-green" />
        </div>
        <div className="text-3xl font-bold text-white tracking-tight group-hover:text-glow">
          {tokenCount.toLocaleString()}
        </div>
        <div className="text-[10px] text-openai-muted mt-1 select-none">
          {charactersPerToken} chars per token average
        </div>
      </div>

      {/* Characters Stat */}
      <div className="bg-openai-card border border-openai-border rounded-xl p-4 shadow-sm hover:border-blue-500/40 transition-all group">
        <div className="flex items-center justify-between text-openai-muted mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider select-none">Characters</span>
          <AlignLeft className="w-4 h-4 text-blue-400" />
        </div>
        <div className="text-3xl font-bold text-white tracking-tight">
          {charCount.toLocaleString()}
        </div>
        <div className="text-[10px] text-openai-muted mt-1 select-none">
          Raw UTF-16 code units
        </div>
      </div>

      {/* Words Stat */}
      <div className="bg-openai-card border border-openai-border rounded-xl p-4 shadow-sm hover:border-purple-500/40 transition-all group">
        <div className="flex items-center justify-between text-openai-muted mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider select-none">Words</span>
          <FileSpreadsheet className="w-4 h-4 text-purple-400" />
        </div>
        <div className="text-3xl font-bold text-white tracking-tight">
          {wordCount.toLocaleString()}
        </div>
        <div className="text-[10px] text-openai-muted mt-1 select-none">
          Separated by whitespace
        </div>
      </div>

      {/* Pricing Stat */}
      <div className="bg-openai-card border border-openai-border rounded-xl p-4 shadow-sm hover:border-amber-500/40 transition-all group">
        <div className="flex items-center justify-between text-openai-muted mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider select-none">Est. Input Cost</span>
          <DollarSign className="w-4 h-4 text-amber-400" />
        </div>
        <div className="text-3xl font-bold text-white tracking-tight">
          {formatPrice(cost)}
        </div>
        <div className="text-[10px] text-openai-muted mt-1 select-none">
          Based on {selectedModel.costPer1MTokens > 0 ? `$${selectedModel.costPer1MTokens.toFixed(2)}/1M tokens` : 'Free'}
        </div>
      </div>
    </div>
  );
};
