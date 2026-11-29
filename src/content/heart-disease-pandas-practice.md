---
id: heart-disease-pandas-practice
title: "Heart Disease Dataset: Pandas Practice"
type: tool
prerequisites: []
related: ["handling-missing-values", "unique-value-analysis"]
alsoRelevantTo: []
source: Day 2 notes
---

Dataset: `76_attributes_heartdiseases.csv`, 282 rows × 76 columns named V1 … V76. A value of **-9** marks a missing value.

## Your tasks
Load the dataset in a pandas dataframe, then:
1. Rename column V1 to "Serial No"
2. Drop column V2
3. In columns V5, V6, V7, V8 and V9 replace -9 with np.nan
4. In V12 replace the -9 value with the mean of this column
5. Replace -9 in all columns with np.nan
6. Count the number of NA in every column
7. Drop columns where the percentage of NA is greater than 90%
8. Find columns where the number of unique values is ≤ 10 (e.g. V4 has two unique values, 0 and 1)
9. Find columns where the number of unique values is > 10 (e.g. V3)
10. Find how many values in V58 are 0, 1 and 2
11. In V58 convert all 2s to 1s
12. Save this data frame as a new csv file

> ✦ Added by AI: possible solutions (yours were not in the files). Check them against your own.

```python
import pandas as pd, numpy as np
df = pd.read_csv("76_attributes_heartdiseases.csv")

df = df.rename(columns={'V1': 'Serial No'})                   # Q1
df = df.drop(columns=['V2'])                                    # Q2
cols = ['V5', 'V6', 'V7', 'V8', 'V9']
df.loc[:, cols] = df.loc[:, cols].replace(-9, np.nan)           # Q3
df['V12'] = df['V12'].replace(-9, np.nan)                       # Q4 (mean excludes NA)
df['V12'] = df['V12'].fillna(df['V12'].mean())
df = df.replace(-9, np.nan)                                     # Q5
df.isna().sum()                                                 # Q6
df = df.loc[:, df.isna().sum() / len(df) * 100 <= 90]           # Q7
df.columns[df.nunique() <= 10]                                  # Q8
df.columns[df.nunique() > 10]                                   # Q9
df['V58'].value_counts()                                        # Q10
df['V58'] = df['V58'].replace(2, 1)                             # Q11
df.to_csv("heart_clean.csv", index=False)                       # Q12
```

Related ideas: [[handling-missing-values]], [[unique-value-analysis]]. Back to [[pandas-basics]].
