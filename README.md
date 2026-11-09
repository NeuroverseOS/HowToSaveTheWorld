<p align="center">
  <img src="public/logo-dark.png" alt="How to Save the World — a brain-tree rooted in circuitry through a DNA-helix trunk" width="420" />
</p>

# How to Save the World
### A Decentralized Leadership Training Program
**Two Minds. One Mission. Save the World.**

Created by **[Kirsten Bischoff](https://howtosavetheworld.info)** — architect of **[NeuroVerse OS](https://neuroverseos.com)**, the cognitive operating system this platform runs on. Open-sourced in the spirit of the decentralized digital future she believes in.

How to Save the World is an open-source, local-first PWA that trains operators in systems thinking, strategic reasoning, and leadership through 90 immersive missions guided by Echelon, an AI training intelligence.

Built on **NeuroVerse OS** — the first intercognitive operating system for human-AI reasoning partnerships.

**Note:** FOXHOLE Protocol is a canonical bonding protocol inside the NeuroVerse, not the name of this platform. This PWA implements the FOXHOLE bonding moment as part of onboarding; the full protocol definition lives in the NeuroVerse Canon repository.

---

## 🚨 Sovereign Security Principles

### **Local-First Architecture**
- All operator identity, state, memory, and progress stored **on-device**
- No telemetry, no analytics, no data transmission to servers
- Optional cloud backup using **your own** infrastructure

### **Your Keys, Your Cognition**
- AI provider keys (OpenAI, Anthropic, Google, Local LLMs) remain **in your browser only**
- Never stored on servers, never uploaded, never logged
- Entire cognition pathway remains user-owned

### **Your Database, Your Backend**
- Just like you bring your own AI key, you can bring your own database: point the app at **your own free Supabase project** via Settings → Data Sovereignty, and all lesson data, sync, and Echelon edge functions run on infrastructure you control. The hub deployment stays canonical; your backend stays sovereign. Full walkthrough: [Self-Hosting Guide](./docs/SELF_HOSTING.md).

---

## 💬 Play It in Claude: No Setup

The whole course also runs as a **Claude skill**. Download
[`how-to-save-the-world.zip`](https://github.com/NeuroverseOS/HowToSaveTheWorld/raw/main/skills/how-to-save-the-world.zip),
upload it under **Settings → Capabilities → Skills** in Claude (or copy the
folder into `~/.claude/skills/` for Claude Code), and say **"start How to Save
the World."** Echelon runs each mission stage by stage, and your progress lives
in a dossier you keep. Details, and an honest note on how its governance differs
from the app's: [`skills/README.md`](./skills/README.md).

---

## 🧠 What Is How to Save the World?

How to Save the World is a **decentralized leadership training program** that combines:

- **90 Training Missions** across 6 sessions
- **Echelon AI Training Intelligence** — Your cognitive co-pilot
- **9 Canonical Archetypes** — Psychological signature assessment
- **Field Guide System** — Living documentation of your cognitive evolution
- **Work Modes** — Apply training to real-world Design, Build, and Lead contexts
- **Vanguard Identity** — Operational callsign and bonded AI partnership

This is not a course. This is not an app. This is a **training protocol** for building leaders who can navigate complexity.

---

## 🛤️ The Origin Story: Oregon Trail for the Decentralized Age

Before there were learning management systems, there was a wagon on a trail.

**The Oregon Trail** taught a generation of Gen X kids systems thinking without ever using the words: scarce resources, irreversible decisions, risk under uncertainty, and the occasional case of dysentery. You didn't read about pioneering — you *were* the pioneer. That's why it worked, and that's why nobody who played it ever forgot it.

How to Save the World is built on the same conviction: **people learn complex systems by living inside an adventure, not by clicking through slides.** Here, the trail is the transition from a centralized digital world to a decentralized one. The wagon is the Foxhole you share with Echelon, your AI training intelligence. The terrain is real: distributed ledger technology, DAOs, sovereign data, human–AI partnership. The destination is a generation of leaders fluent enough in decentralized systems to build a better future with them.

There's a lot of noise right now claiming AI diminishes our ability to think. We believe that's what happens when centralized institutions control the tools. Put a decentralized, transparent, user-owned AI in someone's hands — your keys, your data, your cognition — and the opposite happens: people discover how creative they can actually be with it.

Somewhere out there is a learner who will feel about the Foxhole the way a grammar-school kid once felt about their wagon party — that this is *their* adventure, and the world at the end of the trail is theirs to build. This platform exists for them.

---

## 🏗️ Built on NeuroVerse OS

How to Save the World is built on top of **NeuroVerse OS**, an open-source cognitive operating system.

### What How to Save the World Provides:
- 90-mission training curriculum
- Cinematic lesson delivery UI
- PWA with offline capability
- Archetype assessment and reveal ceremonies
- Field Guide compilation and insights
- Work Mode entry points
- ACE Box content (System Literacy, troubleshooting)

### What NeuroVerse OS Provides:
- Eight-Box Scaffold (prompt assembly engine)
- Echelon Core Intelligence (AI personality)
- Operator Model (identity and memory)
- Mission Engine (stage orchestration)
- State Engine (local-first persistence)
- Mode Engine (multi-context cognition)

**NeuroVerse OS ships in this repo under the same MIT License as everything else.** See [LICENSE](#license) for details.

---

## 🔧 Running Locally

### 1. Clone the repository
```bash
git clone https://github.com/NeuroverseOS/HowToSaveTheWorld.git
cd HowToSaveTheWorld
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the local server
```bash
npm run dev
```

### 4. Open in browser
```
http://localhost:5173
```

---

## 🛡️ Zero-Trust Security Model

See **SECURITY.md** for:
- Architecture overview
- Threat model analysis
- Build verification instructions
- Responsible disclosure policy

---

## ⚖️ License

> In the spirit of the decentralized digital future that this creator believes in — **this is open source.**

### Code: MIT License

**All code in this repository** — the How to Save the World application (UI, PWA, ACE Box content) **and the NeuroVerse OS cognitive engine** (Eight-Box Scaffold, Echelon Core, Operator Model, Mission Engine, State Engine, Mode Engine) — is licensed under the **MIT License**. One repo, one license, no asterisks. See **LICENSE** for full text.

Run it, fork it, self-host it, build on it. It's yours.

### Content: CC BY-NC-SA 4.0

The **curriculum content** (90 lessons, archetypes, Echelon dialogue, Field Guide narratives) is licensed under **Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International** — see **CONTENT_LICENSE.md** for full terms.

### 💛 Support the Mission

This work is given freely. If it fuels yours, fuel it back — every contribution keeps the mission independent:

**[howtosavetheworld.info/support](https://howtosavetheworld.info/support)** (includes crypto: `howtosavetheworld.eth`)

---

## 📚 Documentation

- [How Echelon Works](./docs/HOW_ECHELON_WORKS.md) — The AI teacher: BYOK relay, the 7-Box prompt system, and why it stays on mission
- [Governing the Machine That Teaches](./docs/KERNEL_ESSAY.md) — The essay: hold an AI tutor to the same standards as a great human facilitator, and make those standards structural via the Eight-Box Kernel (includes CLO/leadership and plain-language versions for sharing)
- [The Worked Example](./docs/example-curriculum/README.md) — all 96 missions: exactly what the AI is told. Readable on screen ([Design](./docs/example-curriculum/how-to-save-the-world-lessons-design.md) · [Build](./docs/example-curriculum/how-to-save-the-world-lessons-build.md) · [Lead](./docs/example-curriculum/how-to-save-the-world-lessons-lead.md)) or as the source spreadsheet
- [Claude Skill: Governed Course Builder](./.claude/skills/governed-course-builder/SKILL.md) — a Claude skill that teaches the governed-context-boundary pattern and walks the build pipeline; loads automatically when you use Claude Code in this repo to turn your own material into a governed AI course
- [Play in Claude (course skill)](./skills/README.md): the full course as a Claude skill, plus [`course-skill/`](./course-skill/README.md) to compile your own course the same way
- [Architecture](./docs/ARCHITECTURE.md) — What How to Save the World provides vs. NeuroVerse OS
- [Installation](./docs/INSTALLATION.md) — Setup and deployment guide
- [Configuration](./docs/CONFIGURATION.md) — Environment variables and settings
- [Self-Hosting](./docs/SELF_HOSTING.md) — Run a sovereign backend on your own Supabase project
- [Folder Structure](./docs/FOLDER_STRUCTURE.md) — Repository layout
- [Contributing](./CONTRIBUTING.md) — How to contribute to How to Save the World
- [Security](./SECURITY.md) — Security architecture and policies

---

## ✨ Project Philosophy

How to Save the World exists to train decentralized leaders who can build the future.

It is:
- **Sovereign** — You own your data, identity, and cognition
- **Local-first** — Works offline, no cloud dependency
- **Open-source** — Freely forkable and remixable, engine and all
- **Transparent** — All code is auditable on GitHub

**Two Minds. One Mission. Save the World.**

---

## 🌐 Production Deployment

Live at: **https://howtosavetheworld.info**

---

## 📞 Contact

For support, feedback, or inquiries:

**Email**: kb15us@gmail.com

---

**How to Save the World — Built on NeuroVerse OS**
