import React, { useState, useRef, useMemo } from 'react';
import { type TokenInfo, getSingleTokenBytes } from '../hooks/useTokenizer';
import { Copy, Check, Info } from 'lucide-react';
import { type ModelConfig } from '../utils/helpers';
import { getEncoding, encodingForModel } from 'js-tiktoken';

interface TokenVisualizerProps {
  tokenObjects: TokenInfo[];
  selectedModel: ModelConfig;
  isLoading: boolean;
}

type TabType = 'text' | 'ids';

export const TokenVisualizer: React.FC<TokenVisualizerProps> = ({
  tokenObjects,
  selectedModel,
  isLoading,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('text');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [copied, setCopied] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Compute character ranges for each token
  const tokensWithMetadata = useMemo(() => {
    let cursor = 0;
    
    // Retrieve encoder to get byte arrays
    let encoder: any = null;
    try {
      if (selectedModel.id === 'gpt-4o') {
        encoder = encodingForModel('gpt-4o');
      } else if (selectedModel.id === 'gpt-4') {
        encoder = encodingForModel('gpt-4');
      } else {
        encoder = getEncoding(selectedModel.encoding);
      }
    } catch (e) {
      console.warn('Could not instantiate encoder for visualizer bytes lookup', e);
    }

    return tokenObjects.map((token) => {
      const start = cursor;
      const end = cursor + token.text.length;
      cursor = end;

      let hexBytes = '';
      let decBytes = '';
      if (encoder) {
        try {
          const bytes = getSingleTokenBytes(encoder, token.id);
          const bytesArray = Array.from(bytes) as number[];
          decBytes = `[${bytesArray.join(', ')}]`;
          hexBytes = bytesArray.map(b => b.toString(16).toUpperCase().padStart(2, '0')).join(' ');
        } catch {
          // Fallback if token id cannot be decoded
        }
      }

      return {
        ...token,
        start,
        end,
        hexBytes,
        decBytes,
      };
    });
  }, [tokenObjects, selectedModel]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Tooltip position offsets
    const xOffset = 15;
    const yOffset = -85;
    
    setTooltipPos({
      x: e.clientX - rect.left + xOffset,
      y: e.clientY - rect.top + yOffset,
    });
  };

  const handleCopy = () => {
    if (tokenObjects.length === 0) return;
    
    let content = '';
    if (activeTab === 'text') {
      content = tokenObjects.map(t => t.text).join('');
    } else {
      content = JSON.stringify(tokenObjects.map(t => t.id));
    }

    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const hoveredToken = hoveredIndex !== null ? tokensWithMetadata[hoveredIndex] : null;

  // Format special characters for visualization in tooltip
  const formatSpecialChars = (str: string) => {
    return str
      .replace(/ /g, '·')
      .replace(/\n/g, '↵\n')
      .replace(/\t/g, '⇥');
  };

  return (
    <div className="w-full bg-openai-card border border-openai-border rounded-xl shadow-md overflow-hidden flex flex-col">
      {/* Header section */}
      <div className="px-4 py-3 bg-openai-bg/40 border-b border-openai-border flex items-center justify-between select-none">
        <span className="text-xs font-semibold uppercase tracking-wider text-openai-muted">
          Token Visualization
        </span>

        {tokenObjects.length > 0 && (
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-openai-card border border-openai-border hover:border-openai-muted text-xs text-openai-muted hover:text-white rounded-lg transition-all"
            title="Copy contents"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-openai-green" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy {activeTab === 'text' ? 'Text' : 'Token IDs'}
              </>
            )}
          </button>
        )}
      </div>

      {/* Main visualization container */}
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredIndex(null)}
        className="relative min-h-48 max-h-96 overflow-y-auto p-5 font-mono text-sm leading-relaxed whitespace-pre-wrap select-text scroll-smooth"
      >
        {isLoading && (
          <div className="absolute inset-0 bg-openai-card/65 backdrop-blur-sm flex items-center justify-center text-openai-muted select-none">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-openai-green border-t-transparent rounded-full animate-spin" />
              Tokenizing input...
            </div>
          </div>
        )}

        {tokenObjects.length === 0 ? (
          <div className="h-40 flex flex-col items-center justify-center text-openai-muted select-none">
            <Info className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-xs">Visual token blocks will be generated here as you type.</p>
          </div>
        ) : activeTab === 'text' ? (
          // Text mode: Render color-coded text tokens
          tokensWithMetadata.map((token, idx) => {
            const isHovered = hoveredIndex === idx;
            const style: React.CSSProperties = {
              backgroundColor: token.colorClass.bg,
              color: token.colorClass.text,
              border: `1px solid ${isHovered ? 'rgba(255, 255, 255, 0.6)' : token.colorClass.border}`,
              transition: 'all 0.15s ease',
            };

            // Custom wrapper class for spacing and hover highlight
            return (
              <span
                key={idx}
                onMouseEnter={() => setHoveredIndex(idx)}
                style={style}
                className={`
                  inline-block rounded-sm px-0.5 relative cursor-help select-text
                  ${hoveredIndex !== null && !isHovered ? 'opacity-40 filter blur-[0.3px]' : 'opacity-100'}
                `}
              >
                {token.text || '\u200B' /* use zero-width space if token string is empty */}
              </span>
            );
          })
        ) : (
          // Token IDs mode: Render color-coded ID badges
          <div className="flex flex-wrap gap-1.5 p-1 select-text">
            {tokensWithMetadata.map((token, idx) => {
              const isHovered = hoveredIndex === idx;
              const style: React.CSSProperties = {
                backgroundColor: token.colorClass.bg,
                color: token.colorClass.text,
                border: `1px solid ${isHovered ? 'rgba(255, 255, 255, 0.6)' : token.colorClass.border}`,
                transition: 'all 0.15s ease',
              };

              return (
                <span
                  key={idx}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  style={style}
                  className={`
                    inline-flex items-center justify-center px-2.5 py-0.5 rounded text-xs cursor-help font-mono font-medium
                    ${hoveredIndex !== null && !isHovered ? 'opacity-40 filter blur-[0.3px]' : 'opacity-100'}
                  `}
                >
                  {token.id}
                </span>
              );
            })}
          </div>
        )}

        {/* Floating Tooltip Inspector */}
        {hoveredToken && (
          <div
            style={{
              position: 'absolute',
              left: `${tooltipPos.x}px`,
              top: `${tooltipPos.y}px`,
              zIndex: 50,
            }}
            className="w-72 bg-[#0e1117] border border-[#2f3640] rounded-lg shadow-2xl p-3 text-xs select-none pointer-events-none transition-all duration-75 text-openai-text"
          >
            <div className="flex items-center justify-between border-b border-openai-border pb-1.5 mb-1.5 font-sans">
              <span className="font-semibold text-white">Token Inspector</span>
              <span className="font-mono bg-openai-border px-1.5 py-0.5 rounded text-[10px] text-openai-muted">
                Index: #{hoveredToken.index}
              </span>
            </div>

            <div className="space-y-1.5 font-sans">
              <div>
                <span className="text-openai-muted">Token ID: </span>
                <span className="font-mono font-bold text-white text-glow">{hoveredToken.id}</span>
              </div>
              
              <div>
                <span className="text-openai-muted">Char Range: </span>
                <span className="font-mono text-white">
                  {hoveredToken.start}-{hoveredToken.end} ({hoveredToken.text.length} chars)
                </span>
              </div>

              <div>
                <span className="text-openai-muted block mb-0.5">Decoded Chunk:</span>
                <div className="font-mono bg-openai-bg/60 border border-openai-border/40 rounded p-1.5 text-white max-h-12 overflow-hidden overflow-y-auto whitespace-pre-wrap text-[11px] leading-tight break-all">
                  {hoveredToken.text ? formatSpecialChars(hoveredToken.text) : <span className="italic text-openai-muted">[Empty byte segment]</span>}
                </div>
              </div>

              {hoveredToken.hexBytes && (
                <div>
                  <span className="text-openai-muted block mb-0.5">UTF-8 Hex Bytes:</span>
                  <div className="font-mono bg-openai-bg/40 px-1.5 py-0.5 rounded text-[10px] text-orange-300 break-all">
                    {hoveredToken.hexBytes}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer tab bar switcher */}
      <div className="px-4 py-2.5 bg-openai-bg/20 border-t border-openai-border flex items-center justify-start gap-1 select-none">
        <button
          onClick={() => setActiveTab('text')}
          className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
            activeTab === 'text'
              ? 'bg-openai-card border border-openai-border text-white shadow-sm'
              : 'text-openai-muted hover:text-white border border-transparent'
          }`}
        >
          Text
        </button>
        <button
          onClick={() => setActiveTab('ids')}
          className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
            activeTab === 'ids'
              ? 'bg-openai-card border border-openai-border text-white shadow-sm'
              : 'text-openai-muted hover:text-white border border-transparent'
          }`}
        >
          Token IDs
        </button>
      </div>
    </div>
  );
};
