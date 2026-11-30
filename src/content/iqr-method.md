---
id: iqr-method
title: "IQR Method (Outliers)"
type: technique
prerequisites: []
related: ["z-score-method", "outlier-handling", "quantiles"]
alsoRelevantTo: []
source: Day 2 notes
---

## Definition
**IQR = inter quartile range.** On a box plot you have min, Q1, the **median**, Q3 and max.

> ✦ Added by AI: IQR = Q3 − Q1.

## Valid limits (from your notes)
- **min_valid_value = Q1 − 1.5 · IQR**
- **max_valid_value = Q3 + 1.5 · IQR**

![Box plot next to a normal curve](https://commons.wikimedia.org/wiki/Special:FilePath/Boxplot_vs_PDF.svg)
*A box plot shows min, Q1, median, Q3 and max; points beyond the whiskers are outliers. Image: Wikimedia Commons.*

## Detect
An outlier is a value **less than min_valid_value** or **greater than max_valid_value**.

## Handle by imputing
- value < min_valid_value → replace with **min_valid_value**
- value > max_valid_value → replace with **max_valid_value**

## Code from your notebook
```python
def impute_outlier_iqr(df):
    df = df.copy()
    for col in df.select_dtypes(exclude="bool").columns:
        q1, q3 = df[col].quantile([0.25, 0.75])
        iqr = q3 - q1
        min_val_value = q1 - 1.5 * iqr
        max_val_value = q3 + 1.5 * iqr

        df.loc[df[col] > max_val_value, col] = max_val_value
        df.loc[df[col] < min_val_value, col] = min_val_value
    return df

df_ohe_imp = impute_outlier_iqr(df_ohe)
```

Compare [[z-score-method]]. Part of [[outlier-detection]].

## From your handwritten notes
- Box plot: **min, Q1, median, Q3, max**. A point below Q1 − 1.5·IQR or above Q3 + 1.5·IQR is an **outlier**.
- Handling by imputing: **outlier < min value → replace with min value; outlier > max value → replace with max value.**
- **IQR is generally used in industry as compared to the Z-score.**
- Quartiles come from quantiles: [[quantiles]].
