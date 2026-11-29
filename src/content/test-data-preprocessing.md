---
id: test-data-preprocessing
title: "Test Data Preprocessing"
type: technique
prerequisites: []
related: ["data-preprocessing", "handling-missing-values"]
alsoRelevantTo: []
source: Day 2 notes
---

Step 5 of [[data-preprocessing]]: apply all the steps on test data **exactly the same as training data**.

Examples from your slides:
1. Use **ONLY the VALID_COLUMNS** data from test (see [[removing-useless-columns-and-duplicates]]).
2. Replace missing values with the **same value that was used in training** ([[handling-missing-values]]).

The same idea applies to the scaler in [[feature-scaling]]: learn from training data, then only apply to test data.

The reason for the initial split is in [[training-and-testing]].
