const configuredProvider = (process.env.AI_MODEL_PROVIDER || 'rule-based-or-openai').trim().toLowerCase();
const openaiApiKey = (process.env.OPENAI_API_KEY || '').trim();
const geminiApiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();

const resolveProvider = () => {
  if (configuredProvider === 'rule-based' || configuredProvider === 'mock' || configuredProvider === 'development-mock') {
    return 'mock';
  }
  if (configuredProvider === 'gemini' || configuredProvider === 'google') {
    return geminiApiKey ? 'gemini' : 'mock';
  }
  if (configuredProvider === 'openai') {
    return openaiApiKey ? 'openai' : 'mock';
  }
  // rule-based-or-openai (legacy default): prefer Gemini if configured, else OpenAI, else mock
  if (geminiApiKey) return 'gemini';
  if (openaiApiKey) return 'openai';
  return 'mock';
};

const provider = resolveProvider();

const isAIEnabled = () => provider !== 'mock';
const isOpenAIEnabled = () => provider === 'openai';
const isGeminiEnabled = () => provider === 'gemini';

const model =
  process.env.AI_MODEL ||
  (provider === 'gemini'
    ? process.env.GEMINI_MODEL || 'gemini-2.0-flash'
    : process.env.OPENAI_MODEL || 'gpt-4o-mini');

module.exports = {
  provider: configuredProvider,
  activeProvider: provider,
  apiKey: provider === 'gemini' ? geminiApiKey : openaiApiKey,
  openaiApiKey,
  geminiApiKey,
  model,
  isAIEnabled,
  isOpenAIEnabled,
  isGeminiEnabled,
  getActiveMode: () => (isAIEnabled() ? provider : 'development-mock'),
  scoringWeights: {
    requiredSkills: 0.70,
    preferredSkills: 0.20,
    experienceMatch: 0.10
  },
  shortlistThreshold: 70,
  interviewPassThreshold: 60
};