---
id: data-preprocessing
title: "Data Preprocessing"
type: category
prerequisites: []
related: ["ml-model-building-flow", "training-and-testing", "pandas-basics"]
alsoRelevantTo: []
source: Day 2 notes
---

## Definition
Data preprocessing is the set of steps that turn raw data into clean numeric data before model training. It is the "Pre-processing / ETL" box in the [[ml-model-building-flow]].

## Preprocessing steps (as in your slides)
**Before anything else:** 0. Train and Test split (after separating X and Y). See [[data-splitting]] and [[training-and-testing]].

1. [[unique-value-analysis]]: decide which columns are categorical (ordinal and nominal) or numeric, and whether NA values are present.
2. Make a list of ordinal, nominal and numeric columns.
3. **Train the preprocessing module** (steps that can be automated):
   0. Replace "NA" or a missing marker with `np.nan` → [[handling-missing-values]]
   1. Remove columns / rows with missing values above a threshold → [[handling-missing-values]]
   2. Remove columns with a single value, and store the remaining columns as **VALID columns** → [[removing-useless-columns-and-duplicates]]
   3. Remove repeated rows → [[removing-useless-columns-and-duplicates]]
   4. Encode the string columns to numbers → [[encoding-categorical-features]]
   5. Fill missing values in all columns (mean / median / mode) → [[handling-missing-values]]
   6. Normalize / Standardize the numeric columns → [[feature-scaling]]
   7. Format / transform the target (if required)
4. [[outlier-handling]] on training data ONLY (if required)
5. [[test-data-preprocessing]]: apply exactly the same steps, with values learned from training data.

*** These steps and their sequence are indicative and can be changed.

```mermaid
flowchart TB
  S["0. Train / Test split"] --> U["1-2. Unique value analysis"]
  U --> T["3. Train preprocessing module"]
  T --> T1["NA to np.nan, drop by threshold"] --> T2["Drop single-value columns, keep VALID columns"]
  T2 --> T3["Remove duplicates"] --> T4["Encode strings"] --> T5["Fill missing values"] --> T6["Scale numeric columns"]
  T6 --> O["4. Outliers (train only)"] --> TE["5. Same steps on test data"]
```
> ✦ Added by AI (diagram only; steps are from your slides)

## Practice dataset
`Employee_attrition.csv` (1,470 rows × 35 columns), used in your notebook `Preprocessing_steps.ipynb`. The Heart disease dataset tasks are in [[heart-disease-pandas-practice]].

See also: the exploration checklist in [[eda]] and a full run in [[ev-charging-case-study]].

The code pattern for any preprocessing step: [[sklearn-preprocessing-steps]].
