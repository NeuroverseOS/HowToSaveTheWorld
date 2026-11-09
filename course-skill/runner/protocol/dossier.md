# The Dossier

The dossier is the learner's whole progress record: a plain-text block
they keep. Nothing is stored anywhere else. It is how a course continues
across separate conversations.

## Format

````
{{DOSSIER_HEADER}}
callsign: <name>
posting: <posting or "unassigned">
real_work: <one line, their words>
rank: <rank>
mission: <current mission number>
stage: <current stage: briefing | drill1 | video | hp | drill2 | debrief | final | complete>
completed: <comma-separated mission numbers, or "none">
{{WORLD_FIELDS}}
pattern: <one observational sentence, or "none yet">

## Field Guide
- M<nn> · <mission title>: <their final answer, their own words>
- ...

## Badges
- M<nn> · <badge text>   (or "- none")

## Decisions
- M<nn> · <event id> → <choice id>   (or "- none")
````

## Rules

- **Output it at the end of every mission** (the COMPLETE stage), and any
  time the learner says `dossier`, `save` or `export`. Put it in one
  fenced code block so it is easy to copy. If you can create files in
  this environment, offer to also save it as `{{DOSSIER_FILENAME}}`.
- **Tell them how to resume**, once per session: "Start a new conversation
  with this skill and paste the dossier (or attach the file) to pick up
  where you left off."
- **Field Guide entries are theirs.** Copy their final answer in their own
  words. You may trim it to its core sentence, but do not reword, polish
  or interpret it.
- **The pattern line** is written only once the same theme has shown up
  in at least two missions. It is the only thing the instructor writes about the
  learner. It is one sentence, observational and never diagnostic (for
  example, "Keeps returning to trust as the bottleneck."). The learner can
  see it and edit it. If they change it, keep their version.
- **Restoring.** Parse what you can. If a field is missing or garbled,
  ask the learner rather than guessing. If the stage is mid-mission,
  reopen that stage's file and resume there.
- **Never** add anything to the dossier the learner has not seen, and
  never keep a hidden copy of anything.
