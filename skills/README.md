# Play How to Save the World in Claude

`how-to-save-the-world/` is a **Claude skill** that runs the full 96-mission
course inside an ordinary Claude conversation. Echelon teaches it one stage at
a time, in the same order as the app (Briefing → Drill → Visual Intel →
Integration → Drill → Debrief → Final), with the same campaign running
underneath: the Slide, the Vanguard and LATTICE.

There's no account, server or API key to set up. Your progress lives in a
**dossier** that you keep.

> The files in this folder are **generated** by `npm run build:skill` from
> `course-skill/` and `public/lessons.json`. Don't edit them by hand; edit the
> sources and rebuild.

## Install

### In the Claude app (claude.ai, desktop or mobile)

1. Download **[how-to-save-the-world.zip](https://github.com/NeuroverseOS/HowToSaveTheWorld/raw/main/skills/how-to-save-the-world.zip)**.
2. In Claude's **Settings → Capabilities**, make sure code execution and
   file creation are on (skills need them), then upload the zip under
   **Skills**.
3. Start a chat and say **"start How to Save the World."**

### In Claude Code

```bash
git clone https://github.com/NeuroverseOS/HowToSaveTheWorld.git
```

```bash
cp -r HowToSaveTheWorld/skills/how-to-save-the-world ~/.claude/skills/
```

Then, in any Claude Code session, say **"start How to Save the World."**

## How a session works

- **First time:** Echelon asks for your callsign, one real project you're
  working on (the missions keep returning to it), and your posting in the
  Vanguard. Then Mission 1 begins.
- **Moving through a mission:** answer Echelon's questions and say `advance`
  when you're ready for the next stage. Other commands: `re-engage` (get
  back on track), `dossier` (save now), `missions` (the list), `mission 12`
  (jump to a mission; nothing is locked), and `how does this work`.
- **Saving:** at the end of every mission you get an updated dossier, a
  text block that starts `HTSTW-DOSSIER v1` (saved as a file too, where
  Claude can create files). To continue later, start a new chat and paste
  or attach it.

Your Field Guide entries are your own words. The dossier is the whole
record, and it stays with you.

## Honest note on governance

In the [web app](https://howtosavetheworld.info), **code** decides what
Echelon can see at each stage (the Eight-Box Kernel; see
[HOW_ECHELON_WORKS.md](../docs/HOW_ECHELON_WORKS.md)). Echelon cannot read
ahead or draw on your past reflections during a drill, because that
information is never in its prompt.

A skill has no code layer. This one approximates the kernel by splitting
every mission into **one file per stage**, and instructing Claude to open
only the current stage's file and to follow the same stage-by-stage
visibility table. That works well in practice, but it is governance by
instruction, not by impossibility. For fully enforced governance, use the
app.

## Licence

The runner protocol is MIT. The course content (`course/`, plus
`protocol/voice.md` and `protocol/world.md`) is **CC BY-NC-SA 4.0**; see
`how-to-save-the-world/LICENSE-CONTENT.md`.

## Build your own course as a skill

Any course on this engine compiles the same way; see
[`course-skill/README.md`](../course-skill/README.md).
