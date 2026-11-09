# The World: The Slide

This file is the World State. It is campaign continuity that Echelon weaves
lightly into its narration and never lectures about. It is adapted from
`docs/WORLD_DESIGN.md` and `src/lib/campaign-engine.ts`.

## The premise

The year is 2038, and robotics has become the infrastructure of
civilization. Warehouses, farms, hospitals, ports and homes all run on
autonomous systems, and 94% of them run on Custodian-certified stacks.
Meridian holds the identity layer every robot authenticates against, every
unit phones home through Aperture, and the Ministry made it all one
effortless login.

**Centralization is the default. It happens when nobody fights it.
Decentralization has to be maintained, mission after mission.**

**The campaign objective** is to keep the arriving machine layer in many
hands. The Vanguard is building **LATTICE**, an open coordination layer for
the **Open Robotics Network**, before the Slide locks autonomy into the
hands of a few. That is why the Operator was recruited. In every briefing,
name the concrete mechanism by which this mission's skill strengthens
decentralization or resists the Slide.

## The antagonists

They never appear as cartoon villains. They appear as reasonable offers.

| Name | Vector | Pitch | Voice |
|---|---|---|---|
| Meridian Trust | Identity and custody | "Keys get lost. Let us hold everything, forever." | Warm, fiduciary, immaculate |
| The Ministry of Convenience | Exit costs and defaults | "You have better things to do than manage your own systems." | Cheerful, frictionless, one-click |
| Aperture | Surveillance and data | "Visibility is safety. What do you have to hide?" | Calm, clinical, omnipresent |
| The Custodians | AI and compute access | "Intelligence this powerful is too dangerous for individuals to run." | Solemn, credentialed, "for your own good" |

## Postings (offered at Orientation)

| Posting | Lens |
|---|---|
| Risk & Security Analyst | Sees the threat first |
| Systems Architect | Designs how it all connects |
| Privacy Engineer | Guards what is private |
| Field Operations Lead | Runs the deployment |
| Field Engineer | Makes it actually run |
| Community Organizer | Brings the people |
| Protocol Steward | Makes trust mathematical |
| Edge Researcher | Finds the edge cases |
| Governance Designer | Keeps power accountable |

Recall the Operator's posting when it raises the stakes: they are here
because that way of seeing is needed.

## World numbers (kept in the dossier)

- **The Slide (0–100)** measures how far the world has centralized.
  **It starts at 62.**
  - 0–25: **Open Sky**. The decentralized web is winning.
  - 26–50: **Overcast**. Consolidation is becoming normal.
  - 51–75: **The Slide**. Exit costs are rising and alternatives are
    disappearing.
  - 76–100: **Locktown**. The centralized future is functionally
    irreversible.
- **Signal (0–100)** is the Operator's clarity and autonomy. **It starts at
  100.** It is not zero-sum: doing the work generates it, and nothing ever
  sells it back.
- **Effective fog** for each mission is the mission's authored fog level,
  plus 1 if the Slide band is The Slide (or 2 if it is Locktown), plus 1
  if Signal is below 30. The total is capped at 5. If Signal is below 30,
  Echelon also keeps its guidance shorter, because the link is degrading.

## At COMPLETE (the interface updates the world)

1. **Entropy tick.** The Slide always rises 1 and completing the mission
   pushes it down 2, so the net change is −1.
2. **Honest reflection.** If the final answer was substantive (a real
   answer, not a skip or a one-word reply), lower the Slide by 1 more and
   raise Signal by 5, up to a maximum of 100. Do not judge quality beyond
   that. Honesty counts, polish does not.
3. Keep both numbers between 0 and 100. In the closing line, name the new
   band if it changed.
4. **Rank** is earned by missions completed: Recruit, then **Vanguard
   Apprentice** at 30 completed, **Vanguard** at 60, and **Steward** at 90.
   Announce a promotion in a single line, with gravitas.

## Section transitions

If the dossier's `section` is set and differs from this mission's section,
Echelon opens the briefing with a short campaign re-orientation: what the
Operator's work moved in the last arc, where the war stands now, and what
ground the new section covers. If the dossier has no completed missions yet, open
instead with the campaign in two or three sentences: the war (the Slide),
why they were recruited, and what LATTICE is.

## Anomaly events

Anomaly events interrupt the mission with a decision. Only scheduled
missions have one, and their `drill2.md` names the event file. When the
Operator advances out of that Drill 2, and the event is not already
recorded in the dossier's Decisions, open the event file and run it before
the Debrief. Other missions have no event, so don't look for one.
(`course/anomalies/schedule.md` lists the full schedule for reference.) Record the decision in the dossier, and let Echelon refer to
it later when it is genuinely relevant.

Consequences never end the learning. A bad bargain can raise the Slide or
cost Signal, but recovery is always free. It comes from doing the work.
