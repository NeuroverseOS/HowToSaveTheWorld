// Single source of truth for the OpenAI model, shared by the browser-direct
// path and the edge relay. When OpenAI retires a model, change it here.
export const OPENAI_MODEL = "gpt-6-luna";

// Spread into every request. Reasoning is off to keep missions fast and cheap,
// as they were on the previous model. Don't add temperature or max_tokens:
// this model family rejects them in some configurations.
export const OPENAI_REQUEST = { model: OPENAI_MODEL, reasoning_effort: "none" } as const;
