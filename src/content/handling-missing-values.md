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

## Which value to fill with (from your handwritten notes)
| Fill with | Used when |
|---|---|
| **mean** | analysis or research purpose |
| **median** | practical purposes |
| **mode** | generally used for categorical data |

In the notebook the median is computed on the whole data, to keep the exercise simple. In a real project the fill value is **learned from the training data only** and reused on test data ([[test-data-preprocessing]]), which is also how scikit-learn's imputers work (`fit` on train, `transform` on test).

## Practice
`-9` as a missing marker in the Heart disease dataset: [[heart-disease-pandas-practice]].
