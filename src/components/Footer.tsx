import React from 'react';
import { Terminal } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-8 border-t border-openai-border/60 pt-6 pb-12 select-none">
      <div className="bg-openai-card/30 border border-openai-border rounded-xl p-5 backdrop-blur-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-openai-muted mb-3 flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-openai-green" />
          Technical Specifications & Rules of Thumb
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-openai-muted">
          <div>
            <p className="leading-relaxed">
              A helpful rule of thumb is that one token generally corresponds to <strong className="text-white font-medium">~4 characters</strong> of text for common English text. 
              This translates to roughly <strong className="text-white font-medium">3/4 of a word</strong> (so 100 tokens is about 75 words).
            </p>
            <p className="leading-relaxed mt-2.5">
              Encodings map text bytes to token ID integers. While English tokens often capture entire words or syllables, 
              spaces and punctuation are also tokens, and complex emojis can occupy up to 6 separate tokens.
            </p>
          </div>
          
          <div className="flex flex-col justify-between">
            <div>
              <p className="leading-relaxed">
                If you need a programmatic interface for tokenizing text:
              </p>
              <ul className="list-disc pl-4 mt-2 space-y-1.5">
                <li>
                  For <strong className="text-white font-medium">Python</strong>, use the official{' '}
                  <a 
                    href="https://github.com/openai/tiktoken" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-openai-green hover:underline inline-flex items-center gap-0.5"
                  >
                    tiktoken
                  </a>{' '}
                  package.
                </li>
                <li>
                  For <strong className="text-white font-medium">JavaScript/TypeScript</strong>, the community-supported{' '}
                  <a 
                    href="https://github.com/dqbd/tiktoken" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-openai-green hover:underline"
                  >
                    js-tiktoken
                  </a>{' '}
                  package is recommended for browser/edge use.
                </li>
              </ul>
            </div>
            
            <div className="mt-4 pt-4 border-t border-openai-border/40 flex items-center justify-between text-xs">
              <span>Built with React + TypeScript + Tailwind</span>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer" 
                className="hover:text-white flex items-center gap-1 transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                OpenAI Tokenizer Clone
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
