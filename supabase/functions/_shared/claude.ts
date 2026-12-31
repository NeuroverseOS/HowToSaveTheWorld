// Single source of truth for the Claude model, shared by the browser-direct
// path and the edge relay. When Anthropic retires a model, change it here.
export const CLAUDE_MODEL = "claude-sonnet-5-6";

// This model always thinks before it answers, and thinking counts toward
// max_tokens. Low effort keeps missions responsive; callers that ask for a
// short answer must add this headroom or the answer can come back empty.
export const CLAUDE_OUTPUT_CONFIG = { effort: "low" } as const;
export const CLAUDE_THINKING_HEADROOM = 4096;
