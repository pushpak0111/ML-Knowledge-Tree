---
id: removing-useless-columns-and-duplicates
title: "Removing Useless Columns and Duplicates"
type: technique
prerequisites: []
related: ["handling-missing-values", "test-data-preprocessing"]
alsoRelevantTo: []
source: Day 2 notes
---

## Steps (from your slides)
- Remove columns which have a **single value** (all values are the same).
- **STORE the list of all remaining columns as VALID columns** (needed later for [[test-data-preprocessing]]).
- Remove repeated rows.

## Code from your notebook
```python
# id columns and columns with only a single unique value
drop_columns = df.columns[df.nunique() == 1]

df.drop(columns=['EmployeeCount', 'Over18', 'StandardHours'], inplace=True)
df.drop(columns=['EmployeeNumber'], inplace=True)   # id column

df.drop_duplicates(inplace=True)
df.shape
```

## Why
A column with one value or a unique id has no pattern to learn from. Duplicate rows count the same example more than once.

Part of [[data-preprocessing]].
