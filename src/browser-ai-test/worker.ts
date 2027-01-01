import { WebWorkerMLCEngineHandler } from "@mlc-ai/web-llm";

// The model runs in a worker so the page stays responsive while it thinks.
const handler = new WebWorkerMLCEngineHandler();
self.onmessage = (event: MessageEvent) => handler.onmessage(event);
