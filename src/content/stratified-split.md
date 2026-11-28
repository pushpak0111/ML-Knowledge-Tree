---
id: stratified-split
title: "Stratified Training and Testing Split"
type: technique
prerequisites: []
related: ["random-split", "k-fold"]
alsoRelevantTo: []
source: Day 1 notes
---

## How it works
Balances the **target class** in training and test data.

**Example:** 10 records (5 with Y=1, 5 with Y=0)
- Y == 0 → training 60% = random 3 records, testing 40% = random 2 records
- Y == 1 → training 60% = random 3 records, testing 40% = random 2 records

## Disadvantage (as written in your slide)
Model performance depends on the patterns of data in training and testing.

## Related
[[random-split]] · [[k-fold]] (stratified version)
