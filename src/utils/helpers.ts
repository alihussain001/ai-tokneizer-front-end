// Pricing per 1,000,000 input tokens for various models in USD
export interface ModelConfig {
  id: string;
  name: string;
  encoding: 'o200k_base' | 'cl100k_base' | 'p50k_base' | 'r50k_base';
  costPer1MTokens: number; // in USD
  description: string;
}

export const SUPPORTED_MODELS: ModelConfig[] = [
  {
    id: 'gpt-4o',
    name: 'GPT-4o & o1',
    encoding: 'o200k_base',
    costPer1MTokens: 2.50,
    description: 'Latest models optimized for multilingual efficiency using the o200k token registry.',
  },
  {
    id: 'gpt-4',
    name: 'GPT-4 & GPT-3.5 (legacy)',
    encoding: 'cl100k_base',
    costPer1MTokens: 10.00, // Average blended GPT-4 cost
    description: 'Classic models using the cl100k token registry. Standard for older production workloads.',
  },
  {
    id: 'gpt-3',
    name: 'GPT-3 (legacy)',
    encoding: 'p50k_base',
    costPer1MTokens: 2.00,
    description: 'Legacy GPT-3 model line using the p50k token registry (DaVinci/Curie class).',
  },
  {
    id: 'gpt-2',
    name: 'GPT-2 (legacy)',
    encoding: 'r50k_base',
    costPer1MTokens: 0.00, // Free / reference
    description: 'Original GPT-2 tokenizer using the r50k token registry. Often used for educational reference.',
  }
];

export function countWords(text: string): number {
  if (!text || text.trim() === '') return 0;
  return text.trim().split(/\s+/).length;
}

export function formatPrice(cost: number): string {
  if (cost === 0) return '$0.00';
  if (cost < 0.00001) return `< $0.00001`;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 5,
    maximumFractionDigits: 5,
  }).format(cost);
}

export function estimateCost(tokenCount: number, costPer1MTokens: number): number {
  return (tokenCount / 1_000_000) * costPer1MTokens;
}
