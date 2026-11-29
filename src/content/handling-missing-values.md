---
id: handling-missing-values
title: "Handling Missing Values"
type: technique
prerequisites: []
related: ["removing-useless-columns-and-duplicates", "test-data-preprocessing"]
alsoRelevantTo: []
source: Day 2 notes
---

## Steps (from your slides)
1. Replace "NA" or any missing marker with `np.nan`.
2. Remove columns / rows which have missing values **more than a threshold**.
5. (Later in the pipeline) Fill missing values in all columns with **mean / median / mode**.

## Code from your notebook
```python
# treat "NA" and " " as missing while reading
df = pd.read_csv("/content/Employee_attrition.csv", na_values=["NA", " "])

df.isna().sum()      # NA count per column (axis=0)

# columns where more than 90% values are NA
df.columns[df.isna().sum() / len(df) * 100 > 90]

# fill missing values with the median (after encoding)
df_ohe.fillna(df_ohe.median(), inplace=True)
df_ohe.isna().sum()
```

> ✦ Added by AI
> Rule of thumb: **median** for numeric columns with extreme values, **mean** for roughly symmetric numeric columns, **mode** for categorical columns.

> ⚠ **Please check:** in the notebook the median is computed on the whole data (for practice). Your slides say the filling value must be learned from **training data** and reused on test data. See [[test-data-preprocessing]].

## Practice
`-9` as a missing marker in the Heart disease dataset: [[heart-disease-pandas-practice]].
