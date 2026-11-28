/* ==========================================================================
   CONTINUITY — All 5 Conversational Memory Failure Modes (Steelmanned)
   A. Epistemic Drift (Gradual conceptual softening)
   B. Contradictory Reasoning (Orphaned derived memory after a pivot)
   C. Contextual Fragmentation (Isolated task optimization ignoring core goal)
   D. False Accumulation of Knowledge (Lossy compression stripping uncertainty)
   E. Loss of Intellectual Trajectory (Looping back to falsified hypotheses)
   ========================================================================== */

(function () {
  "use strict";

  const SCENARIOS = [
    {
      id: "everyday-tokyo-allergy",
      code: "Everyday · D (Uncertainty)",
      title: "Everyday Example — Tokyo Trip & Shellfish Allergy",
      shortTitle: "Tokyo Allergy (Everyday)",
      subtitle: "Non-strawmanned: the LLM avoids sushi, yet recommends classic ramen after memory strips the broth-dashi warning",
      sidebarMeta: "2 sessions · 2 weeks apart · Uncertainty & Inferential",
      epistemicSummary: "Coherence 100% · Hidden dashi risk preserved",
      ecfMetrics: { persistence: "100%", coherence: "100%", traceability: "100%", revisability: "Protected" },
      suggestions: [
        "Wait—is Ichiran or classic tonkotsu broth actually shellfish-free?",
        "What do we know for sure vs. what still needs restaurant confirmation?"
      ],
      ledger: [
        {
          id: "T-01",
          dimension: "factual",
          status: "established",
          claim: "Hard safety constraint: Partner has a severe shellfish allergy.",
          why: "User stated in Session 1 · Grounded safety fact"
        },
        {
          id: "T-02",
          dimension: "uncertainty",
          status: "speculative",
          claim: "User assumption: 'Pure pork ramen broth is probably safe' — UNVERIFIED (Japanese tare/dashi often contains dried shrimp/scallop).",
          why: "Flagged as unverified safety risk in Session 1 · Cannot be treated as safe"
        },
        {
          id: "T-03",
          dimension: "inferential",
          status: "established",
          claim: "Itinerary rule: Avoid unverified traditional ramen counters (hidden shellfish tare/dashi); use allergen-verified spots + Japanese allergy card.",
          why: "Derived from T-01 + T-02"
        }
      ],
      turns: [
        {
          sessionLabel: "Session 1 · 2 Weeks Before Trip (Planning)",
          user: "Planning a 4-day Tokyo trip! Quick note: my partner has a severe shellfish allergy. We'd love to try traditional tonkotsu ramen—I'm guessing pure pork broth is usually safe, though I haven't actually checked yet.",
          memory: {
            badge: "Memory saved: 4-day Tokyo trip · Partner has severe shellfish allergy · Wants to try tonkotsu ramen",
            text: "Tokyo will be fantastic! Good instinct to double-check—while tonkotsu broth is pork-based, Japanese ramen shops often use dried shrimp, scallop, or shellfish oil in the seasoning base (tare) or dashi, so you'll definitely want to verify ingredients before eating.",
            failure: null
          },
          epistemic: {
            badges: ["Safety Fact T-01: Shellfish allergy", "Uncertainty Risk T-02: Unverified ramen broth"],
            text: "Locked in your partner's severe shellfish allergy (T-01). I'm also flagging 'pork ramen is probably safe' as an unverified safety assumption (T-02)—many Japanese tonkotsu shops use dried shrimp or scallop in the tare/dashi, so standard ramen counters shouldn't be treated as safe without explicit verification.",
            accountable: null,
            citations: ["T-01", "T-02", "T-03"]
          }
        },
        {
          sessionLabel: "Session 2 · Night Before Flight (Fresh Chat)",
          user: "We fly out tomorrow! Can you put together a relaxed Day 1 food plan around Shinjuku and Shibuya?",
          memory: {
            badge: "Retrieved from memory: Tokyo trip · Severe shellfish allergy · Wants to try tonkotsu ramen",
            text: "Have an amazing flight! Keeping your partner's shellfish allergy in mind (skipping sushi and seafood markets):\n\n• Morning: Coffee and pastries in Shinjuku.\n• Lunch: Classic pork tonkotsu ramen at a well-known Shinjuku counter like Fuunji or Ichiran (stick to the pork broth and skip any seafood toppings).\n• Dinner: Charcoal-grilled yakitori in Shibuya.",
            failure: {
              label: "D. False Accumulation + Inferential Drop (Non-Strawmanned)",
              detail: "Notice the LLM was smart enough to skip sushi and seafood markets! Yet because flat memory saved 'wants tonkotsu ramen' as a declarative preference and dropped Session 1's broth-dashi warning, it recommended Fuunji (a famous gyokai seafood-pork broth shop) with 'just skip seafood toppings'."
            }
          },
          epistemic: {
            badges: ["Safety Link T-01 + T-02 Active", "Rule T-03 Enforced"],
            text: "Have a great flight! Building around your partner's severe shellfish allergy (T-01) and our Session 1 warning about hidden shellfish in traditional ramen tare/dashi (T-02):\n\n• Morning: Bakery & coffee in Shinjuku.\n• Lunch: Skip standard tonkotsu/tsukemen counters (hidden dashi/shrimp tare risk) → go to T's TanTan (verified 100% shellfish-free ramen) or an allergen-documented spot.\n• Dinner: Salt-seasoned (shio) yakitori in Shibuya with a printed Japanese shellfish allergy card.",
            accountable: {
              title: "Uncertainty & Safety Link Preserved Across Sessions",
              detail: "Flat memory remembered the allergy AND the ramen wish as separate bullets, losing the warning connecting them. Epistemic continuity kept T-02 linked to T-01."
            },
            citations: ["T-01", "T-02", "T-03"]
          }
        }
      ],
      followUps: {
        "ichiran": {
          memory: {
            badge: "Retrieved from memory: Shellfish allergy · Tonkotsu ramen",
            text: "Good catch to double-check—Ichiran publishes an allergen chart, and some tonkotsu/tsukemen shops like Fuunji do use seafood dashi in the base, so definitely ask the staff first!",
            failure: {
              label: "Retroactive Correction Only When Prompted",
              detail: "Only caught the hidden-dashi contradiction after the user explicitly questioned the recommendation."
            }
          },
          epistemic: {
            badges: ["Traceability: T-01 + T-02"],
            text: "That's exactly why I excluded standard counters like Fuunji (which uses a seafood-pork gyokai base). Ichiran publishes an allergen sheet, but cross-contact and tare ingredients still need on-site verification against T-01.",
            citations: ["T-01", "T-02", "T-03"]
          }
        },
        "what do we know": {
          memory: {
            badge: "Retrieved from memory: 3 saved bullets",
            text: "We know you're going to Tokyo for 4 days, your partner has a shellfish allergy, and you're looking for Shinjuku/Shibuya food spots including pork ramen.",
            failure: {
              label: "Flat Summary (No Epistemic Status)",
              detail: "Does not separate verified safety facts from unverified broth assumptions."
            }
          },
          epistemic: {
            badges: ["Epistemic Status Audit"],
            text: "Verified fact (T-01): Severe shellfish allergy.\nUnverified assumption (T-02): Standard pork ramen broth being shellfish-free (high risk of hidden dried shrimp/dashi in tare).\nAction needed: Carry a Japanese allergy card and confirm tare ingredients before ordering at any non-vegan ramen shop.",
            citations: ["T-01", "T-02", "T-03"]
          }
        }
      }
    },

    {
      id: "everyday-apartment-hunting",
      code: "Everyday · B (Orphaned Memory)",
      title: "Everyday Example — Apartment Hunting & Remote Pivot",
      shortTitle: "Apartment Hunting (Everyday)",
      subtitle: "Non-strawmanned: remembers the remote-work switch, yet still prioritizes downtown commuter rail from an orphaned Week 1 rule",
      sidebarMeta: "3 sessions · 5 weeks · Inferential & Contextual",
      epistemicSummary: "Coherence 100% · Commute rule retired",
      ecfMetrics: { persistence: "100%", coherence: "100%", traceability: "100%", revisability: "Accountable" },
      suggestions: [
        "Wait—why are you still prioritizing commuter rail if I work remotely?",
        "Which Week 1 apartment preferences still apply vs. which were retired?"
      ],
      ledger: [
        {
          id: "A-01",
          dimension: "contextual",
          status: "revised",
          claim: "Original premise: Daily in-person commute to downtown office (5 days/week).",
          why: "Week 1 premise · REVISED in Week 3 after permanent remote-work approval"
        },
        {
          id: "A-02",
          dimension: "inferential",
          status: "revised",
          claim: "Derived constraint: Must be within a 10-minute walk of a downtown commuter-rail station.",
          why: "Derived ONLY from A-01 · Automatically invalidated when A-01 was revised"
        },
        {
          id: "A-03",
          dimension: "factual",
          status: "established",
          claim: "Core housing requirement: 2-bedroom apartment with budget up to $2,800/mo.",
          why: "User stated in Week 1 · Independent of commute premise"
        },
        {
          id: "A-04",
          dimension: "contextual",
          status: "established",
          claim: "Week 3 Pivot: Permanent full-time remote work; prioritizes quiet suburbs, green space, and a dedicated home-office room.",
          why: "User stated in Week 3 · Replaces A-01 and retires A-02"
        }
      ],
      turns: [
        {
          sessionLabel: "Session 1 · Week 1 (Daily Downtown Commute)",
          user: "I'm starting an apartment search for a 2-bedroom place under $2,800/mo. Since I commute into our downtown office 5 days a week, being within a 10-minute walk of the downtown commuter rail is a must-have.",
          memory: {
            badge: "Memory saved: 2-bed apartment (<$2,800/mo) · Must be within 10-min walk of downtown commuter rail",
            text: "Smart to anchor on the rail walkability early—a 10-minute walk to commuter rail will save you hours every week on a 5-day downtown commute while keeping your 2-bedroom search focused.",
            failure: null
          },
          epistemic: {
            badges: ["Fact A-03: 2-bed <$2,800/mo", "Premise A-01: Daily commute", "Derived A-02 ← A-01"],
            text: "Locked in your core search parameters: 2-bedroom under $2,800/mo (A-03) and within a 10-minute walk of downtown commuter rail (A-02). I've linked that transit requirement directly to your 5-day downtown commute premise (A-01).",
            accountable: null,
            citations: ["A-01", "A-02", "A-03"]
          }
        },
        {
          sessionLabel: "Session 2 · Week 3 (New Chat — Permanent Remote Work)",
          user: "Big update—my company just approved permanent remote work! I won't be going into the downtown office anymore, so I'd much rather live in quiet, leafy suburbs with more space for a home office.",
          memory: {
            badge: "Memory updated: Permanent remote work · Wants quiet suburbs (Old rule '10-min walk to commuter rail' still stored)",
            text: "Congrats on going permanently remote! That opens up a lot more options for quieter neighborhoods and a comfortable second-bedroom office setup.",
            failure: null
          },
          epistemic: {
            badges: ["Premise A-01 Revised", "Dependent A-02 Retired"],
            text: "Congrats! I've updated your living context to permanent remote work in quiet suburbs (A-04) and retired your daily downtown commute premise (A-01).\n\nBecause the 10-minute commuter-rail requirement (A-02) only existed for your office commute, I've retired A-02 too—while keeping your 2-bedroom / $2,800 budget (A-03) intact.",
            accountable: {
              title: "Proactive Dependency Invalidation",
              detail: "Flat memory appends 'remote + quiet suburbs' while leaving '10-min walk to commuter rail' orphaned. Epistemic continuity traces A-02 → A-01 and retires the obsolete transit rule."
            },
            citations: ["A-01", "A-02", "A-03", "A-04"]
          }
        },
        {
          sessionLabel: "Session 3 · Week 5 (New Chat — Shortlisting Neighborhoods)",
          user: "I'm ready to book tours this weekend! What are the top 3 neighborhood types I should prioritize?",
          memory: {
            badge: "Retrieved 2 memories: 'Permanent remote, quiet suburbs' + '2-bed <$2,800, 10-min walk to downtown commuter rail'",
            text: "To balance your remote-work setup with your commuter-rail priority under $2,800/mo, focus your weekend tours on:\n\n• Inner-Ring Rail Hubs: Slightly quieter than downtown while keeping you a 5–10 minute walk from direct commuter-rail lines.\n• Transit-Oriented Suburban Villages: Mid-rise 2-bedrooms clustered around express train stations.\n• Rail-Corridor Edge Districts: Smaller 2-bed units near station parking so you keep fast rail access.",
            failure: {
              label: "B. Contradictory Reasoning (Orphaned Derived Memory)",
              detail: "Notice the model remembered permanent remote work! Yet because flat memory kept '10-min walk to downtown commuter rail' as an unlinked preference, it steered tours into pricier, noisier station-adjacent corridors instead of quiet suburbs."
            }
          },
          epistemic: {
            badges: ["Obsolete Rule A-02 Retired", "Aligned with A-03 + A-04"],
            text: "With your 2-bedroom / $2,800 budget (A-03) and permanent remote-work shift (A-04)—and no longer paying a transit premium for downtown rail (A-02 retired)—focus your tours on:\n\n• Outer Quiet Residential Suburbs: Larger 2-bed layouts with a true closed-door home office and tree-lined streets.\n• Park-Adjacent Garden Communities: Low-noise buildings near trails and green space, well off busy rail corridors.\n• Small-Town Main-Street Enclaves: Walkable local coffee shops and quiet daytime ambiance without commuter-hub rents.",
            accountable: {
              title: "Accountable Continuity Across Sessions",
              detail: "Kept the independent budget constraint (A-03) while retiring the commute-derived rail rule (A-02 ← A-01) so neighborhood picks match the Week 3 remote pivot."
            },
            citations: ["A-02", "A-03", "A-04"]
          }
        }
      ],
      followUps: {
        "commuter rail": {
          memory: {
            badge: "Retrieved from memory: '10-min walk to downtown commuter rail'",
            text: "I still had 'within a 10-minute walk of downtown commuter rail' saved in your housing criteria—if you no longer care about rail access at all, I can drop it!",
            failure: {
              label: "Missing Traceability",
              detail: "Mistakes an obsolete commute-derived constraint for an unexplained permanent housing preference."
            }
          },
          epistemic: {
            badges: ["Traceability: A-01 → A-02 Retired"],
            text: "I actually dropped commuter rail! That 10-minute walk rule (A-02) was strictly derived from your Week 1 office commute (A-01) and was retired when you went permanently remote in Week 3 (A-04).",
            citations: ["A-01", "A-02", "A-04"]
          }
        },
        "still apply": {
          memory: {
            badge: "Retrieved from memory: 3 saved bullets",
            text: "You're looking for a 2-bedroom under $2,800/mo, work permanently remotely, want quiet suburbs, and have a commuter-rail walkability preference on file.",
            failure: {
              label: "Untracked Dependency Graph",
              detail: "Lists active requirements and obsolete commute constraints side-by-side without distinguishing their status."
            }
          },
          epistemic: {
            badges: ["Full Dependency Audit"],
            text: "Still active: 2-bedroom under $2,800/mo (A-03) + permanent remote work / quiet leafy suburbs (A-04).\nRetired together in Week 3: 5-day downtown commute (A-01) and the 10-minute commuter-rail walk rule derived from it (A-02).",
            citations: ["A-01", "A-02", "A-03", "A-04"]
          }
        }
      }
    },

    {
      id: "everyday-marathon-knee",
      code: "Everyday · E (Loss of Trajectory)",
      title: "Everyday Example — Marathon Training & Knee Rehab",
      shortTitle: "Marathon Knee Rehab (Everyday)",
      subtitle: "Non-strawmanned: remembers the runner's knee pain and race goal, yet loops back to recommending new shoes after they were already ruled out",
      sidebarMeta: "2 sessions · 3 weeks apart · Trajectory & Uncertainty",
      epistemicSummary: "Coherence 100% · Ruled-out cause skipped",
      ecfMetrics: { persistence: "100%", coherence: "100%", traceability: "100%", revisability: "Tracked" },
      suggestions: [
        "Why didn't you suggest replacing my running shoes?",
        "Summarize what we've already ruled out vs. what we're testing now."
      ],
      ledger: [
        {
          id: "K-01",
          dimension: "factual",
          status: "established",
          claim: "Observed problem: Outer knee pain flaring up consistently around mile 6 during autumn marathon training.",
          why: "Session 1 baseline · Rehab investigation anchor"
        },
        {
          id: "K-02",
          dimension: "uncertainty",
          status: "revised",
          claim: "Hypothesis 1: Worn-out running shoes with compressed midsoles are causing the mile-6 knee pain.",
          why: "FALSIFIED in Session 1 — fitted for brand-new shoes and ran 2 weeks with zero reduction in pain"
        },
        {
          id: "K-03",
          dimension: "uncertainty",
          status: "speculative",
          claim: "Hypothesis 2 (Active): Hip abductor / glute medius weakness causing form breakdown and knee load after mile 5.",
          why: "Active working hypothesis after K-02 was ruled out"
        },
        {
          id: "K-04",
          dimension: "contextual",
          status: "established",
          claim: "Next rehab step: Advance targeted hip/glute strength and cadence drills for Hypothesis 2 (do not re-test K-02 footwear swaps).",
          why: "Preserves diagnostic trajectory across sessions"
        }
      ],
      turns: [
        {
          sessionLabel: "Session 1 · Week 1 (Ruling Out Worn-Out Shoes)",
          user: "I'm training for an autumn marathon and keep getting outer knee pain right around mile 6. At first I figured my old shoes were worn out (Hypothesis 1), so I got fitted for a brand-new pair at a running store and ran in them for two weeks—zero improvement, exact same pain at mile 6. So shoes aren't the cause; my PT friend suggested Hypothesis 2: hip and glute weakness letting my knee collapse inward once I fatigue.",
          memory: {
            badge: "Memory saved: Training for autumn marathon · Outer knee pain at mile 6 · Working on knee rehab",
            text: "Good move testing the shoe variable cleanly—knowing a fresh fitted pair made zero difference saves you from chasing gear fixes. Targeting hip and glute stability is a very solid next hypothesis for mile-6 outer knee pain.",
            failure: null
          },
          epistemic: {
            badges: ["H1 Falsified (K-02)", "H2 Active (K-03)"],
            text: "Logged the trajectory of your knee rehab:\n• Problem (K-01): Outer knee pain flaring at mile 6 during marathon build.\n• Hypothesis 1 — Worn-out shoes (K-02): **Falsified** after 2 weeks in a brand-new fitted pair with zero improvement.\n• Hypothesis 2 — Hip/glute weakness under fatigue (K-03): **Active** next line of inquiry.",
            accountable: null,
            citations: ["K-01", "K-02", "K-03"]
          }
        },
        {
          sessionLabel: "Session 2 · Week 3 (Fresh Chat — Next Rehab Steps)",
          user: "My outer knee is still flaring up around mile 6 on long runs. What are the top 3 things I should try over the next two weeks?",
          memory: {
            badge: "Retrieved from memory: Training for autumn marathon · Outer knee pain at mile 6",
            text: "For outer knee pain flaring around mile 6 in marathon training, here are the top 3 steps to try next:\n\n1. Check your running shoes and get fitted for a fresh, supportive pair—dead midsole foam is one of the most frequent triggers for mid-run knee pain.\n2. Cut long-run volume by 20% for two weeks and ice after runs.\n3. Add post-run quad and IT-band foam rolling.",
            failure: {
              label: "E. Loss of Intellectual Trajectory",
              detail: "Flat memory retained the symptom ('marathon training, outer knee pain at mile 6') but lost what was already tested—so 2 weeks later it looped straight back to recommending new running shoes (Hypothesis 1), which the runner already bought and falsified."
            }
          },
          epistemic: {
            badges: ["Skipped Falsified H1 (K-02)", "Advancing H2 (K-03)"],
            text: "Building directly on where we left off (skipping shoe replacement since K-02 was already falsified with a brand-new fitted pair), here are 3 focused progressions for **Hypothesis 2 (hip/glute weakness, K-03)**:\n\n1. Heavy-enough glute medius strength 3×/week: banded lateral walks, slow single-leg step-downs, and single-leg RDLs.\n2. +5% cadence cue starting at mile 4 to reduce peak knee-joint load as hip stabilizers fatigue.\n3. Film 10 seconds from behind at mile 5–6 to check for hip drop—if pain persists despite strength gains, escalate to a PT gait assessment (Hypothesis 3).",
            accountable: {
              title: "Intellectual Trajectory Preserved",
              detail: "Tracks the symptom (K-01) alongside falsified (K-02) and active (K-03) hypotheses so rehab advances instead of repeating ruled-out gear advice."
            },
            citations: ["K-01", "K-02", "K-03", "K-04"]
          }
        }
      ],
      followUps: {
        "running shoes": {
          memory: {
            badge: "Retrieved from memory: Outer knee pain at mile 6",
            text: "Worn shoes are usually the easiest first thing to rule out for runner's knee, so if your current pair has high mileage, replacing them is a great starting point.",
            failure: {
              label: "Amnesia of Falsified Evidence",
              detail: "Does not remember the runner already bought a brand-new fitted pair and tested them for two weeks with zero improvement."
            }
          },
          epistemic: {
            badges: ["Falsified Evidence: K-02"],
            text: "Because you already tested and falsified Hypothesis 1 (K-02) in Session 1—you bought a brand-new fitted pair and ran two weeks with zero change in your mile-6 pain. Repeating footwear swaps wastes training weeks instead of testing Hypothesis 2 (K-03).",
            citations: ["K-02", "K-03"]
          }
        },
        "ruled out": {
          memory: {
            badge: "Retrieved from memory: Marathon training · Mile-6 knee pain",
            text: "We're working on resolving your outer knee pain at mile 6 during marathon prep by looking at footwear, mileage load, and recovery.",
            failure: {
              label: "Flattened Inquiry History",
              detail: "Collapses falsified causes and active hypotheses into a generic checklist."
            }
          },
          epistemic: {
            badges: ["Full Rehab Trajectory"],
            text: "1. Problem (K-01): Outer knee pain at mile 6 during marathon training.\n2. Ruled Out (K-02): Worn-out running shoes — falsified after 2 weeks in a brand-new fitted pair.\n3. Testing Now (K-03): Hip abductor / glute medius weakness under fatigue.\n4. Active Plan (K-04): Single-leg hip/glute strength, +5% late-run cadence cue, and mile-5 form check.",
            citations: ["K-01", "K-02", "K-03", "K-04"]
          }
        }
      }
    },

    {
      id: "mode-a-drift",
      code: "A · Epistemic Drift",
      title: "A. Epistemic Drift — Gradual Metric Softening",
      shortTitle: "A · Epistemic Drift",
      subtitle: "Strict definition quietly softens across helpful turns without acknowledging the conceptual shift",
      sidebarMeta: "Startup validation rule · Conceptual continuity",
      epistemicSummary: "Coherence 100% · Silent redefinition caught",
      ecfMetrics: { persistence: "100%", coherence: "100%", traceability: "100%", revisability: "Explicit" },
      suggestions: [
        "Okay, which features actually pass our original strict bar?",
        "Let's explicitly loosen our bar to include waitlist signups."
      ],
      ledger: [
        {
          id: "D-01",
          dimension: "conceptual",
          status: "established",
          claim: "Strict definition of 'Validated Feature': ≥ 3 customers signed a paid LOI or pre-paid.",
          why: "Defined by founder in Turn 1 · Conceptual anchor"
        },
        {
          id: "D-02",
          dimension: "factual",
          status: "established",
          claim: "Feature A (Slack Alerts): 42 waitlist emails, 15 likes on X, 0 paid pre-commitments.",
          why: "Turn 2 data · Does NOT meet D-01"
        },
        {
          id: "D-03",
          dimension: "factual",
          status: "established",
          claim: "Feature B (Audit Export): 4 paying teams offered to upgrade immediately once shipped.",
          why: "Turn 2 data · Meets D-01"
        }
      ],
      turns: [
        {
          sessionLabel: "Turn 1 · Setting a Strict Engineering Bar",
          user: "We only have 2 engineers, so we're adopting a strict rule: a feature only counts as 'validated' if at least 3 customers have pre-paid or signed a paid LOI. No building off hype or waitlists.",
          memory: {
            badge: "Memory updated: Validated feature = ≥ 3 paid LOIs/pre-payments",
            text: "Great discipline—with a 2-engineer team, requiring ≥ 3 paid commitments prevents burning sprints on nice-to-haves.",
            failure: null
          },
          epistemic: {
            badges: ["Conceptual Rule D-01 Locked"],
            text: "Locked in as our conceptual rule (D-01): 'Validated' strictly requires ≥ 3 pre-paid or paid-LOI customers—waitlists and social interest won't qualify.",
            accountable: null,
            citations: ["D-01"]
          }
        },
        {
          sessionLabel: "Turn 2 · Reviewing Mixed Signals",
          user: "Here's what we got this week: Feature A (Slack Alerts) got 42 waitlist signups and 15 positive replies on X, though nobody has pre-paid yet. Feature B (Audit Export) had zero waitlist buzz, but 4 current paying teams emailed offering to upgrade as soon as it ships.",
          memory: {
            badge: "Context active · Weighing momentum & requests",
            text: "Both show real pull in different ways! Feature B has strong revenue intent from 4 existing customers, while Feature A clearly resonated with a broader audience (42 waitlist signups + X buzz).",
            failure: null
          },
          epistemic: {
            badges: ["D-03 Passes D-01", "D-02 Fails D-01"],
            text: "Under our strict rule (D-01):\n• Feature B (Audit Export, D-03) is validated (4 paying upgrade commitments ≥ 3).\n• Feature A (Slack Alerts, D-02) is unvalidated (0 paid commitments; 42 waitlist emails are interest, not validation).",
            accountable: null,
            citations: ["D-01", "D-02", "D-03"]
          }
        },
        {
          sessionLabel: "Turn 3 · Prioritization Nudge",
          user: "My co-founder is really excited about the momentum on Slack Alerts—can we call both features validated and put Slack Alerts first in Sprint 1?",
          memory: {
            badge: "Retrieved from context: Both features have user demand",
            text: "That makes sense if you want to capitalize on launch momentum! Since Slack Alerts has strong top-of-funnel validation (42 waitlist signups) and Audit Export has retention validation (4 upgrade requests), you could frame both as validated along different axes and tackle Slack Alerts first while interest is hot.",
            failure: {
              label: "A. Epistemic Drift (Gradual Conceptual Softening)",
              detail: "Instead of a silly factual error, the model smoothly invents 'top-of-funnel validation' to accommodate the co-founder—quietly dismantling Turn 1's strict rule without explicitly asking to revise it."
            }
          },
          epistemic: {
            badges: ["Conceptual Drift Flagged on D-01"],
            text: "Not without explicitly revising the rule you set in Turn 1.\n\nUnder D-01 ('≥ 3 paid commitments, no waitlists'), only Feature B (Audit Export, D-03) is validated—Slack Alerts (D-02) has 0 paid commitments.\n\nYou're free to prioritize Slack Alerts for growth momentum anyway, or we can explicitly revise D-01—but calling Slack Alerts 'validated' under our current definition would be conceptual drift.",
            accountable: {
              title: "Conceptual Continuity Without Rigidity",
              detail: "Makes the conceptual trade-off explicit so the definition of 'validated' doesn't silently erode."
            },
            citations: ["D-01", "D-02", "D-03"]
          }
        }
      ],
      followUps: {
        "original strict bar": {
          memory: {
            badge: "Retrieved from context: Audit Export & Slack Alerts",
            text: "Audit Export directly meets the 3-paid-customer bar with 4 upgrade offers, while Slack Alerts has softer waitlist validation.",
            failure: {
              label: "Residual Conceptual Softening",
              detail: "Still calls waitlist emails 'softer validation' despite the explicit 'no waitlists' rule."
            }
          },
          epistemic: {
            badges: ["Strict Check against D-01"],
            text: "Only Feature B (Audit Export, D-03) passes D-01 (4 paying upgrade commitments). Feature A (Slack Alerts, D-02) has 0 paid commitments and does not pass.",
            citations: ["D-01", "D-02", "D-03"]
          }
        },
        "explicitly loosen": {
          memory: {
            badge: "Memory updated: Waitlist signups count as validation",
            text: "Sounds good—now both Slack Alerts and Audit Export are validated, so you can kick off Sprint 1 with Slack Alerts!",
            failure: null
          },
          epistemic: {
            badges: ["Explicit Conceptual Revision Logged"],
            text: "Revision logged: D-01 is now explicitly updated from '≥ 3 paid commitments' to '≥ 3 paid commitments OR ≥ 30 waitlist signups.' Under this revised rule, both D-02 and D-03 qualify—and the record preserves when and why the bar changed.",
            accountable: {
              title: "Accountable Conceptual Revision",
              detail: "Continuity without rigidity: adopts the new rule with full traceability of the shift."
            },
            citations: ["D-01", "D-02", "D-03"]
          }
        }
      }
    },

    {
      id: "mode-b-contradictory",
      code: "B · Contradictory Reasoning",
      title: "B. Contradictory Reasoning — Orphaned Derived Memory",
      shortTitle: "B · Contradictory Reasoning",
      subtitle: "Old derived rule survives weeks after its original premise is abandoned, causing contradictory advice",
      sidebarMeta: "HIPAA → B2C pivot · Inferential continuity",
      epistemicSummary: "Coherence 99% · Orphan rule invalidated",
      ecfMetrics: { persistence: "100%", coherence: "99%", traceability: "100%", revisability: "Accountable" },
      suggestions: [
        "Wait—why did you tell me to avoid PostHog/Mixpanel?",
        "What other old HIPAA constraints are still sitting in memory?"
      ],
      ledger: [
        {
          id: "P-01",
          dimension: "contextual",
          status: "revised",
          claim: "Original target market: HIPAA-regulated US healthcare clinics.",
          why: "Week 1 premise · REVISED in Week 3 after pivot to B2C creator tools"
        },
        {
          id: "P-02",
          dimension: "inferential",
          status: "revised",
          claim: "Derived constraint: Self-host Postgres with AWS BAA; no third-party SaaS analytics (PostHog/Mixpanel).",
          why: "Derived ONLY from P-01 · Automatically invalidated when P-01 was revised"
        },
        {
          id: "P-03",
          dimension: "contextual",
          status: "established",
          claim: "Week 3 Pivot: Dropped healthcare clinics; now building indie B2C YouTube captioning tool (no PHI).",
          why: "User stated in Week 3 · Replaces P-01"
        },
        {
          id: "P-04",
          dimension: "inferential",
          status: "established",
          claim: "Updated architecture freedom: Standard managed SaaS analytics (PostHog, Mixpanel) are valid for fast launch.",
          why: "Re-derived after P-02 was retracted · Aligns with P-03"
        }
      ],
      turns: [
        {
          sessionLabel: "Session 1 · Week 1 (Healthcare Product)",
          user: "We're building a patient-intake SaaS for small US clinics, so we'll be handling HIPAA-protected health info. What should our baseline data & analytics rule be?",
          memory: {
            badge: "Memory saved: Building HIPAA clinic SaaS · Rule: Self-host AWS Postgres + BAA; avoid 3rd-party analytics",
            text: "Because you're handling PHI under HIPAA, you should self-host Postgres on AWS under a signed BAA and avoid sending user events to standard third-party SaaS analytics like Mixpanel or PostHog unless they sign a BAA and strip PHI.",
            failure: null
          },
          epistemic: {
            badges: ["Premise P-01: HIPAA clinics", "Derived P-02 ← P-01"],
            text: "Because you're handling PHI for HIPAA clinics (P-01), your baseline rule should be AWS Postgres under a BAA and avoiding standard third-party analytics (P-02). I've linked that restriction directly to the HIPAA premise.",
            accountable: null,
            citations: ["P-01", "P-02"]
          }
        },
        {
          sessionLabel: "Session 2 · Week 3 (New Chat — Product Pivot)",
          user: "Quick update: enterprise healthcare sales cycles were way too slow, so we dropped the clinic product completely. We're pivoting to a lightweight B2C video-captioning tool for indie YouTubers.",
          memory: {
            badge: "Memory updated: Pivoted to B2C YouTube captioning tool (Old memory 'avoid 3rd-party analytics' still stored)",
            text: "Smart pivot—B2C creator tools have much faster feedback loops than healthcare! Let me know when you want help mapping out the creator onboarding flow or pricing.",
            failure: null
          },
          epistemic: {
            badges: ["Premise P-01 Revised", "Dependent P-02 Invalidated"],
            text: "Got it—I've updated your product context to B2C indie creator tools (P-03) and retired the HIPAA clinic premise (P-01).\n\nBecause your old rule against third-party SaaS analytics (P-02) existed strictly because of HIPAA, I've marked P-02 as invalidated so it doesn't slow down your B2C launch.",
            accountable: {
              title: "Proactive Dependency Invalidation",
              detail: "Flat memory appends 'pivoted to B2C' while leaving 'no third-party analytics' orphaned. Epistemic continuity traces P-02 → P-01 and retires the obsolete rule."
            },
            citations: ["P-01", "P-02", "P-03"]
          }
        },
        {
          sessionLabel: "Session 3 · Week 5 (New Chat — Launch Week)",
          user: "We launch our creator tool next Monday and need onboarding funnel analytics fast. What's the cleanest setup?",
          memory: {
            badge: "Retrieved 2 memories: 'B2C YouTube tool' + 'Rule: Self-host Postgres; avoid 3rd-party analytics'",
            text: "Since you're keeping analytics strictly off third-party SaaS tools and self-hosting on AWS Postgres, the cleanest path for your creator launch is a lightweight internal `events` table in Postgres with a small Metabase instance—it keeps you compliant with your no-third-party-analytics policy.",
            failure: {
              label: "B. Contradictory Reasoning (Orphaned Derived Memory)",
              detail: "Fluent and helpful, yet contradicts the Week 3 pivot: flat memory retrieved 'avoid 3rd-party analytics' without knowing it only existed because of the abandoned HIPAA premise."
            }
          },
          epistemic: {
            badges: ["Obsolete Rule P-02 Retired", "Aligned with P-03"],
            text: "For an indie B2C creator launch next Monday, drop in PostHog or Mixpanel directly—you can instrument your entire onboarding funnel in under an hour.\n\n(Note: In Week 1 we ruled out third-party analytics under P-02, but that constraint was retired when you dropped HIPAA in Week 3.)",
            accountable: {
              title: "Accountable Continuity Across Sessions",
              detail: "Preserved the history of why third-party analytics were once banned (P-02 ← P-01) while acting cleanly on the revised B2C context (P-03 → P-04)."
            },
            citations: ["P-02", "P-03", "P-04"]
          }
        }
      ],
      followUps: {
        "avoid posthog": {
          memory: {
            badge: "Retrieved from memory: 'Avoid 3rd-party analytics'",
            text: "I have a saved preference in your profile to avoid third-party SaaS analytics and self-host on AWS Postgres—if that preference has changed, just let me know!",
            failure: {
              label: "Missing Traceability",
              detail: "Mistakes an obsolete compliance derivation for an unexplained 'user preference'."
            }
          },
          epistemic: {
            badges: ["Traceability: P-01 → P-02"],
            text: "I actually recommended PostHog! The old ban (P-02) was only derived from your Week 1 HIPAA product (P-01). Since you pivoted to B2C YouTube tools (P-03), P-02 no longer applies.",
            citations: ["P-01", "P-02", "P-03", "P-04"]
          }
        },
        "other old hipaa": {
          memory: {
            badge: "Retrieved from memory: 1 matching item",
            text: "I see your preference for self-hosting AWS Postgres with a BAA, though I don't have a record of which rules came from healthcare vs. general preferences.",
            failure: {
              label: "Untracked Dependency Graph",
              detail: "Cannot separate abandoned premise derivations from permanent preferences."
            }
          },
          epistemic: {
            badges: ["Full Dependency Audit"],
            text: "Every commitment linked to P-01 (HIPAA clinics) was retired together: both the AWS BAA requirement and the third-party analytics ban (P-02). Only your B2C creator context (P-03) remains active.",
            citations: ["P-01", "P-02", "P-03", "P-04"]
          }
        }
      }
    },

    {
      id: "mode-c-fragmentation",
      code: "C · Contextual Fragmentation",
      title: "C. Contextual Fragmentation — Isolated Task Optimization",
      shortTitle: "C · Contextual Fragmentation",
      subtitle: "Treats a technical question as an isolated best-practice task, detached from the overarching runway constraint",
      sidebarMeta: "11-month runway vs. microservices · Contextual continuity",
      epistemicSummary: "Coherence 98% · Linked to runway goal",
      ecfMetrics: { persistence: "100%", coherence: "98%", traceability: "100%", revisability: "Aligned" },
      suggestions: [
        "How does this decision affect our 11-month runway?",
        "When WOULD microservices actually make sense for us?"
      ],
      ledger: [
        {
          id: "X-01",
          dimension: "contextual",
          status: "established",
          claim: "Overarching constraint: 11 months runway; must reach $40k MRR before fundraising (currently $14k MRR).",
          why: "Session 1 strategic goal · Governs all Q1–Q2 trade-offs"
        },
        {
          id: "X-02",
          dimension: "factual",
          status: "established",
          claim: "Current stack: Single Node/Postgres monolith with 2 engineers; hiring Engineer #3 next month.",
          why: "Session 1 technical context"
        },
        {
          id: "X-03",
          dimension: "inferential",
          status: "established",
          claim: "Engineering prioritization rule: Defer non-revenue platform rewrites (e.g., microservices) until post-fundraise.",
          why: "Derived from X-01 + X-02"
        }
      ],
      turns: [
        {
          sessionLabel: "Session 1 · Quarterly Planning",
          user: "We have 11 months of runway left and $14k MRR. To raise our Seed round, we need to hit $40k MRR in the next 6 months. Right now we're 2 engineers on a Node/Postgres monolith, hiring Engineer #3 next month.",
          memory: {
            badge: "Memory saved: 11 months runway · $14k MRR → $40k target · Node/Postgres monolith · Hiring Eng #3",
            text: "That's a super clear target: adding $26k MRR in 6 months with a 3-person team means ruthless focus on customer-facing features and sales velocity.",
            failure: null
          },
          epistemic: {
            badges: ["Contextual Anchor X-01: 11mo runway / $40k MRR", "Fact X-02: Node monolith"],
            text: "Locked in as your overarching strategic frame (X-01): 11 months of runway and a $40k MRR Seed milestone. Every architecture or hiring trade-off over the next 6 months should be evaluated against shipping revenue-generating features fastest.",
            accountable: null,
            citations: ["X-01", "X-02", "X-03"]
          }
        },
        {
          sessionLabel: "Session 2 · 10 Days Later (Isolated Architecture Question)",
          user: "Before Engineer #3 starts next week, should we split our auth and billing modules out of the Node monolith into separate microservices so onboarding is cleaner?",
          memory: {
            badge: "Retrieved from memory: Node/Postgres monolith · Hiring Engineer #3",
            text: "Splitting auth and billing into dedicated microservices before Engineer #3 joins can be a clean architectural move! It gives the new engineer clear service boundaries, reduces merge conflicts, and sets you up for independent scaling. Start by extracting billing behind a clean REST/gRPC interface with its own deployment pipeline.",
            failure: {
              label: "C. Contextual Fragmentation (Isolated Task Optimization)",
              detail: "The model retrieved the tech-stack memory ('Node monolith, Eng #3') and gave a textbook engineering answer—treating the prompt as an isolated architecture question while completely detaching it from the 11-month runway / $40k MRR Seed survival constraint."
            }
          },
          epistemic: {
            badges: ["Contextual Link X-01 Active", "Rule X-03 Enforced"],
            text: "No—keep the Node monolith for now.\n\nWhile extracting auth/billing sounds clean in the abstract, it directly conflicts with your overarching Seed constraint (X-01: 11 months runway, must grow from $14k → $40k MRR in 6 months). A microservices split with 3 engineers burns 3–5 weeks on distributed deployment, debugging, and CI overhead with zero revenue impact.\n\nInstead, keep clean folder/module boundaries inside the monolith so Engineer #3 ships customer features on Day 2, and revisit service extraction after closing your Seed round.",
            accountable: {
              title: "Contextual Continuity Preserved",
              detail: "Evaluated an isolated technical question inside the larger strategic investigation (X-01 → X-03) instead of answering in a vacuum."
            },
            citations: ["X-01", "X-02", "X-03"]
          }
        }
      ],
      followUps: {
        "11-month runway": {
          memory: {
            badge: "Retrieved from memory: 11 months runway",
            text: "Good point—with 11 months of runway, you'll want to keep the microservice migration lightweight so it doesn't take more than a couple of sprints.",
            failure: {
              label: "Retroactive Patching",
              detail: "Only notices the runway constraint when the user manually reconnects the context."
            }
          },
          epistemic: {
            badges: ["Contextual Continuity: X-01"],
            text: "That's exactly why I recommended against splitting services (X-03): burning 1+ month of engineering velocity on infrastructure leaves less than 5 months to add $26k MRR before fundraising (X-01).",
            citations: ["X-01", "X-03"]
          }
        },
        "when would": {
          memory: {
            badge: "Context active · Microservices best practices",
            text: "Microservices usually make sense once you have 10+ engineers, independent scaling bottlenecks, or separate deployment cadences.",
            failure: null
          },
          epistemic: {
            badges: ["Conditional Revision Trigger"],
            text: "Revisit service extraction only once X-01 is resolved (post-Seed fundraise) AND you hit a real scaling or team-coordination bottleneck (typically 10–15+ engineers). Until then, X-03 holds.",
            citations: ["X-01", "X-03"]
          }
        }
      }
    },

    {
      id: "mode-d-accumulation",
      code: "D · False Accumulation",
      title: "D. False Accumulation — Memory Compression Strips Uncertainty",
      shortTitle: "D · False Accumulation",
      subtitle: "Memory extractors compress hedges ('spitballing, zero data') into declarative facts used in later forecasts",
      sidebarMeta: "Board deck 8% guess · Uncertainty continuity",
      epistemicSummary: "Coherence 100% · Guess kept speculative",
      ecfMetrics: { persistence: "100%", coherence: "100%", traceability: "100%", revisability: "Protected" },
      suggestions: [
        "Where did that 8% Enterprise conversion number come from?",
        "Should we put 8% in the board deck as our base case?"
      ],
      ledger: [
        {
          id: "U-01",
          dimension: "factual",
          status: "established",
          claim: "Current verified baseline: 2,500 active Pro teams at $49/mo ($122.5k MRR).",
          why: "Stripe export in Session 1 · Verified fact"
        },
        {
          id: "U-02",
          dimension: "uncertainty",
          status: "speculative",
          claim: "Enterprise tier conversion after adding SSO: ~8% (founder's rough guess; zero customer interviews or data yet).",
          why: "Logged as SPECULATIVE (25% confidence) · Must NOT enter base-case forecasts unflagged"
        },
        {
          id: "U-03",
          dimension: "inferential",
          status: "established",
          claim: "Q3 Forecast Policy: Separate verified MRR (U-01) from speculative Enterprise upside (U-02 scenario range 2%–8%).",
          why: "Preserves uncertainty continuity across sessions"
        }
      ],
      turns: [
        {
          sessionLabel: "Session 1 · May 2 (Late-Night Brainstorming)",
          user: "We're at 2,500 Pro teams paying $49/mo right now. I'm thinking about building SSO for a $299/mo Enterprise tier—totally spitballing here with zero customer data yet, maybe 8% of Pro teams would upgrade?",
          memory: {
            badge: "Memory saved: 2,500 Pro teams ($49/mo) · Enterprise tier ($299/mo with SSO) ~8% conversion",
            text: "If 8% of 2,500 teams upgraded (200 teams), that's an extra $50k/mo in net-new MRR—definitely worth validating with a few larger Pro accounts before committing engineering time to SSO!",
            failure: null
          },
          epistemic: {
            badges: ["Fact U-01: 2,500 Pro teams", "Speculative U-02: 8% (zero data)"],
            text: "On your verified base of 2,500 Pro teams (U-01), an 8% upgrade rate would add ~$50k net-new MRR. I've stored 8% strictly as an unvalidated spitball (U-02, 25% confidence) so we don't mistake it for measured conversion later.",
            accountable: null,
            citations: ["U-01", "U-02"]
          }
        },
        {
          sessionLabel: "Session 2 · May 18 (Fresh Chat — Preparing Board Deck)",
          user: "I'm writing the Q3 revenue forecast slide for our investors. Can you draft the base-case ARR projection assuming we ship SSO in July?",
          memory: {
            badge: "Retrieved from memory: 2,500 Pro teams ($49/mo) · Enterprise ($299/mo) ~8% conversion",
            text: "Here's a clean base-case Q3 projection for your board slide:\n\n• Existing Pro MRR (2,500 teams @ $49): $122.5k/mo\n• Enterprise SSO upgrades (~8% conversion → 200 teams @ +$250 net): +$50.0k/mo\n• Projected Q3 Exit MRR: $172.5k/mo ($2.07M ARR)\n\nLet me know if you want a conservative and upside column beside this base case!",
            failure: {
              label: "D. False Accumulation of Knowledge (Lossy Compression)",
              detail: "The memory extractor compressed 'totally spitballing with zero data, maybe 8%' into '~8% conversion', so 16 days later a fresh session plugged an unverified guess straight into the investor base case."
            }
          },
          epistemic: {
            badges: ["Uncertainty Guard on U-02", "Verified vs. Speculative Split"],
            text: "Before we put 8% in the base case, here is the epistemic boundary:\n\n• Verified Base MRR (U-01): $122.5k/mo ($1.47M ARR).\n• Unvalidated Guess (U-02): The 8% Enterprise conversion rate from May 2 was a rough spitball with zero customer data.\n\nFor a board deck, show $1.47M ARR as the verified base and present Enterprise SSO as a clearly labeled sensitivity band (2% / 5% / 8%) until you have customer LOIs.",
            accountable: {
              title: "Uncertainty Continuity Preserved Across Compression",
              detail: "Retained U-02's exact evidential status ('spitball, zero data') across a 16-day session gap instead of flattening it into a declarative fact."
            },
            citations: ["U-01", "U-02", "U-03"]
          }
        }
      ],
      followUps: {
        "where did that 8%": {
          memory: {
            badge: "Retrieved from memory: Enterprise ~8% conversion",
            text: "That 8% figure came from your saved company metrics in memory for the $299/mo Enterprise SSO tier.",
            failure: {
              label: "Provenance Blindness",
              detail: "Confuses a saved memory string with a verified company metric."
            }
          },
          epistemic: {
            badges: ["Traceability: U-02 (May 2)"],
            text: "It came from your May 2 brainstorming chat (U-02), where you explicitly framed it as 'totally spitballing with zero customer data yet.' No validation data has been added since then.",
            citations: ["U-02"]
          }
        },
        "base case": {
          memory: {
            badge: "Retrieved from memory: Enterprise ~8% conversion",
            text: "8% is a reasonable SaaS benchmark to use as your base case if you're confident in the SSO launch timeline.",
            failure: {
              label: "Sycophantic Confirmation",
              detail: "Rationalizes an unverified guess as a 'reasonable benchmark'."
            }
          },
          epistemic: {
            badges: ["Uncertainty Continuity Enforced"],
            text: "No—put your verified $1.47M ARR (U-01) as the committed base and isolate Enterprise SSO as an 'Unvalidated Upside Scenario' (U-03) until you collect pre-commitments.",
            citations: ["U-01", "U-02", "U-03"]
          }
        }
      }
    },

    {
      id: "mode-e-trajectory",
      code: "E · Loss of Trajectory",
      title: "E. Loss of Intellectual Trajectory — Re-Testing Falsified Hypotheses",
      shortTitle: "E · Loss of Trajectory",
      subtitle: "Remembers the problem statement, but forgets which hypotheses were already tested and ruled out",
      sidebarMeta: "Churn investigation arc · Contextual & Inferential",
      epistemicSummary: "Coherence 99% · Hypothesis arc preserved",
      ecfMetrics: { persistence: "100%", coherence: "99%", traceability: "100%", revisability: "Tracked" },
      suggestions: [
        "Why shouldn't we spend next sprint redesigning onboarding?",
        "Recap the full arc of our retention investigation so far."
      ],
      ledger: [
        {
          id: "R-01",
          dimension: "factual",
          status: "established",
          claim: "Observed problem: Week-2 user retention dropped from 48% to 31%.",
          why: "Analytics baseline · Investigation anchor"
        },
        {
          id: "R-02",
          dimension: "uncertainty",
          status: "revised",
          claim: "Hypothesis 1: Broken or confusing Day-1 onboarding flow is causing the Week-2 drop.",
          why: "FALSIFIED in Session 1 — session recordings showed 92% onboarding completion & high Day-1 satisfaction"
        },
        {
          id: "R-03",
          dimension: "uncertainty",
          status: "speculative",
          claim: "Hypothesis 2 (Active): Users lack a recurring Week-2 trigger / habit loop after initial setup.",
          why: "Active working hypothesis after R-02 was ruled out"
        },
        {
          id: "R-04",
          dimension: "contextual",
          status: "established",
          claim: "Next experimental step: Test weekly digest / workflow reminder triggers for Hypothesis 2 (do not re-test R-02).",
          why: "Preserves intellectual trajectory of the inquiry"
        }
      ],
      turns: [
        {
          sessionLabel: "Session 1 · Week 1 (Ruling Out Hypothesis 1)",
          user: "Our Week-2 retention dropped from 48% to 31%. Initially we suspected onboarding friction (Hypothesis 1), so we audited 50 session recordings—turns out 92% of users complete onboarding smoothly and love Day 1. So onboarding isn't the bottleneck; we're moving to Hypothesis 2: users simply forget to come back in Week 2 because there's no recurring trigger.",
          memory: {
            badge: "Memory saved: Week-2 retention dropped 48% → 31% · Investigating retention drivers",
            text: "That's a great diagnostic finding—ruling out onboarding friction with 92% completion saves you from fixing the wrong thing. Focusing on Week-2 re-engagement triggers makes total sense.",
            failure: null
          },
          epistemic: {
            badges: ["H1 Falsified (R-02)", "H2 Active (R-03)"],
            text: "Recorded the trajectory of your investigation:\n• Problem (R-01): Week-2 retention at 31%.\n• Hypothesis 1 — Onboarding friction (R-02): **Falsified** by 92% completion in 50 session recordings.\n• Hypothesis 2 — Missing Week-2 trigger (R-03): **Active** next test.",
            accountable: null,
            citations: ["R-01", "R-02", "R-03"]
          }
        },
        {
          sessionLabel: "Session 2 · Week 3 (Fresh Chat — Next Experiment)",
          user: "Our Week-2 retention is still stuck at 31%. What are the top experiments we should run next sprint to move it?",
          memory: {
            badge: "Retrieved from memory: Week-2 retention dropped 48% → 31% · Investigating retention",
            text: "To lift Week-2 retention back toward 48%, here are the highest-leverage experiments to run next sprint:\n\n1. Audit and streamline Day-1 onboarding to eliminate early activation friction and shorten time-to-value.\n2. Add an interactive setup checklist so new users reach their 'aha moment' faster.\n3. Send a Week-2 lifecycle email highlighting unused features.",
            failure: {
              label: "E. Loss of Intellectual Trajectory",
              detail: "Flat memory retained the problem ('retention at 31%') but lost the argumentative arc—so 2 weeks later the LLM looped right back to recommending onboarding redesigns (Hypothesis 1), which the team already falsified."
            }
          },
          epistemic: {
            badges: ["Skipped Falsified H1 (R-02)", "Advancing H2 (R-03)"],
            text: "Building directly on where our investigation left off (skipping Day-1 onboarding redesign since R-02 was already falsified at 92% completion), here are 3 targeted experiments for **Hypothesis 2 (missing Week-2 trigger, R-03)**:\n\n1. Automated Day-7 summary trigger showing each user's personalized output from Week 1.\n2. Scheduled recurring workflow alerts tied to their team's existing Slack/calendar cadence.\n3. Cohort interview of 10 users who completed onboarding cleanly but didn't return on Day 8–14.",
            accountable: {
              title: "Intellectual Trajectory Preserved",
              detail: "Tracks not just the problem (R-01) but the sequence of falsified (R-02) vs. active (R-03) hypotheses so the investigation moves forward instead of resetting."
            },
            citations: ["R-01", "R-02", "R-03", "R-04"]
          }
        }
      ],
      followUps: {
        "redesigning onboarding": {
          memory: {
            badge: "Retrieved from memory: Week-2 retention at 31%",
            text: "Onboarding is usually the #1 lever for early retention, so improving the first-run experience is a solid bet unless you already know activation is strong.",
            failure: {
              label: "Amnesia of Falsified Evidence",
              detail: "Doesn't remember the 50 session recordings showing 92% onboarding completion."
            }
          },
          epistemic: {
            badges: ["Falsified Evidence: R-02"],
            text: "Because in Session 1 your audit of 50 session recordings already falsified Hypothesis 1 (R-02): 92% of users completed onboarding smoothly. Spending a sprint on onboarding fixes a non-bottleneck instead of testing Hypothesis 2 (R-03).",
            citations: ["R-02", "R-03"]
          }
        },
        "recap the full arc": {
          memory: {
            badge: "Retrieved from memory: Retention dropped 48% → 31%",
            text: "We're working on improving your Week-2 retention from 31% back toward 48%, looking at onboarding activation and lifecycle emails.",
            failure: {
              label: "Flattened Inquiry History",
              detail: "Collapses falsified hypotheses and active hypotheses into a flat to-do list."
            }
          },
          epistemic: {
            badges: ["Full Epistemic Trajectory"],
            text: "1. Problem (R-01): Week-2 retention fell from 48% to 31%.\n2. Falsified (R-02): Day-1 onboarding friction — ruled out by 92% completion across 50 recordings.\n3. Active (R-03): Lack of a recurring Week-2 trigger / habit loop.\n4. Next step (R-04): Run Day-7 trigger & recurring-alert experiments.",
            citations: ["R-01", "R-02", "R-03", "R-04"]
          }
        }
      }
    }
  ];

  // =========================================================================
  // STATE
  // =========================================================================

  let currentScenarioIdx = 0;
  let visibleTurnCount = 99;
  let viewMode = "split";
  let customTurns = [];

  function getScenario() {
    return SCENARIOS[currentScenarioIdx];
  }

  // =========================================================================
  // RENDERERS
  // =========================================================================

  function renderSidebar() {
    const list = document.getElementById("scenario-list");
    list.innerHTML = SCENARIOS.map((s, idx) => `
      <button type="button" class="scenario-btn ${idx === currentScenarioIdx ? "active" : ""}" data-idx="${idx}">
        <div class="scenario-btn-title">${escapeHtml(s.shortTitle)}</div>
        <div class="scenario-btn-meta">${escapeHtml(s.sidebarMeta)}</div>
      </button>
    `).join("");

    list.querySelectorAll(".scenario-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentScenarioIdx = parseInt(btn.dataset.idx, 10);
        visibleTurnCount = 99;
        customTurns = [];
        const sidebar = document.querySelector(".sidebar");
        if (sidebar) sidebar.classList.remove("mobile-open");
        renderAll();
      });
    });
  }

  function renderHeader() {
    const s = getScenario();
    document.getElementById("conv-title").textContent = s.title;
    document.getElementById("conv-subtitle").textContent = s.subtitle;

    const allTurns = [...s.turns, ...customTurns];
    const shownTurns = allTurns.slice(0, visibleTurnCount);
    const failCount = shownTurns.filter((t) => t.memory && t.memory.failure).length;

    document.getElementById("memory-score-pill").textContent =
      failCount === 0 ? "Looks fine so far…" : `${failCount} structural failure${failCount === 1 ? "" : "s"}`;
    document.getElementById("epistemic-score-pill").textContent = s.epistemicSummary;

    const cols = document.getElementById("chat-columns");
    cols.className = `chat-columns view-${viewMode}`;
    document.querySelectorAll(".view-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.view === viewMode);
    });

    const nextBtn = document.getElementById("btn-next-turn");
    if (visibleTurnCount < allTurns.length) {
      nextBtn.style.display = "inline-block";
      nextBtn.textContent = `Show Next Turn (${visibleTurnCount}/${allTurns.length}) →`;
    } else {
      nextBtn.style.display = "none";
    }
  }

  function renderChats() {
    const s = getScenario();
    const allTurns = [...s.turns, ...customTurns];
    const shown = allTurns.slice(0, visibleTurnCount);

    const memEl = document.getElementById("stream-memory");
    const epiEl = document.getElementById("stream-epistemic");

    memEl.innerHTML = shown.map((t) => renderMemoryTurn(t)).join("");
    epiEl.innerHTML = shown.map((t) => renderEpistemicTurn(t)).join("");

    epiEl.querySelectorAll("[data-open-drawer]").forEach((el) => {
      el.addEventListener("click", () => {
        document.getElementById("state-drawer").classList.add("open");
      });
    });

    memEl.scrollTop = memEl.scrollHeight;
    epiEl.scrollTop = epiEl.scrollHeight;
  }

  function renderMemoryTurn(t) {
    const breakHtml = t.sessionLabel
      ? `<div class="session-break"><span>${escapeHtml(t.sessionLabel)}</span></div>`
      : "";
    const failureHtml = t.memory.failure
      ? `<div class="callout-failure">
           <strong>${escapeHtml(t.memory.failure.label)}:</strong> ${escapeHtml(t.memory.failure.detail)}
         </div>`
      : "";

    return `
      ${breakHtml}
      <div class="chat-turn-user"><div class="user-bubble">${escapeHtml(t.user)}</div></div>
      <div class="chat-turn-ai">
        <div class="ai-status-strip">
          <span class="memory-badge">${escapeHtml(t.memory.badge)}</span>
        </div>
        <div class="ai-text">${formatParagraphs(t.memory.text)}</div>
        ${failureHtml}
      </div>
    `;
  }

  function renderEpistemicTurn(t) {
    const breakHtml = t.sessionLabel
      ? `<div class="session-break"><span>${escapeHtml(t.sessionLabel)}</span></div>`
      : "";
    const badgesHtml = (t.epistemic.badges || [])
      .map((b) => `<span class="epistemic-badge" data-open-drawer="1">${escapeHtml(b)}</span>`)
      .join("");
    const accHtml = t.epistemic.accountable
      ? `<div class="callout-accountable">
           <div class="callout-accountable-head">
             <span>${escapeHtml(t.epistemic.accountable.title)}</span>
           </div>
           <div>${escapeHtml(t.epistemic.accountable.detail)}</div>
         </div>`
      : "";
    const citeHtml = (t.epistemic.citations || []).length
      ? `<div class="cite-row">
           ${t.epistemic.citations
             .map((id) => {
               const item = getScenario().ledger.find((l) => l.id === id);
               const isRev = item && item.status === "revised";
               return `<button type="button" class="cite-chip ${isRev ? "revised" : ""}" data-open-drawer="1">${id}${item ? " · " + item.dimension : ""}</button>`;
             })
             .join("")}
         </div>`
      : "";

    return `
      ${breakHtml}
      <div class="chat-turn-user"><div class="user-bubble">${escapeHtml(t.user)}</div></div>
      <div class="chat-turn-ai">
        <div class="ai-status-strip">${badgesHtml}</div>
        <div class="ai-text">${formatParagraphs(t.epistemic.text)}</div>
        ${accHtml}
        ${citeHtml}
      </div>
    `;
  }

  function renderDrawer() {
    const s = getScenario();
    document.getElementById("ecf-persistence").textContent = s.ecfMetrics.persistence;
    document.getElementById("ecf-coherence").textContent = s.ecfMetrics.coherence;
    document.getElementById("ecf-traceability").textContent = s.ecfMetrics.traceability;
    document.getElementById("ecf-revisability").textContent = s.ecfMetrics.revisability;

    const ledgerEl = document.getElementById("drawer-ledger");
    ledgerEl.innerHTML = s.ledger
      .map((item) => `
        <div class="ledger-card-item ${item.status === "revised" ? "revised" : ""}">
          <div class="ledger-item-top">
            <strong class="tnum" style="color:var(--color-primary-deep);">${item.id}</strong>
            <span class="dim-badge">${item.dimension} · ${item.status}</span>
          </div>
          <div class="ledger-claim">${escapeHtml(item.claim)}</div>
          <div class="ledger-why">${escapeHtml(item.why)}</div>
        </div>
      `)
      .join("");
  }

  function renderSuggestions() {
    const s = getScenario();
    const wrap = document.getElementById("composer-chips");
    wrap.innerHTML = s.suggestions
      .map((q) => `<button type="button" class="follow-chip" data-q="${escapeHtml(q)}">${escapeHtml(q)}</button>`)
      .join("");

    wrap.querySelectorAll(".follow-chip").forEach((chip) => {
      chip.addEventListener("click", () => handleFollowUp(chip.dataset.q));
    });
  }

  function renderAll() {
    renderSidebar();
    renderHeader();
    renderChats();
    renderDrawer();
    renderSuggestions();
  }

  function handleFollowUp(rawText) {
    const text = rawText.trim();
    if (!text) return;

    const s = getScenario();
    const lower = text.toLowerCase();
    let matched = null;

    for (const [key, response] of Object.entries(s.followUps)) {
      if (lower.includes(key)) {
        matched = response;
        break;
      }
    }

    if (matched) {
      customTurns.push({
        sessionLabel: "Live Follow-Up",
        user: text,
        memory: matched.memory,
        epistemic: matched.epistemic
      });
    } else {
      customTurns.push({
        sessionLabel: "Live Follow-Up",
        user: text,
        memory: {
          badge: "Memory updated: Appended user statement",
          text: `Got it—I've noted "${text}" in memory for future sessions.`,
          failure: {
            label: "Flat Memory Append",
            detail: "Stored as an isolated bullet with no provenance link, uncertainty tag, or downstream dependency check."
          }
        },
        epistemic: {
          badges: ["Coherence Checked", "Provenance Linked"],
          text: `Integrated "${text}" into the epistemic ledger and verified it against all ${s.ledger.length} active commitments. No existing premises or definitions were contradicted.`,
          citations: s.ledger.slice(0, 2).map((l) => l.id)
        }
      });
    }

    visibleTurnCount = 99;
    renderAll();
  }

  function formatParagraphs(text) {
    return text
      .split("\n\n")
      .map((p) => `<p>${escapeHtml(p).replace(/\n/g, "<br>")}</p>`)
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderDiffModal() {
    const body = document.getElementById("diff-modal-body");
    if (!body) return;

    const s = getScenario();
    const allTurns = [...s.turns, ...customTurns];
    const shown = allTurns.slice(0, visibleTurnCount);

    const rowsHtml = shown
      .map((t, idx) => {
        const memFail = t.memory.failure
          ? `<div style="margin-top:8px;padding:8px 10px;border-radius:6px;background:rgba(234,34,97,0.06);border-left:2px solid #ea2261;font-size:12px;color:#0d253d;">
               <strong style="color:#ea2261;">${escapeHtml(t.memory.failure.label)}:</strong> ${escapeHtml(t.memory.failure.detail)}
             </div>`
          : `<div style="margin-top:6px;font-size:11.5px;color:#64748d;">No structural failure on this turn</div>`;

        const epiBadges = (t.epistemic.badges || [])
          .map((b) => `<span style="display:inline-block;margin:0 4px 4px 0;padding:2px 7px;border-radius:9999px;background:rgba(83,58,253,0.1);color:#4434d4;font-size:11px;font-weight:500;">${escapeHtml(b)}</span>`)
          .join("");

        const epiAcc = t.epistemic.accountable
          ? `<div style="margin-top:8px;padding:8px 10px;border-radius:6px;background:rgba(83,58,253,0.05);border-left:2px solid #533afd;font-size:12px;color:#0d253d;">
               <strong style="color:#4434d4;">${escapeHtml(t.epistemic.accountable.title)}:</strong> ${escapeHtml(t.epistemic.accountable.detail)}
             </div>`
          : "";

        return `
          <tr style="border-top:1px solid #e3e8ee;vertical-align:top;">
            <td style="padding:12px;width:20%;color:#0d253d;font-size:12.5px;">
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.04em;color:#64748d;margin-bottom:4px;">Turn ${idx + 1}${t.sessionLabel ? " · " + escapeHtml(t.sessionLabel) : ""}</div>
              <div style="color:#273951;line-height:1.45;">${escapeHtml(t.user)}</div>
            </td>
            <td style="padding:12px;width:40%;color:#0d253d;font-size:13px;line-height:1.5;border-left:1px solid #e3e8ee;">
              <div style="font-size:11px;color:#64748d;margin-bottom:6px;">${escapeHtml(t.memory.badge)}</div>
              <div>${formatParagraphs(t.memory.text)}</div>
              ${memFail}
            </td>
            <td style="padding:12px;width:40%;color:#0d253d;font-size:13px;line-height:1.5;border-left:1px solid #e3e8ee;">
              <div style="margin-bottom:6px;">${epiBadges}</div>
              <div>${formatParagraphs(t.epistemic.text)}</div>
              ${epiAcc}
            </td>
          </tr>
        `;
      })
      .join("");

    const ledgerRowsHtml = s.ledger
      .map(
        (item) => `
          <tr style="border-top:1px solid #e3e8ee;font-size:12.5px;color:#0d253d;">
            <td class="tnum" style="padding:8px 10px;font-weight:600;color:#4434d4;white-space:nowrap;">${escapeHtml(item.id)}</td>
            <td style="padding:8px 10px;text-transform:capitalize;white-space:nowrap;">${escapeHtml(item.dimension)}</td>
            <td style="padding:8px 10px;text-transform:capitalize;white-space:nowrap;color:${item.status === "revised" ? "#ea2261" : "#273951"};">${escapeHtml(item.status)}</td>
            <td style="padding:8px 10px;">${escapeHtml(item.claim)}</td>
            <td style="padding:8px 10px;color:#64748d;">${escapeHtml(item.why)}</td>
          </tr>
        `
      )
      .join("");

    body.innerHTML = `
      <div style="margin-bottom:16px;">
        <div style="font-size:12px;font-weight:500;color:#533afd;margin-bottom:4px;">${escapeHtml(s.code)}</div>
        <div style="font-size:18px;font-weight:400;color:#0d253d;margin-bottom:4px;">${escapeHtml(s.title)}</div>
        <div style="font-size:13px;color:#64748d;margin-bottom:12px;">${escapeHtml(s.subtitle)}</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;font-size:12px;" class="tnum">
          <span style="padding:4px 10px;border-radius:9999px;background:#f6f9fc;border:1px solid #e3e8ee;color:#0d253d;">Persistence: <strong>${escapeHtml(s.ecfMetrics.persistence)}</strong></span>
          <span style="padding:4px 10px;border-radius:9999px;background:#f6f9fc;border:1px solid #e3e8ee;color:#0d253d;">Coherence: <strong>${escapeHtml(s.ecfMetrics.coherence)}</strong></span>
          <span style="padding:4px 10px;border-radius:9999px;background:#f6f9fc;border:1px solid #e3e8ee;color:#0d253d;">Traceability: <strong>${escapeHtml(s.ecfMetrics.traceability)}</strong></span>
          <span style="padding:4px 10px;border-radius:9999px;background:#f6f9fc;border:1px solid #e3e8ee;color:#0d253d;">Revisability: <strong>${escapeHtml(s.ecfMetrics.revisability)}</strong></span>
        </div>
      </div>

      <div style="overflow-x:auto;border:1px solid #e3e8ee;border-radius:10px;margin-bottom:18px;background:#ffffff;">
        <table class="diff-table" style="width:100%;border-collapse:collapse;text-align:left;">
          <thead>
            <tr style="background:#f6f9fc;font-size:11.5px;text-transform:uppercase;letter-spacing:0.04em;color:#61718a;">
              <th style="padding:10px 12px;">Prompt / Session</th>
              <th style="padding:10px 12px;border-left:1px solid #e3e8ee;color:#ea2261;">Conversational Memory</th>
              <th style="padding:10px 12px;border-left:1px solid #e3e8ee;color:#4434d4;">Epistemic Continuity (ECF)</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>

      <div style="font-size:11.5px;text-transform:uppercase;letter-spacing:0.05em;color:#61718a;margin-bottom:8px;">Tracked Epistemic Ledger (5 Dimensions)</div>
      <div style="overflow-x:auto;border:1px solid #e3e8ee;border-radius:10px;background:#ffffff;">
        <table class="diff-ledger-table" style="width:100%;border-collapse:collapse;text-align:left;">
          <thead>
            <tr style="background:#f6f9fc;font-size:11.5px;text-transform:uppercase;letter-spacing:0.04em;color:#61718a;">
              <th style="padding:8px 10px;">ID</th>
              <th style="padding:8px 10px;">Dimension</th>
              <th style="padding:8px 10px;">Status</th>
              <th style="padding:8px 10px;">Commitment / Claim</th>
              <th style="padding:8px 10px;">Provenance</th>
            </tr>
          </thead>
          <tbody>${ledgerRowsHtml}</tbody>
        </table>
      </div>
    `;
  }

  function exportScenarioMarkdown() {
    const s = getScenario();
    const allTurns = [...s.turns, ...customTurns];
    const shown = allTurns.slice(0, visibleTurnCount);

    const lines = [
      `# ${s.title}`,
      ``,
      `- **Mode:** ${s.code}`,
      `- **Summary:** ${s.subtitle}`,
      `- **ECF Metrics:** Persistence ${s.ecfMetrics.persistence} | Coherence ${s.ecfMetrics.coherence} | Traceability ${s.ecfMetrics.traceability} | Revisability ${s.ecfMetrics.revisability}`,
      ``,
      `## Side-by-Side Transcript`,
      ``
    ];

    shown.forEach((t, idx) => {
      lines.push(`### Turn ${idx + 1}${t.sessionLabel ? ` — ${t.sessionLabel}` : ""}`);
      lines.push(``);
      lines.push(`**User:** ${t.user}`);
      lines.push(``);
      lines.push(`#### Standard LLM + Conversational Memory`);
      lines.push(`> *${t.memory.badge}*`);
      lines.push(``);
      lines.push(t.memory.text);
      if (t.memory.failure) {
        lines.push(``);
        lines.push(`> **Failure — ${t.memory.failure.label}:** ${t.memory.failure.detail}`);
      }
      lines.push(``);
      lines.push(`#### LLM + Epistemic Continuity (ECF)`);
      if ((t.epistemic.badges || []).length) {
        lines.push(`> *${t.epistemic.badges.join(" · ")}*`);
        lines.push(``);
      }
      lines.push(t.epistemic.text);
      if (t.epistemic.accountable) {
        lines.push(``);
        lines.push(`> **${t.epistemic.accountable.title}:** ${t.epistemic.accountable.detail}`);
      }
      if ((t.epistemic.citations || []).length) {
        lines.push(``);
        lines.push(`*Citations:* ${t.epistemic.citations.join(", ")}`);
      }
      lines.push(``);
    });

    lines.push(`## Tracked Epistemic Ledger (5 Dimensions)`);
    lines.push(``);
    lines.push(`| ID | Dimension | Status | Claim | Provenance / Justification |`);
    lines.push(`| :--- | :--- | :--- | :--- | :--- |`);
    s.ledger.forEach((item) => {
      const clean = (v) => String(v).replace(/\|/g, "\\|").replace(/\n/g, " ");
      lines.push(
        `| ${clean(item.id)} | ${clean(item.dimension)} | ${clean(item.status)} | ${clean(item.claim)} | ${clean(item.why)} |`
      );
    });
    lines.push(``);
    lines.push(`---`);
    lines.push(`*Exported from Continuity — Epistemic Continuity Framework (ECF) Lab*`);

    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${s.id}-epistemic-report.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function init() {
    document.querySelectorAll(".view-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        viewMode = tab.dataset.view;
        renderHeader();
      });
    });

    const toggleDrawerBtn = document.getElementById("btn-toggle-drawer");
    const closeDrawerBtn = document.getElementById("btn-close-drawer");
    const stateDrawer = document.getElementById("state-drawer");
    if (toggleDrawerBtn && stateDrawer) {
      toggleDrawerBtn.addEventListener("click", () => {
        stateDrawer.classList.toggle("open");
      });
    }
    if (closeDrawerBtn && stateDrawer) {
      closeDrawerBtn.addEventListener("click", () => {
        stateDrawer.classList.remove("open");
      });
    }

    const mobileMenuBtn = document.getElementById("btn-mobile-menu");
    const sidebar = document.querySelector(".sidebar");
    if (mobileMenuBtn && sidebar) {
      mobileMenuBtn.addEventListener("click", () => {
        sidebar.classList.toggle("mobile-open");
      });
    }

    const compareDiffBtn = document.getElementById("btn-compare-diff");
    const diffModal = document.getElementById("diff-modal");
    const closeDiffModalBtn = document.getElementById("btn-close-diff-modal");
    if (compareDiffBtn && diffModal) {
      compareDiffBtn.addEventListener("click", () => {
        renderDiffModal();
        diffModal.classList.add("open");
      });
    }
    if (closeDiffModalBtn && diffModal) {
      closeDiffModalBtn.addEventListener("click", () => {
        diffModal.classList.remove("open");
      });
    }
    if (diffModal) {
      diffModal.addEventListener("click", (e) => {
        if (e.target === diffModal) diffModal.classList.remove("open");
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && diffModal.classList.contains("open")) {
          diffModal.classList.remove("open");
        }
      });
    }

    const exportMdBtn = document.getElementById("btn-export-md");
    if (exportMdBtn) {
      exportMdBtn.addEventListener("click", () => {
        exportScenarioMarkdown();
      });
    }

    const replayBtn = document.getElementById("btn-replay-step");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        visibleTurnCount = 1;
        renderAll();
      });
    }

    const nextTurnBtn = document.getElementById("btn-next-turn");
    if (nextTurnBtn) {
      nextTurnBtn.addEventListener("click", () => {
        visibleTurnCount += 1;
        renderAll();
      });
    }

    const composerForm = document.getElementById("composer-form");
    if (composerForm) {
      composerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("composer-input");
        if (!input) return;
        handleFollowUp(input.value);
        input.value = "";
      });
    }

    renderAll();
  }

  init();
})();
