// Prototype: can a small in-browser model teach a real mission? Uses the same
// prompt kernel as the live site. Nothing here is sent or saved; the chat is
// held in memory and only the model file is cached by the browser.
import {
  CreateWebWorkerMLCEngine,
  deleteModelAllInfoInCache,
  hasModelInCache,
  type WebWorkerMLCEngine,
} from "@mlc-ai/web-llm";
import {
  assembleEchelonPrompt,
  getStageContent,
} from "../../supabase/functions/_shared/prompt-kernel.ts";
import { filterContentByVisibility } from "../../supabase/functions/_shared/visibility-rules.ts";

interface ModelChoice {
  base: string;
  name: string;
  note: string;
}

// Sizes are the library's stated GPU memory needs; downloads are a bit smaller.
const MODELS: ModelChoice[] = [
  { base: "LFM2.5-1.2B-Instruct", name: "Small: LFM2.5 1.2B", note: "About 1 GB. Fastest; start here on an older laptop." },
  { base: "Qwen3.5-2B", name: "Medium: Qwen3.5 2B", note: "About 2.2 GB. A balance of speed and quality." },
  { base: "gemma-4-E2B-it", name: "Large: Gemma 4 E2B", note: "About 3.4 GB. Likely the best coach; needs a newer computer." },
];
// Automated checks only: ?model=<base id> swaps in any other library model.
const override = new URLSearchParams(location.search).get("model");
if (override) MODELS.unshift({ base: override, name: override, note: "Chosen in the page address." });

const STAGES = [
  ["briefing", "Mission Briefing"],
  ["drill1", "Primary Drill"],
  ["hp", "Integration"],
  ["drill2", "Secondary Drill"],
  ["debrief", "Debrief"],
  ["final", "Final Reflection"],
  ["complete", "Complete"],
] as const;

const WORLD = [
  "WORLD STATE (campaign continuity — weave lightly into narration, never lecture about it):",
  "- Campaign objective: keep the arriving machine layer in many hands. The Vanguard is building LATTICE — an open coordination layer for the Open Robotics Network — before the Slide locks autonomy into few.",
  "- This operator is a fresh recruit; their posting is not yet assigned.",
].join("\n");

const el = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const loadBtn = el<HTMLButtonElement>("load");
const removeBtn = el<HTMLButtonElement>("remove");
const sendBtn = el<HTMLButtonElement>("send");
const stopBtn = el<HTMLButtonElement>("stop");
const nextBtn = el<HTMLButtonElement>("next");
const restartBtn = el<HTMLButtonElement>("restart");
const input = el<HTMLTextAreaElement>("input");
const chat = el("chat");

type Turn = { role: "user" | "assistant"; content: string };
// deno-lint-ignore no-explicit-any
let lesson: any;
let engine: WebWorkerMLCEngine | null = null;
let worker: Worker | null = null;
let suffix = "q4f16_1-MLC";
let loadedName = "";
let loadedBase = "";
let history: Turn[] = [];
let stageIndex = 0;
let busy = false;
let loadSeconds = 0;
let fromCache = false;
let replies: { first: number; speed: number }[] = [];

const selected = () => MODELS[Number(document.querySelector<HTMLInputElement>("input[name=model]:checked")?.value ?? 0)];
const modelId = (m: ModelChoice) => `${m.base}-${suffix}`;

function say(id: string, text: string, bad = false) {
  el(id).textContent = text;
  el(id).classList.toggle("bad", bad);
}

function setBusy(value: boolean) {
  busy = value;
  sendBtn.disabled = nextBtn.disabled = restartBtn.disabled = loadBtn.disabled = removeBtn.disabled = value;
  if (stageIndex === STAGES.length - 1) nextBtn.disabled = true;
  stopBtn.hidden = !value || !engine;
}

async function refreshModel() {
  const cached = await hasModelInCache(modelId(selected())).catch(() => false);
  loadBtn.textContent = cached ? "Start" : "Download and start";
  removeBtn.hidden = !cached;
}

function addMessage(role: Turn["role"], text: string) {
  const box = document.createElement("div");
  box.className = `msg ${role}`;
  const body = document.createElement("span");
  body.textContent = text;
  box.append(body);
  chat.append(box);
  return { box, body };
}

function systemPrompt(stage: string) {
  return assembleEchelonPrompt({
    callsign: "Recruit",
    traitTags: [],
    stage,
    stageContent: filterContentByVisibility(getStageContent(lesson, stage), stage),
    world: { context: WORLD },
  });
}

async function ask(turn: string, showTurn: boolean) {
  if (!engine || busy) return;
  const stage = STAGES[stageIndex][0];
  if (showTurn) addMessage("user", turn);
  // Small context window: keep only the most recent exchanges, starting on a
  // user turn because some models require it.
  const recent = history.slice(-6);
  while (recent[0]?.role === "assistant") recent.shift();
  const sent: Turn[] = [...recent, { role: "user", content: turn }];

  const { box, body } = addMessage("assistant", "Thinking…");
  setBusy(true);
  const started = performance.now();
  let firstAt = 0;
  let text = "";
  let speed = 0;
  try {
    const stream = await engine.chat.completions.create({
      messages: [{ role: "system", content: systemPrompt(stage) }, ...sent],
      stream: true,
      stream_options: { include_usage: true },
      temperature: 0.6,
      max_tokens: 500,
      // These small models coach better and faster without a hidden reasoning pass.
      ...(loadedBase.startsWith("Qwen") ? { extra_body: { enable_thinking: false } } : {}),
    });
    for await (const chunk of stream) {
      const piece = chunk.choices[0]?.delta?.content;
      if (piece) {
        if (!firstAt) firstAt = performance.now();
        text += piece;
        body.textContent = text.replace(/<think>[\s\S]*?<\/think>\s*/g, "").trimStart();
      }
      if (chunk.usage) speed = chunk.usage.extra.decode_tokens_per_s;
    }
    const clean = text.replace(/<think>[\s\S]*?<\/think>\s*/g, "").trim();
    if (!clean) {
      body.textContent = "No reply came back. Try sending again.";
      return;
    }
    history.push({ role: "user", content: turn }, { role: "assistant", content: clean });
    const first = (firstAt - started) / 1000;
    replies.push({ first, speed });
    const meta = document.createElement("span");
    meta.className = "meta";
    meta.textContent = `First words after ${first.toFixed(1)}s, then ${wordsPerSecond(speed)} words per second`;
    box.append(meta);
    showStats();
  } catch (error) {
    body.textContent = `The model stopped: ${error instanceof Error ? error.message : String(error)}`;
    box.classList.add("bad");
  } finally {
    setBusy(false);
  }
}

// English averages roughly three words for every four tokens.
const wordsPerSecond = (tokens: number) => (tokens * 0.75).toFixed(1);

function enterStage(index: number) {
  stageIndex = index;
  const [stage, label] = STAGES[index];
  say("stage", `Stage ${index + 1} of ${STAGES.length}: ${label}`);
  // Same cue the live site sends when a stage opens.
  const cue: Record<string, string> = {
    drill1: lesson.drill1_prompt,
    hp: `${lesson.head}\n\n${lesson.practical}`,
    drill2: lesson.drill2_prompt,
    debrief: lesson.debrief,
    final: lesson.final_question,
  };
  return ask(cue[stage] || `[STAGE_CONTENT: ${stage}]`, false);
}

function restart() {
  history = [];
  replies = [];
  chat.replaceChildren();
  return enterStage(0);
}

function rows(): [string, string][] {
  const avg = (key: "first" | "speed") => replies.reduce((sum, r) => sum + r[key], 0) / replies.length;
  return [
    ["Model", loadedName],
    [fromCache ? "Start-up (already downloaded)" : "Download and start-up", `${loadSeconds.toFixed(0)} seconds`],
    ["Replies measured", String(replies.length)],
    ["Average wait for first words", `${avg("first").toFixed(1)} seconds`],
    ["Average speed", `${wordsPerSecond(avg("speed"))} words per second (people read about 4)`],
  ];
}

function showStats() {
  el("results").hidden = false;
  el("stats").replaceChildren(
    ...rows().flatMap(([key, value]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = key;
      dd.textContent = value;
      return [dt, dd];
    })
  );
}

async function load() {
  const model = selected();
  setBusy(true);
  el("mission").hidden = el("results").hidden = true;
  el("bar").hidden = false;
  say("progress", "Starting…");
  worker?.terminate();
  engine = null;
  const started = performance.now();
  try {
    fromCache = await hasModelInCache(modelId(model)).catch(() => false);
    worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
    const crashed = new Promise<never>((_, reject) => {
      worker!.onerror = (event) => reject(new Error(event.message || "the model's background process failed to start"));
    });
    engine = await Promise.race([
      CreateWebWorkerMLCEngine(worker, modelId(model), {
        initProgressCallback: ({ progress, text }) => {
          el<HTMLProgressElement>("bar").value = progress;
          say("progress", text);
        },
      }),
      crashed,
    ]);
    loadSeconds = (performance.now() - started) / 1000;
    loadedName = model.name;
    loadedBase = model.base;
    say("progress", `Ready in ${loadSeconds.toFixed(0)} seconds.`);
    el("mission").hidden = false;
  } catch (error) {
    engine = null;
    worker?.terminate();
    say("progress", `This model couldn't start: ${error instanceof Error ? error.message : String(error)}. Try a smaller one.`, true);
  } finally {
    el("bar").hidden = true;
    setBusy(false);
    await refreshModel();
  }
  if (engine) await restart();
}

async function init() {
  MODELS.forEach((model, i) => {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "model";
    radio.value = String(i);
    radio.checked = i === 0;
    radio.addEventListener("change", () => void refreshModel());
    const text = document.createElement("span");
    const note = document.createElement("small");
    note.textContent = model.note;
    text.append(model.name, note);
    label.append(radio, text);
    el("models").append(label);
  });

  // deno-lint-ignore no-explicit-any
  const gpu = (navigator as any).gpu;
  const adapter = await gpu?.requestAdapter().catch(() => null);
  if (!adapter) {
    say("support", "This browser can't run a model locally. Use a current version of Chrome or Edge on a laptop or desktop.", true);
    return;
  }
  if (!adapter.features.has("shader-f16")) suffix = "q4f32_1-MLC";
  try {
    const response = await fetch("/lessons.json");
    lesson = (await response.json())[0];
  } catch {
    say("support", "The mission couldn't be loaded. Check your connection and reload the page.", true);
    return;
  }
  say("support", "This browser can run a model. How well depends on the computer.");
  await refreshModel();
  loadBtn.disabled = false;
}

loadBtn.addEventListener("click", () => void load());
removeBtn.addEventListener("click", async () => {
  await deleteModelAllInfoInCache(modelId(selected()));
  await refreshModel();
  say("progress", "Deleted from this browser.");
});
el("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text || busy) return;
  input.value = "";
  void ask(text, true);
});
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    el<HTMLFormElement>("form").requestSubmit();
  }
});
stopBtn.addEventListener("click", () => void engine?.interruptGenerate());
nextBtn.addEventListener("click", () => void enterStage(stageIndex + 1));
restartBtn.addEventListener("click", () => void restart());
el("copy").addEventListener("click", async () => {
  const transcript = history.map((t) => `${t.role === "user" ? "ME/STAGE" : "ECHELON"}: ${t.content}`).join("\n\n");
  await navigator.clipboard.writeText(`${rows().map((r) => r.join(": ")).join("\n")}\n\n${transcript}`);
  say("copied", "Copied.");
});

void init();
