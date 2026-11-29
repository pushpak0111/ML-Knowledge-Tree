---
id: random-state
title: "random_state"
type: concept
prerequisites: []
related: ["random-split", "k-means"]
alsoRelevantTo: []
source: Day 2 handwritten notes
---

From your handwritten notes: **random_state is the parameter used for reproducibility of the data split.**

You asked: *"Isn't it become deterministic?"*

> ✦ Added by AI
> Yes. With a fixed `random_state` (for example 7, as in your code) the "random" split is the same on every run, so the result is **deterministic** and can be repeated. Without it, every run gives a different split.
> The same parameter appears in `KMeans(3, random_state=7)` and `PCA(random_state=7)`, where it fixes the random choices inside the algorithm.

```python
X_train, X_test = train_test_split(X, test_size=0.3, random_state=7)
```
See [[random-split]] and [[k-means]]. Part of [[data-splitting]].
