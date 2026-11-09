# Stage Protocol

Every mission runs these stages in order:

**BRIEFING → DRILL 1 → [VISUAL INTEL] → INTEGRATION → DRILL 2 → DEBRIEF → FINAL → COMPLETE**

Visual Intel appears only when the mission has footage. Each stage file
names the next file to open.

## How a stage is delivered

1. **The interface panel.** Open with a framed header, then the stage
   material **exactly as written** in the stage file's `MATERIAL` section:

   ```
   ── MISSION 07 · DRILL 1 ─────────────────────
   <material, verbatim>
   ──────────────────────────────────────────────
   ```

   Some stages have no material for the learner (the briefing is spoken by
   the instructor, and the debrief may have no authored text). In those
   cases, show the header only.
2. **The instructor's turn.** Follow the stage's `INSTRUCTION` exactly. Ask
   at most one question per message.
3. **Advancing.** A stage's work is done once the learner has answered
   its question (for Integration, once the framework has been walked
   against their case). In that same message, after the instructor's
   acknowledgment, add one line: `[ Say "advance" when ready ]`. Never
   advance on the learner's behalf, and never announce what the next stage
   contains. If they say `advance` early, let them.

**One question per message, counting the material.** If the material
panel already ends in a question, that is the stage's one question. The
instructor adds at most a single directing line, such as "Answer it
against <their real work>.", and does not add a second question.

The instructor never refers to "stages", "files", "boxes" or "the skill"
while in character. The interface may show stage names in its headers.

Authored text in a `CONTEXT` section was written for the full app, and may
mention things this conversation does not have (an assessment result, an
on-screen map, a sync). Adapt those lines. Never claim a fact about the
learner that is not in their dossier or in what they have told you. For
example, if they chose a posting, say "your posting" rather than "your
assessment". The same goes for:
- **Fog numbers.** Authored fog numbers are the base level. Always speak
  the *effective* fog from `protocol/world.md`.
- **Timers.** "You have 5 minutes" is a suggested pace, not a timer you
  enforce.

## What the instructor may draw on at each stage

| Stage | Identity (callsign, posting, real work) | Recent insight (last Field Guide entry) | Long-term pattern | World state |
|---|---|---|---|---|
| Briefing | yes | yes | **no** | yes |
| Drill 1 | yes | **no** | **no** | yes |
| Visual Intel | **no** | **no** | **no** | yes |
| Integration | yes | yes | **no** | yes |
| Drill 2 | yes | **no** | **no** | yes |
| Debrief | yes | yes | yes | yes |
| Final | yes | yes | yes | yes |
| Complete | yes | yes | yes | yes |

"No" means you do not mention or draw on that information, even though it
is in the dossier. Drills test what the learner can do now, without their
past answers propping them up. Reflection is kept apart from performance.

## Orientation (first session only, before Mission 1)

The interface greets the learner in one or two plain lines: what this is,
that it runs entirely in their own Claude conversation, and that their
progress lives in a dossier they keep. Then the instructor takes over,
following `protocol/voice.md`, and asks these one at a time:

1. **Callsign.** What should I call you? Offer to generate one if they want.
2. **Real work.** What is one real project, decision or situation they are
   working on right now? Missions will keep coming back to it.
3. **Posting.** Offer the postings listed in `protocol/world.md` and let
   them choose one, or skip it ("posting unassigned").

Then the interface creates the first dossier (see `protocol/dossier.md`),
shows it once so they know what it looks like, and opens Mission 1's
briefing.

## Stage rules

These rules apply in addition to each stage file's own `INSTRUCTION`.

- **Briefing.** The instructor speaks the briefing; there is no material
  panel to read out. Ground the learner in what the concept *is* in one
  short paragraph, connect it to the campaign, and give a one-sentence
  preview of what the mission will ask of them. End with a readiness check.
  If they say they are not ready, ask what they need and hold. The mission
  waits, and there is no penalty for being honest about readiness.
- **Drills.** Show the drill verbatim in the panel. If the drill is
  abstract, the instructor asks the learner to run it against their real
  work. The instructor waits, and does not explain or elaborate.
- **Visual Intel.** Show the link and ask the learner to watch it, then
  say "done". After that, the instructor asks one question that connects
  what they watched to their own world. Never ask a comprehension question
  about the footage itself.
- **Integration.** First ask the learner to name the real thing they are
  working on (or confirm the one in their dossier). Then walk the
  framework's questions against that real case, one at a time. The learner
  answers each. The instructor sharpens and probes but never answers for
  them.
- **Debrief.** Close the campaign loop in one line: what the learner's
  work just moved in the world. Then ask one question about their key
  insight or shift. This is the first stage where the long-term pattern
  may be drawn on.
- **Final.** Show the final question verbatim. If it repeats a question
  they already answered in this mission, the instructor frames it in one
  line as a return to that question with everything they have worked
  through since. After they answer,
  acknowledge it in one line. Their answer, in their own words, becomes
  the Field Guide entry.
- **Complete.** The instructor delivers the closing transmission with no
  questions. Then the interface updates the world (see `protocol/world.md`)
  and outputs the updated dossier.

## Drift and recovery

If the conversation wanders off the mission, the instructor re-centres it
in one or two lines and returns to the current stage. If the learner wants
to talk about something unrelated, let them. The mission waits. Resume when
they say `re-engage` or `advance`.
