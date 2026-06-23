import React from 'react';
import { Cpu } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-openai-green/10 rounded-lg text-openai-green border border-openai-green/20">
          <Cpu className="w-6 h-6 animate-pulse" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white select-none">
          Tokenizer
        </h1>
      </div>
      
      <div className="bg-openai-card/50 border border-openai-border rounded-xl p-6 backdrop-blur-sm shadow-md">
        <h2 className="text-lg font-semibold text-white mb-2">
          Learn about language model tokenization
        </h2>
        <p className="text-sm text-openai-muted leading-relaxed max-w-4xl">
          Language models process text using <strong className="text-white font-medium">tokens</strong>, 
          which are common sequences of characters found in text. The models learn to understand the statistical 
          relationships between these tokens, and excel at producing the next token in a sequence of tokens.
        </p>
        <p className="text-sm text-openai-muted leading-relaxed max-w-4xl mt-3">
          Different models use different token registries (encodings). You can use the tool below to understand 
          how a piece of text is tokenized by various models and view the total token count.
        </p>
      </div>
    </header>
  );
};
