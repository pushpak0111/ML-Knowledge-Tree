---
id: ev-charging-case-study
title: "Case Study: EV Charging Patterns"
type: concept
prerequisites: []
related: ["data-preprocessing", "outlier-detection", "dbscan", "k-means", "pca", "eda"]
alsoRelevantTo: []
source: Day 2 notes
---

**Problem:** EV charging pattern data from Kaggle (`ev_charging_patterns.csv`). After encoding: **1320 rows and 33 columns**.

## 1. Preprocessing ([[data-preprocessing]])
```python
import pandas as pd
df = pd.read_csv("/content/ev_charging_patterns.csv")

# drop date & time columns, then ID columns   -> removing useless columns
df.drop(['Charging Start Time', 'Charging End Time'], axis=1, inplace=True)
df.drop(['User ID'], axis=1, inplace=True)
df.drop('Charging Station ID', axis=1, inplace=True)

df.isna().sum()
df.isna().sum() / df.shape[0] * 100     # percentage of NA
```
See [[removing-useless-columns-and-duplicates]] and [[handling-missing-values]].

**Label encode ordinal columns** ([[label-encoding]]): Charger Type is DC Fast Charger > Level 2 > Level 1. User Type is Casual < Commuter < Long-Distance.
```python
label_map = {'User Type':    {'Commuter': 1, 'Casual Driver': 0, 'Long-Distance Traveler': 2},
             'Charger Type': {'DC Fast Charger': 2, 'Level 1': 0, 'Level 2': 1}}
df.replace(label_map, inplace=True)
```
**One-hot encode** the remaining object columns ([[one-hot-encoding]]), **fill missing values with median**, **drop duplicates**, then **standardize** ([[feature-scaling]]):
```python
df_ohe = pd.get_dummies(df)
df_ohe.fillna(df_ohe.median(), inplace=True)
df_ohe.drop_duplicates(inplace=True)

from sklearn.preprocessing import StandardScaler
df_ohe_std = df_ohe.copy()
sc = StandardScaler()
sc.fit(df_ohe.loc[:, :])                           # learn mean and std_dev
df_ohe_std.loc[:, :] = sc.transform(df_ohe.loc[:, :])
```

## 2. Outliers ([[outlier-detection]])
`impute_outlier_iqr(df_ohe)` → [[iqr-method]], and `impute_outlier_zscore(df_ohe_std)` → [[z-score-method]].

## 3. DBSCAN on the standardized data ([[dbscan]])
```python
X = df_ohe_std
X_train, X_test = train_test_split(X, test_size=0.3, random_state=7)

# find the knee  ->  eps
from sklearn.neighbors import NearestNeighbors
neigh = NearestNeighbors(n_neighbors=2)
distances, indices = neigh.fit(X_train).kneighbors(X_train)
distances = np.sort(distances, axis=0)[:, 1]
plt.plot(distances)

from sklearn.cluster import DBSCAN
y_pred = DBSCAN(eps=5.4, min_samples=2).fit_predict(X_train)
print('Number of clusters:', len(set(y_pred[np.where(y_pred != -1)])))
print('Outliers :', len(y_pred[np.where(y_pred == -1)]))
```
How eps is found: [[dbscan-choosing-eps]].

## 4. K-Means ([[k-means]]) on `df_ohe`
```python
X = df_ohe
X_train, X_test = train_test_split(X, test_size=0.3, random_state=7)

inertia_values = []                      # elbow graph  -> choosing K
for k in range(2, 11):
    inertia_values.append(KMeans(k, random_state=7).fit(X_train).inertia_)
plt.plot(list(range(2, 11)), inertia_values)

mykmeans = KMeans(3, random_state=7)     # final model
mykmeans.fit(X_train)
y_pred = mykmeans.predict(X_test)

from sklearn.metrics import silhouette_score
silhouette_score(X_test, y_pred)
```
See [[choosing-k]] and [[silhouette-coefficient]].

## 5. PCA ([[pca]])
Run on `df_ohe` and on `df_ohe_std`, then `PCA(n_components=0.95)` to keep the important components. See [[choosing-pca-components]].

Notes on this notebook:
- In the DBSCAN cell `X_train` is a DataFrame, so the scatter plot needs `X_train.iloc[:, 0]` (or `.values`) instead of `X_train[:, 0]`.
- Median filling and scaling are done on the whole data before the split, to keep the exercise simple. In a real project learn them from training data only ([[test-data-preprocessing]]).
- K-Means runs on the unscaled `df_ohe`, while DBSCAN runs on the standardized `df_ohe_std`.
