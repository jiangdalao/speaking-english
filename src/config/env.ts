// API configuration – values come from .env at build time via Expo's EXPO_PUBLIC_ prefix.
export const OPENAI_API_KEY =
    process.env.EXPO_PUBLIC_OPENAI_API_KEY || '';

// Custom base URL (yunwu.ai proxy)
export const OPENAI_API_BASE =
    process.env.EXPO_PUBLIC_OPENAI_BASE_URL || 'https://api.openai.com/v1';

// Chat model – deepseek-v3.2 via yunwu.ai
export const LLM_MODEL =
    process.env.EXPO_PUBLIC_OPENAI_MODEL || 'deepseek-v3.2';

// Whisper STT – this still hits the OpenAI-compatible /audio/transcriptions endpoint
export const STT_MODEL = 'whisper-1';
