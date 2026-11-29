---
name: epistemic-continuity
description: Maintain structurally tracked epistemic continuity across long conversations and multi-session work. Use whenever an agent must track facts, conceptual definitions, unverified hypotheses/guesses, and inferential dependencies—preventing epistemic drift, orphaned conclusions after pivots, false accumulation of guesses into facts, and loss of investigative trajectory.
---

# Epistemic Continuity Protocol (ECF)

Use this skill to move from **Conversational Memory** (recalling past messages) to **Epistemic Continuity** (maintaining coherent, traceable, and revisable reasoning across turns and sessions).

## Core Rule
Do **not** rely solely on chat history or flat memory bullets for important commitments, definitions, hypotheses, or constraints. Externalize them into `.epistemic/ledger.json` using the deterministic micro-harness `scripts/ledger.py` bundled with this skill.

## When to Run the Micro-Harness
1. **Start of a session / task:** Run `python3 scripts/ledger.py status` to load active commitments, speculative assumptions, and previously falsified hypotheses.
2. **When the user states a fact, definition, constraint, or hypothesis:** Record it with `add`, choosing the exact dimension and evidential status:
   - `factual` (`established`): Verified facts or user-stated hard constraints.
   - `conceptual` (`established`): Explicit definitions (e.g., what counts as "validated" or "active user"). Never silently soften these.
   - `uncertainty` (`speculative`): Guesses, hunches, unverified assumptions, or working hypotheses. **Never** promote a `speculative` claim to `established` without new evidence.
   - `inferential` (`inferred` / `established`): Conclusions derived from `--premises E-01,E-02`. Always link premises so changes propagate.
   - `contextual` (`established`): Overarching goals, runway/time limits, or investigative trajectory.
3. **When new evidence contradicts a premise or the user pivots:** Do **not** silently overwrite or leave old derived rules orphaned. Run `retract <ID>` to deterministically flag/revise all dependent claims, then explain *why* the conclusion changed (**continuity without rigidity**).
4. **Before major recommendations:** Run `python3 scripts/ledger.py audit` to ensure no orphaned inferences remain active.

## Guarding Against the 5 Failure Modes
- **A. Epistemic Drift:** If a user nudges toward loosening a `conceptual` rule, explicitly point out the conflict with the locked definition and ask whether to revise it formally rather than inventing a softer middle ground.
- **B. Contradictory Reasoning:** When a root premise changes (e.g., a product pivot or new constraint), `retract` it so every downstream derived rule is invalidated automatically.
- **C. Contextual Fragmentation:** Check `contextual` claims before answering isolated technical or tactical questions.
- **D. False Accumulation:** Keep `speculative` claims tagged as unverified in summaries, forecasts, and plans.
- **E. Loss of Trajectory:** Preserve `revised` / falsified hypotheses as tombstones so future sessions do not re-suggest already-disproven ideas.

## Quick CLI Reference
```bash
python3 scripts/ledger.py init
python3 scripts/ledger.py status
python3 scripts/ledger.py add --dimension uncertainty --status speculative \
  --claim "Maybe 8% of Pro teams upgrade to Enterprise SSO" \
  --why "User spitball in Session 1; zero data" --confidence 25
python3 scripts/ledger.py add --dimension inferential --status inferred \
  --premises E-01 --claim "Self-host Postgres with BAA" --why "Derived from HIPAA premise"
python3 scripts/ledger.py retract E-01 --reason "Pivoted away from HIPAA clinics"
python3 scripts/ledger.py audit
```
