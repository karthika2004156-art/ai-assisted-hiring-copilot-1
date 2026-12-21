const aiConfig = require('../../config/aiConfig');

let OpenAIClient = null;
const getOpenAIClient = () => {
  if (!aiConfig.isOpenAIEnabled()) return null;
  if (!OpenAIClient) {
    const OpenAI = require('openai');
    OpenAIClient = new OpenAI({ apiKey: aiConfig.apiKey });
  }
  return OpenAIClient;
};

const parseJSONContent = (content) => {
  if (!content) return null;
  try {
    return JSON.parse(content);
  } catch {
    const start = content.indexOf('{');
    const end = content.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(content.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
};

const callOpenAIJSON = async ({ systemPrompt, userPrompt, temperature = 0.2, maxTokens = 800 }) => {
  const client = getOpenAIClient();
  if (!client) return null;

  const response = await client.chat.completions.create({
    model: aiConfig.model,
    temperature,
    max_tokens: maxTokens,
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ]
  });

  const content = response?.choices?.[0]?.message?.content;
  return parseJSONContent(content);
};

const callGeminiJSON = async ({ systemPrompt, userPrompt, temperature = 0.2, maxTokens = 800 }) => {
  if (!aiConfig.isGeminiEnabled()) return null;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(aiConfig.model)}:generateContent?key=${encodeURIComponent(aiConfig.apiKey)}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature,
        maxOutputTokens: maxTokens,
        responseMimeType: 'application/json'
      }
    })
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Gemini API ${response.status}: ${errText.slice(0, 200)}`);
  }

  const data = await response.json();
  const content = (data?.candidates?.[0]?.content?.parts || [])
    .map((part) => part?.text || '')
    .join('')
    .trim();
  return parseJSONContent(content);
};

/**
 * Calls the configured AI provider requesting a strict JSON object.
 * Returns null if AI is not configured or if the API call fails,
 * allowing callers to fall back to explicitly labelled development mock mode.
 */
const callAIJSON = async (payload) => {
  if (!aiConfig.isAIEnabled()) return null;

  try {
    if (aiConfig.isGeminiEnabled()) return await callGeminiJSON(payload);
    if (aiConfig.isOpenAIEnabled()) return await callOpenAIJSON(payload);
    return null;
  } catch (error) {
    console.warn(`[AI Fallback] ${aiConfig.activeProvider} call failed (${error.message}). Switching to development mock mode.`);
    return null;
  }
};

module.exports = { callAIJSON, callOpenAIJSON: callAIJSON };
