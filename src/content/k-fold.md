---
id: k-fold
title: "K-Fold Cross Validation"
type: technique
prerequisites: []
related: ["stratified-split", "loocv"]
alsoRelevantTo: []
source: Day 1 notes
---

## How it works
- Total data is split in **k parts** (k=5 → 5 parts).
- Training and testing is done **k times**.
- In each iteration, **k−1 parts are training** and **one part is testing**.
- Testing happens on all parts one by one.
- **Final result = average of all k iterations.**
- k is given by the user (generally 5 or 10).

$$\text{final score} = \frac{1}{k}\sum_{i=1}^{k} \text{score}_i$$
> ✦ Added by AI (formula restates your "average of k iterations")

```mermaid
flowchart LR
  subgraph Itr1
    a1[Test] --- a2[Train] --- a3[Train] --- a4[Train] --- a5[Train]
  end
```
> ✦ Added by AI (simplified; your slide shows 5 iterations with the Test block moving)

![K-fold cross validation diagram](https://commons.wikimedia.org/wiki/Special:FilePath/K-fold_cross_validation_EN.svg)
*Each fold is the test set once; the rest is training. Image: Wikimedia Commons.*

## Stratified K-Fold
In each split, the **class distribution of the original data is maintained**, like [[stratified-split]].

## Related
[[loocv]] is the extreme case where every row is its own fold.
