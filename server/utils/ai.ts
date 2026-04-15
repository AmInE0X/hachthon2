import { useRuntimeConfig, createError, useStorage } from '#imports';
import { GoogleGenAI } from '@google/genai';

// Simple in-memory cache using Nitro Storage
const cache = useStorage('cache');

/**
 * Base AI Call Function
 * Incorporates basic caching to save tokens and improve latency for repeated prompts
 */
export async function callAI(systemPrompt: string, userPrompt: string, useCache: boolean = true): Promise<string> {
  const config = useRuntimeConfig();
  const apiKey = config.geminiApiKey;

  if (!apiKey) {
    throw createError({ statusCode: 500, statusMessage: 'Gemini API key is missing.' });
  }

  // Initialize SDK
  const ai = new GoogleGenAI({ apiKey });

  // Create a cache key from prompts
  const cacheKey = `ai:${Buffer.from(systemPrompt + userPrompt).toString('base64').substring(0, 32)}`;
  
  if (useCache && await cache.hasItem(cacheKey)) {
    return await cache.getItem(cacheKey) as string;
  }

  // === MOCK MODE BYPASS ===
  // If the user hasn't provided a real API key (starting with AIza), provide a simulated response
  // so the application can still be tested and the UI won't break.
  if (!apiKey.startsWith('AIza')) {
    console.log('[MOCK MODE] Neural Engine returning simulated response due to missing API key.');
    // Delay to simulate AI generation time
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return JSON.stringify({
      type: "conflicts",
      content: "I've analyzed the schedule and found simulating conflicts because the API key is not configured.",
      data: [
        { time: "09:00 - 10:30", course: "MOCK-101", type: "TD", action: "REASSIGN" },
        { time: "11:00 - 12:30", course: "MOCK-102", type: "COURS", action: "RESOLVE" }
      ]
    });
  }

  try {
    // Using gemini-2.0-flash for high-speed dashboard intelligence
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.2, // Lowered for more precise scheduling logic
        maxOutputTokens: 1000
      }
    });

    const result = response.text?.trim();
    if (!result) {
      throw new Error('AI Engine returned an empty response. This may be due to safety filters.');
    }
    
    // Cache the result for 1 hour (3600 seconds)
    if (useCache) {
      await cache.setItem(cacheKey, result);
    }

    return result;
  } catch (error: any) {
    console.error('Gemini SDK Error:', error);
    throw createError({ 
      statusCode: 500, 
      statusMessage: `Gemini SDK Error: ${error.message}` 
    });
  }
}

// 1. generateText
export async function generateText(prompt: string) {
  const system = "You are a helpful and concise AI assistant.";
  return callAI(system, prompt);
}

// 2. summarizeText
export async function summarizeText(text: string) {
  const system = "You are a summarization engine. Condense the text into 2-3 concise bullet points focusing purely on the core meaning.";
  return callAI(system, text);
}

// 3. generateIdeas
export async function generateIdeas(topic: string) {
  const system = "You are a creative brainstorming engine. Return exactly 5 highly unique, actionable out-of-the-box ideas as bullet points for the given topic.";
  return callAI(system, topic, false); // Turn off cache for creative generation
}

// 4. explainCode
export async function explainCode(code: string) {
  const system = "You are a senior mentor. Explain the provided code simply, avoiding heavy jargon. Focus on WHAT it does and WHY it does it.";
  return callAI(system, code);
}

// 5. fixCode
export async function fixCode(code: string) {
  const system = "You are an expert engineer. Detect bugs in the provided code. Provide the fixed code first inside a markdown codeblock, then briefly list the bugs you found.";
  return callAI(system, code);
}

// 6. generateUI
export async function generateUI(prompt: string) {
  const system = "You are an expert UI/UX designer. Suggest a component structure and Tailwind classes matching the request. Be strict about modern design aesthetics.";
  return callAI(system, prompt, false);
}
