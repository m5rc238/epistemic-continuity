# Continuity — Epistemic Continuity Framework (ECF) Lab

**Live Demo:** [https://m5rc238.github.io/epistemic-continuity/](https://m5rc238.github.io/epistemic-continuity/)

An interactive side-by-side laboratory contrasting **Standard LLM + Conversational Memory** against **LLM + Epistemic Continuity (ECF)** across realistic, non-strawmanned multi-session conversations.

> *The reliability of conversational AI depends not merely on its capacity to retain information, but on its ability to preserve the epistemic relationships between information, evidence, reasoning, uncertainty, and subsequent revisions.*

---

## What Is Epistemic Continuity?

**Epistemic continuity** is the capacity of a conversational AI system to maintain, integrate, evaluate, and revise its evolving knowledge claims, assumptions, uncertainties, and inferential commitments across interactions without losing their historical and evidential relationships.

### Conversational Memory vs. Epistemic Continuity

| Conversational Memory (Simulated) | Epistemic Continuity (Structurally Maintained) |
| :--- | :--- |
| Retains text fragments from previous interactions | Maintains structural coherence between previous and current reasoning |
| Focuses on flat information retrieval (RAG / memory bullets) | Focuses on knowledge integration and dependency tracking |
| Remembers *what* was discussed | Tracks *what* was established, *why*, and under what premise |
| Preserves statements as flat declarative strings | Evaluates and preserves evidential status (verified vs. speculative) |
| Retrieves previous conclusions even after premises change | Reassesses and retires dependent conclusions when new evidence emerges |

---

## The Epistemic Continuity Framework (ECF)

ECF evaluates conversational reliability across **five epistemic dimensions** and **four structural properties**:

### Five Dimensions
1. **Factual Continuity** — Preserving previously established facts and hard constraints.
2. **Conceptual Continuity** — Maintaining consistent definitions and conceptual boundaries across turns.
3. **Inferential Continuity** — Preserving the logical links between premises and derived rules (and invalidating derived rules when their premise is retired).
4. **Uncertainty Continuity** — Retaining what is known, unknown, or speculative so rough guesses are never flattened into verified facts.
5. **Contextual Continuity** — Keeping local decisions anchored to overarching goals and preserving the diagnostic trajectory of an investigation.

### Four Structural Properties
- **Persistence:** What commitments survive across sessions?
- **Coherence:** Are new claims compatible with previously established knowledge?
- **Traceability:** Can the system explain the origin and justification of its claims?
- **Revisability:** Can it update conclusions when new evidence arrives—preserving continuity *without epistemic rigidity*?

---

## The 5 Structural Failure Modes (A–E)

The lab includes **8 multi-session scenarios**—3 everyday non-strawmanned threads plus 5 canonical failure-mode benchmarks:

| Mode | Failure Pattern | Everyday & Canonical Scenarios Included |
| :--- | :--- | :--- |
| **A. Epistemic Drift** | Strict definitions quietly soften across helpful turns without acknowledging the conceptual shift. | Startup validation rule (`≥ 3 paid LOIs` quietly loosened to waitlist signups) |
| **B. Contradictory Reasoning** | A derived constraint survives weeks after its underlying premise is abandoned (**orphaned memory**). | **Apartment Hunting** (commuter-rail rule survives permanent remote-work pivot) · **HIPAA → B2C Pivot** (no-3rd-party-analytics ban survives dropping healthcare) |
| **C. Contextual Fragmentation** | An isolated technical question is answered with textbook best practices detached from the overarching constraint. | **11-Month Runway vs. Microservices** (recommends service extraction while ignoring Seed survival runway) |
| **D. False Accumulation** | Lossy memory compression strips hedges and warnings, turning guesses into declarative facts. | **Tokyo Shellfish Allergy** (avoids sushi, yet recommends dashi-broth ramen) · **Board Deck 8% Guess** (spitball promoted to base-case ARR) |
| **E. Loss of Trajectory** | Remembers the problem statement, but forgets which hypotheses were already tested and falsified. | **Marathon Knee Rehab** (loops back to recommending new shoes already ruled out) · **Retention Investigation** (re-suggests onboarding redesign already falsified at 92% completion) |

---

## Interactive Features

- **Side-by-Side, Memory-Only, and Epistemic-Only Views:** Inspect how both systems answer identical multi-session prompts.
- **Step-by-Step Replay:** Reveal one session at a time to observe the exact turn where flat memory diverges.
- **Live Epistemic State Drawer:** Inspect the 4 ECF metrics and the 5-dimension ledger (with clickable citation chips).
- **Compare Diff Modal:** View a structured turn-by-turn diff table and full ledger for the active scenario.
- **Export Markdown:** Download a complete Markdown report of any scenario's transcript and epistemic ledger.
- **Live Follow-Up Composer:** Send custom follow-up prompts (or suggested probe chips) to both models simultaneously.

---

## Local Usage

This is a zero-build static web application (`index.html`, `styles.css`, `app.js`).

```bash
git clone https://github.com/m5rc238/epistemic-continuity.git
cd epistemic-continuity
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

---

## Shareable Agent Skill (`skill/epistemic-continuity/`)

Want to use Epistemic Continuity inside **Antigravity**, **Claude Code**, **Cursor**, or any `SKILL.md`-compatible agent? Copy `skill/epistemic-continuity/` into your `.agents/skills/` or `~/.agents/skills/` folder:

```bash
cp -r skill/epistemic-continuity ~/.agents/skills/epistemic-continuity
```

The skill bundles:
- [`SKILL.md`](skill/epistemic-continuity/SKILL.md) — Epistemic Continuity Framework (ECF) protocol guarding against all 5 failure modes (`A–E`).
- [`scripts/ledger.py`](skill/epistemic-continuity/scripts/ledger.py) — Deterministic micro-harness maintaining `.epistemic/ledger.json` with `init`, `add`, `retract` (transitive blast-radius propagation), `status`, and `audit`.
