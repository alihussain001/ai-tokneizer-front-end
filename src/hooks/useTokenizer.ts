import { useState, useEffect } from 'react';
import { getEncoding, encodingForModel, Tiktoken } from 'js-tiktoken';
import { getTokenColor } from '../utils/colors';

// Cache for encoders to avoid re-instantiating on every selection change
const encoderCache: Record<string, Tiktoken> = {};

function getEncoder(modelId: string, encodingName: string): Tiktoken | null {
  const cacheKey = `${modelId}-${encodingName}`;
  if (encoderCache[cacheKey]) {
    return encoderCache[cacheKey];
  }

  try {
    let encoder: Tiktoken;
    // Prefer encodingForModel if it matches, otherwise fallback to getEncoding
    if (modelId === 'gpt-4o') {
      // js-tiktoken supports o200k_base for gpt-4o
      encoder = encodingForModel('gpt-4o');
    } else if (modelId === 'gpt-4') {
      encoder = encodingForModel('gpt-4');
    } else {
      encoder = getEncoding(encodingName as any);
    }
    encoderCache[cacheKey] = encoder;
    return encoder;
  } catch (error) {
    console.error(`Failed to load encoder for model: ${modelId}, encoding: ${encodingName}`, error);
    try {
      // Final fallback to cl100k_base
      const fallback = getEncoding('cl100k_base');
      encoderCache[cacheKey] = fallback;
      return fallback;
    } catch {
      return null;
    }
  }
}

// Safely retrieve token bytes from js-tiktoken internal maps with fallback
export function getSingleTokenBytes(encoder: Tiktoken, token: number): Uint8Array {
  const encAny = encoder as any;
  const bytes = encAny.textMap?.get(token) ?? encAny.inverseSpecialTokens?.[token];
  if (bytes) {
    return bytes;
  }
  
  // Decodes single token to string and encodes back to bytes if internals aren't accessible
  try {
    const str = encoder.decode([token]);
    return new TextEncoder().encode(str);
  } catch {
    return new Uint8Array();
  }
}

export interface TokenInfo {
  id: number;
  text: string;
  index: number;
  colorClass: {
    bg: string;
    text: string;
    border: string;
    name: string;
  };
}

export interface UseTokenizerResult {
  tokens: number[];
  tokenObjects: TokenInfo[];
  isProcessing: boolean;
  error: string | null;
}

export function useTokenizer(
  text: string,
  modelId: string,
  encodingName: string,
  debounceMs: number = 200
): UseTokenizerResult {
  const [tokens, setTokens] = useState<number[]>([]);
  const [tokenObjects, setTokenObjects] = useState<TokenInfo[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setIsProcessing(true);

    const handler = setTimeout(() => {
      try {
        if (!active) return;

        if (!text) {
          setTokens([]);
          setTokenObjects([]);
          setIsProcessing(false);
          setError(null);
          return;
        }

        const encoder = getEncoder(modelId, encodingName);
        if (!encoder) {
          throw new Error('Could not initialize tokenizer encoder.');
        }

        // Perform encoding
        const tokenIds = Array.from(encoder.encode(text));
        
        // Decode tokens chunk-by-chunk using TextDecoder with streaming
        const decoder = new TextDecoder('utf-8');
        const objects: TokenInfo[] = [];

        for (let i = 0; i < tokenIds.length; i++) {
          const id = tokenIds[i];
          const bytes = getSingleTokenBytes(encoder, id);
          
          // Using stream: true ensures partial multibyte characters (like emojis split across tokens)
          // do not decode into replacement characters until all bytes are collected.
          const decodedChunk = decoder.decode(bytes, { stream: true });
          
          objects.push({
            id,
            text: decodedChunk,
            index: i,
            colorClass: getTokenColor(i),
          });
        }

        // Flush any remaining characters in the stream buffer
        const remaining = decoder.decode();
        if (remaining && objects.length > 0) {
          objects[objects.length - 1].text += remaining;
        }

        if (active) {
          setTokens(tokenIds);
          setTokenObjects(objects);
          setError(null);
          setIsProcessing(false);
        }
      } catch (err: any) {
        console.error('Tokenization error:', err);
        if (active) {
          setError(err?.message || 'An error occurred during tokenization.');
          setIsProcessing(false);
        }
      }
    }, debounceMs);

    return () => {
      active = false;
      clearTimeout(handler);
    };
  }, [text, modelId, encodingName, debounceMs]);

  return {
    tokens,
    tokenObjects,
    isProcessing,
    error,
  };
}
