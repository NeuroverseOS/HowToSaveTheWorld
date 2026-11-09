# course-skill: compile a course into a Claude skill

This folder turns any course on this engine into a **self-contained Claude
skill**. Learners can then take the course inside a normal Claude
conversation, with no app, server or API key.

```
course-skill/
  runner/                      the generic mission runner (MIT, course-agnostic)
    SKILL.template.md          the skill's entry point, with {{PLACEHOLDERS}}
    protocol/stages.md         stage flow, delivery rules and the visibility table
    protocol/dossier.md        the learner-owned progress record
  courses/
    how-to-save-the-world/     one folder per course
      course.json              title, instructor, description, data sources
      protocol/voice.md        the instructor's voice (your Box 1)
      protocol/world.md        the world state: story, stakes, consequences (your Box 8)
```

`scripts/build-course-skill.ts` combines the runner, a course folder and the
course's `lessons.json`, and writes `skills/<skillName>/` plus a zip for
upload to claude.ai:

```bash
npm run build:skill -- --zip
```

```bash
npx tsx scripts/build-course-skill.ts course-skill/courses/<your-course> --zip
```

## How the Eight-Box Kernel maps onto a skill

| Kernel | In the skill |
|---|---|
| Box 1, Core Rules | `protocol/voice.md`, always loaded |
| Box 2, Identity | the dossier's callsign, posting and real work |
| Box 3, Stage Instruction | the `INSTRUCTION` section of each stage file |
| Box 4, Stage Content | the `MATERIAL` and `CONTEXT` sections of each stage file; fields mirror `getStageContent()` in `supabase/functions/_shared/prompt-kernel.ts` |
| Boxes 6 and 7, Memory | the dossier's Field Guide and pattern line, gated by the visibility table in `protocol/stages.md` |
| Box 8, World State | `protocol/world.md` plus the world numbers in the dossier |
| Stage-gated visibility | **one file per stage**; the runner opens only the current one |

The last row is the important difference. In the app, code builds each
prompt from only the active boxes. In a skill, the model reads files, so
the build splits content so that later stages are not in context until the
learner reaches them, and the runner is told never to read ahead. That is
**governance by instruction**. The generated skill says so plainly to
learners, and points them to the app for enforced governance.

## Adding your own course

1. Author your lessons through the normal pipeline
   ([BUILD_YOUR_OWN_COURSE.md](../docs/BUILD_YOUR_OWN_COURSE.md)): Story
   Audit, Model Builder, Story Builder, Course Builder, then the Kernel
   Audit. The skill uses the same `lessons.json`.
2. Copy `courses/how-to-save-the-world/` to `courses/<your-course>/`, then:
   - **`course.json`**: change `skillName` (lowercase and hyphens), the title,
     the instructor, the description (at most 1024 characters; say when the
     skill should trigger), the dossier header, the world fields, and the
     paths to your lessons and optional anomalies.
   - **`protocol/voice.md`**: your instructor's voice. Keep the structure:
     one question at a time, stage boundaries, no diagnosis.
   - **`protocol/world.md`**: your world. The campaign objective, the
     adversaries, the numbers the dossier tracks, what changes at the end
     of each mission, and how consequences work, always recoverable at no
     cost. If you have anomaly events, list the missions they fire at in
     `anomalyMissions`.
3. Build, then play at least one full mission yourself before sharing it.
4. Bring your own licence: replace `licenseFile` with your content's licence.
   The How to Save the World curriculum is CC BY-NC-SA 4.0. A fork brings its
   own curriculum.

The build fails if a lesson is missing a required stage field, if two lessons
share a number, if the skill's name or description is invalid, or if any
`{{PLACEHOLDER}}` is left unresolved.
