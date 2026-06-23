import React from 'react';
import { type ModelConfig, SUPPORTED_MODELS } from '../utils/helpers';
import { Layers } from 'lucide-react';

interface ModelSelectorProps {
  selectedModel: ModelConfig;
  onModelChange: (model: ModelConfig) => void;
}

export const ModelSelector: React.FC<ModelSelectorProps> = ({
  selectedModel,
  onModelChange,
}) => {
  return (
    <div className="w-full mb-6">
      <label className="block text-xs font-semibold uppercase tracking-wider text-openai-muted mb-2 select-none">
        Select Model / Tokenizer Encoding
      </label>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 bg-openai-bg/40 border border-openai-border p-1.5 rounded-xl">
        {SUPPORTED_MODELS.map((model) => {
          const isActive = model.id === selectedModel.id;
          return (
            <button
              key={model.id}
              onClick={() => onModelChange(model)}
              className={`
                relative flex flex-col items-start p-3 rounded-lg border text-left transition-all duration-200 group
                ${isActive 
                  ? 'bg-openai-card border-openai-border text-white shadow-sm ring-1 ring-openai-green/30' 
                  : 'bg-transparent border-transparent text-openai-muted hover:bg-openai-card/30 hover:text-white'
                }
              `}
            >
              <div className="font-medium text-sm transition-colors duration-150">
                {model.name}
              </div>
              
              <div className="flex items-center gap-1 mt-1 text-[10px] font-mono tracking-tight text-openai-muted select-all">
                <Layers className="w-2.5 h-2.5" />
                {model.encoding}
              </div>

              {isActive && (
                <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-openai-green rounded-full shadow-[0_0_8px_#10a37f]" />
              )}
            </button>
          );
        })}
      </div>
      
      <div className="mt-2 text-xs text-openai-muted px-1 select-none">
        {selectedModel.description}
      </div>
    </div>
  );
};
