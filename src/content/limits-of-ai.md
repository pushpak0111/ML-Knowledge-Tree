---
id: limits-of-ai
title: "Limits of AI"
type: concept
prerequisites: []
related: ["data-drift", "concept-drift", "adversarial-attacks", "ai-vs-ml-vs-dl"]
alsoRelevantTo: []
source: Day 1 notes
---

## Can do EASILY today
- Learn mapping between input and output.
- Whatever a human can decide in ~1 second of thought: recognizing a regular visitor, sentiment of a review / message, analyzing reports using formulas / statistics.

## Can do WITH a lot of effort
- Learn complex mapping from text dialogues (question answering systems).
- Learn complex relations between images and text (image scenario description).
- **Limitation:** learns from existing data only, cannot generalize the mappings, and existing data may have gender or race bias.

## CAN'T do today
Generating complex reports with cause and effect · Understanding meaning of image / language / audio / text · Distinguishing very similar inputs · Human values · Common sense

## What limits AI / ML / DL?
- **Data:** fast-degrading data, [[data-drift]], [[concept-drift]], purposeful garbage data.
- **Data sources:** reliance on a single source.
- Also see [[adversarial-attacks]]; your slide "AI needs regulation!" is picture-only.
- "Basically it's a DUMB machine!!"

## Three facts about models (from your handwritten notes)
1. **Every model never gives 100% efficiency.**
2. **Whenever there is a tie, the value is chosen by the model randomly** (see [[random-state]]).
3. **Every model is best in its own domain.**

See also [[overfitting]].
