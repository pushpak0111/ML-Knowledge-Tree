---
id: unique-value-analysis
title: "Unique Value Analysis"
type: technique
prerequisites: []
related: ["handling-missing-values", "encoding-categorical-features"]
alsoRelevantTo: []
source: Day 2 notes
---

## Why
Step 1 of [[data-preprocessing]]: find out which columns are categorical (ordinal or nominal) or numeric, and whether NA values are present.

## Thumb rule
Few unique values → categorical; many unique values → continuous / numeric.

There is no fixed rule: your notebook (Employee data) uses **≤ 15** unique values, while the Heart disease practice tasks use **≤ 10**. Pick the limit that suits the dataset, and check borderline columns by hand.

## Code from your notebook
```python
df = pd.read_csv("/content/Employee_attrition.csv", na_values=["NA", " "])
df.shape
df.info()
df['Attrition'].unique()

for col in df.columns:
    print(col, df[col].unique())

# Find all categorical columns  (thumb rule: no. of unique values <= 15)
cat_columns  = df.columns[df.nunique() <= 15]
cont_columns = df.columns[df.nunique() > 15]

df.isna().sum()   # count of NA in every column
```

## Next
[[handling-missing-values]] · [[encoding-categorical-features]] · [[feature-scaling]]
