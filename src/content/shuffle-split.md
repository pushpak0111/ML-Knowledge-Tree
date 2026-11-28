---
id: shuffle-split
title: "Shuffle Split"
type: technique
prerequisites: []
related: ["random-split", "k-fold"]
alsoRelevantTo: []
source: Day 1 notes
---

## How it works
Repeated **random** splitting. Data is split into training and testing **n times**, and splits **may overlap**. n is given by the user.

**Example from your slide:** 20 samples, n=5, training 60%, test 40% → "10 iterations".

> ⚠ **Please check:** with n=5, I would expect 5 iterations (each with 12 training and 8 test samples), not 10. Tell me which is right and I will fix the note.

Compare with [[random-split]] (done once) and [[k-fold]] (no overlap between test parts).
