---
id: eda
title: "Exploratory Data Analysis (EDA)"
type: concept
prerequisites: []
related: ["data-preprocessing", "outlier-detection", "pca", "ev-charging-case-study"]
alsoRelevantTo: []
source: Day 2 notes
---

## Definition
EDA is the ordered checklist for understanding a dataset before modelling. It re-uses the tools of [[data-preprocessing]].

## EDA steps (from your notes)
1. **Load the data** ([[pandas-basics]])
2. Find information of the data: number of rows and number of columns
3. Find column names and the data types of the different columns
4. Find which columns are categorical (nominal / ordinal) or continuous → [[unique-value-analysis]]
5. Find whether missing values are present → [[handling-missing-values]]
6. **Plot graphs** of the different columns and try to understand their nature
7. Find outliers and the columns with outliers → [[outlier-detection]]
8. **Standardize** the data → [[feature-scaling]]
9. **Treat missing values** → [[handling-missing-values]]
10. **Treat outliers** → [[outlier-handling]]
11. Find columns which are **correlated** with each other
12. Find the important components of the data using **PCA** → [[pca]]

## Dataset link in your notes
IBM HR Analytics Attrition dataset on Kaggle (the same Employee attrition data used in [[supervised-learning]] and [[data-preprocessing]]).

Your slide notes that these steps and their sequence are indicative and can be changed. In the preprocessing pipeline ([[data-preprocessing]]) missing values are filled before scaling, so use that order when building a model.

## Worked example
A full run on a real dataset: [[ev-charging-case-study]].

## Practice assignment (from your handwritten notes)
1. Work on **project datasets**.
2. **Find notebooks on Kaggle** and perform the steps up to what has been taught.
