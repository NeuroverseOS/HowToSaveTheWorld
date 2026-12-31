/**
 * Read a streaming chat response from any supported provider, calling onText
 * with the full reply so far each time it grows. Handles the four wire
 * formats Echelon speaks and lines split across network chunks.
 */
export async function readEchelonStream(
  body: ReadableStream<Uint8Array>,
  onText: (fullText: string) => void
): Promise<string> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let fullText = "";

  const handleLine = (rawLine: string) => {
    const line = rawLine.trim();
    const json = line.startsWith("data:") ? line.slice(5).trim() : line;
    if (!json.startsWith("{")) return; // blank lines, event names, [DONE]
    let parsed;
    try {
      parsed = JSON.parse(json);
    } catch {
      return;
    }
    // Providers can accept the request and still fail mid-stream.
    if (parsed.error) {
      throw new Error(parsed.error.message ?? String(parsed.error));
    }
    const text =
      parsed.choices?.[0]?.delta?.content ?? // OpenAI
      parsed.delta?.text ?? // Anthropic
      parsed.candidates?.[0]?.content?.parts?.[0]?.text ?? // Gemini
      parsed.message?.content; // Ollama
    if (typeof text === "string" && text) {
      fullText += text;
      onText(fullText);
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    buffer += done ? decoder.decode() : decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = done ? "" : lines.pop() ?? "";
    lines.forEach(handleLine);
    if (done) return fullText;
  }
}
