// Single source of truth for how we call Gemini, shared by the browser-direct
// path and the edge relay.
//
// The model is Google's rolling alias, not a pinned version: pinned versions
// get retired, and a retired model makes a perfectly good key look broken.
export const GEMINI_MODEL = "gemini-flash-latest";

const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

export const GEMINI_GENERATE_URL = `${GEMINI_BASE}/${GEMINI_MODEL}:generateContent`;
export const GEMINI_STREAM_URL = `${GEMINI_BASE}/${GEMINI_MODEL}:streamGenerateContent?alt=sse`;

/** The key travels in a header, never the URL, so it stays out of request logs. */
export function geminiHeaders(apiKey: string): Record<string, string> {
  return {
    "Content-Type": "application/json",
    "x-goog-api-key": apiKey.trim(),
  };
}
