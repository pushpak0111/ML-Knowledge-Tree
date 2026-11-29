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

**Example:** 20 samples, n=5, training 60%, test 40%.

With `n_splits = 5`, scikit-learn's `ShuffleSplit` runs exactly **5 iterations** (`n_splits` is the "number of re-shuffling & splitting iterations"). With 20 samples and a 60% / 40% split, each iteration has **12 training and 8 test samples**. Because every iteration re-shuffles independently, the test sets of different iterations can overlap.

Compare with [[random-split]] (done once) and [[k-fold]] (no overlap between test parts).
