---
id: z-score-method
title: "Z-Score Method (Outliers)"
type: technique
prerequisites: []
related: ["iqr-method", "feature-scaling", "outlier-handling"]
alsoRelevantTo: []
source: Day 2 notes
---

## Working
Statistical method. Uses the standard scaler ([[feature-scaling]]):

$$z = \frac{\text{val} - \text{mean}}{\text{std\_dev}}$$

After the standard scaler, the **mean of the data = 0** and the **std_dev = 1**. On the normal curve, μ ± 3σ marks the edges, so almost all normal values fall between **-3 and +3**.

For a normal distribution about **99.7%** of values fall within ±3 standard deviations of the mean, so values beyond -3 and +3 are treated as outliers.

![Normal distribution with standard deviations](https://commons.wikimedia.org/wiki/Special:FilePath/Standard_deviation_diagram.svg)
*Normal curve: about 68%, 95% and 99.7% of values lie within 1, 2 and 3 standard deviations of the mean. Image: Wikimedia Commons.*

## Detect
Outliers are values **< -3** and **> +3**.

## Handle by imputing
- value < -3 → replace by **-3**
- value > +3 → replace by **+3**

## Code from your notebook
```python
def impute_outlier_zscore(df):
    df = df.copy()
    for col in df.select_dtypes(exclude="bool").columns:
        min_val_value = -3
        max_val_value = 3
        df.loc[df[col] > max_val_value, col] = max_val_value
        df.loc[df[col] < min_val_value, col] = min_val_value
    return df

df_zscore_imp = impute_outlier_zscore(df_ohe_std)   # df_ohe_std = standardized data
```

Compare [[iqr-method]]. Part of [[outlier-detection]].

## From your handwritten notes
- In a **normal distribution** the **mean, median and mode are the same**.
- After the z-score, the bell curve is centred at 0. The bands μ ± σ, μ ± 2σ and μ ± 3σ hold about **68%, 95% and 99.7%** of the values.
- So the **outliers are > 3 and < −3**.
- **When the data is not normally distributed:** outlier < μ − 3σ and outlier > μ + 3σ (the same limits in the original units).
- **Handle by imputing:** a value < −3 is replaced by **−3**, and a value > +3 is replaced by **+3**.
