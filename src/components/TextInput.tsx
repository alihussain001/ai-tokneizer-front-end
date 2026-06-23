import React from 'react';
import { Trash2, FileText, Code2, Globe } from 'lucide-react';

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
}

const PRESETS = [
  {
    name: 'Standard English',
    icon: FileText,
    text: `OpenAI's large language models process text using tokens, which are common sequences of characters found in a set of text. Emojis like 👋, 🚀, and 🧠 are split across multiple byte sequences in BPE encoding.

A helpful rule of thumb is that one token generally corresponds to ~4 characters of text for common English text. This translates to roughly 3/4 of a word (so 100 tokens ~= 75 words).`,
  },
  {
    name: 'JavaScript Code',
    icon: Code2,
    text: `/**
 * Simple greetings function to test code tokenization
 */
function greetUser(user = "Developer") {
  const timestamp = new Date().toLocaleTimeString();
  console.log(\`[$\{timestamp\}] Hello, $\{user\}!\`);
  
  return {
    status: 200,
    message: "Success",
    data: { role: "admin", active: true }
  };
}`,
  },
  {
    name: 'Multilingual & Emojis',
    icon: Globe,
    text: `Hello World! 🌎
Bonjour le monde! 🇫🇷
こんにちは世界! 🇯🇵
مرحبا بك في عالم التوكنات! 🇸🇦

Emojis: 🦄 ✨ 👨‍💻 🌟 🍕
This test combines English, French, Japanese, Arabic, and several composite emojis to inspect multi-byte encoding boundaries.`,
  }
];

export const TextInput: React.FC<TextInputProps> = ({ value, onChange }) => {
  const handleClear = () => onChange('');
  const handleLoadPreset = (text: string) => onChange(text);

  return (
    <div className="w-full mb-6">
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste your text here to see how it's tokenized..."
          className="w-full h-64 bg-openai-card border border-openai-border focus:border-openai-green/60 rounded-xl p-4 text-sm text-openai-text placeholder-openai-muted focus:outline-none focus:ring-1 focus:ring-openai-green/60 resize-y transition-all font-mono leading-relaxed"
          id="tokenizer-input"
        />
        
        {value && (
          <div className="absolute right-3 bottom-3 text-[10px] text-openai-muted bg-openai-bg/80 px-2 py-1 rounded border border-openai-border backdrop-blur-sm pointer-events-none select-none">
            {value.length.toLocaleString()} chars
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-openai-muted mr-1 select-none">Presets:</span>
          {PRESETS.map((preset) => {
            const Icon = preset.icon;
            return (
              <button
                key={preset.name}
                onClick={() => handleLoadPreset(preset.text)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-openai-card border border-openai-border hover:border-openai-muted hover:text-white rounded-lg text-xs text-openai-muted transition-all"
              >
                <Icon className="w-3.5 h-3.5" />
                {preset.name}
              </button>
            );
          })}
        </div>

        <button
          onClick={handleClear}
          disabled={!value}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 disabled:opacity-40 disabled:hover:bg-red-500/10 disabled:pointer-events-none rounded-lg text-xs text-red-400 font-medium transition-all"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear Text
        </button>
      </div>
    </div>
  );
};
