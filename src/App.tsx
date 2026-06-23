import { useState } from 'react';
import { Header } from './components/Header';
import { ModelSelector } from './components/ModelSelector';
import { TextInput } from './components/TextInput';
import { StatsPanel } from './components/StatsPanel';
import { TokenVisualizer } from './components/TokenVisualizer';
import { Footer } from './components/Footer';
import { useTokenizer } from './hooks/useTokenizer';
import { SUPPORTED_MODELS, type ModelConfig } from './utils/helpers';
import { AlertCircle } from 'lucide-react';

const INITIAL_TEXT = `OpenAI's large language models process text using tokens, which are common sequences of characters found in a set of text. Emojis like 👋, 🚀, and 🧠 are split across multiple byte sequences in BPE encoding.

A helpful rule of thumb is that one token generally corresponds to ~4 characters of text for common English text. This translates to roughly 3/4 of a word (so 100 tokens ~= 75 words).`;

function App() {
  const [selectedModel, setSelectedModel] = useState<ModelConfig>(SUPPORTED_MODELS[0]);
  const [text, setText] = useState<string>(INITIAL_TEXT);

  // Hook handles debounced tokenization and streaming UTF-8 decoding
  const { tokens, tokenObjects, isProcessing, error } = useTokenizer(
    text,
    selectedModel.id,
    selectedModel.encoding
  );

  return (
    <div className="min-h-screen bg-[#0a0d14] text-openai-text selection:bg-openai-green/30 selection:text-white pb-12">
      <div className="max-w-5xl mx-auto px-4 py-8">
        
        {/* Header Block */}
        <Header />

        <main className="space-y-6">
          {/* Model Selector Tabs */}
          <ModelSelector 
            selectedModel={selectedModel} 
            onModelChange={setSelectedModel} 
          />

          {/* Text Input Block */}
          <TextInput 
            value={text} 
            onChange={setText} 
          />

          {/* Error Banner */}
          {error && (
            <div className="flex items-center gap-2.5 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm font-medium animate-shake">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Stats Summary cards */}
          <StatsPanel 
            tokenCount={tokens.length} 
            charCount={text.length} 
            text={text} 
            selectedModel={selectedModel} 
          />

          {/* Token Visualizer (Colored text blocks / IDs list) */}
          <TokenVisualizer 
            tokenObjects={tokenObjects} 
            selectedModel={selectedModel} 
            isLoading={isProcessing} 
          />
        </main>

        {/* Footer info & specifications */}
        <Footer />
        
      </div>
    </div>
  );
}

export default App;
