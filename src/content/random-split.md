---
id: random-split
title: "Random Training and Testing Split"
type: technique
prerequisites: []
related: ["stratified-split"]
alsoRelevantTo: []
source: Day 1 notes
---

## How it works
All input data is split in two parts: **A. Training** and **B. Testing**.

**Example:** 10 records → Training 60% = random 6 records, Testing 40% = random 4 records.

The target is that the machine gives good performance on testing data.

## Disadvantage
Model performance depends on the patterns of data in training and testing.

## Next
[[stratified-split]] balances the target class.

See [[random-state]] to make the random split repeatable.
