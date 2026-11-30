---
id: ml-model-building-flow
title: "ML Model Building Flow"
type: concept
prerequisites: []
related: ["training-and-testing"]
alsoRelevantTo: []
source: Day 1 notes
---

## Flow (ML / DL)
```mermaid
flowchart LR
  D[Data] --> P[Pre-processing / ETL] --> F[Feature Selection]
  F --> TR[Training data] --> M[Model Training] --> ML[ML Model]
  F --> TE[Testing data] --> ML
  N[New data] --> ML --> PR[Predictions]
```
> ✦ Added by AI (diagram layout; steps are from your slide)

## Steps
Data → Training data / Testing data → Pre-processing (ETL) → Feature selection → Model training → ML model → New data → Predictions

## Pre-processing in detail
See [[data-preprocessing]].

## Next
How training and testing work: [[training-and-testing]].

## Standard scikit-learn steps
Import, create an instance, `fit()`, `predict()`: see [[sklearn-workflow]].

Feature selection step: [[feature-selection]].
