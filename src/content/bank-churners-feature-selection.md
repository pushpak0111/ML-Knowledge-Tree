---
id: bank-churners-feature-selection
title: "Case Study: Bank Churners Feature Selection"
type: concept
prerequisites: []
related: ["feature-selection", "select-from-model", "rfe", "decision-tree", "pca"]
alsoRelevantTo: []
source: Day 4 notebook
---

Dataset: `BankChurners.csv`, 10,127 rows × 21 columns. Target: `Attrition_Flag` (Existing Customer = 0, Attrited Customer = 1).

## 1. Prepare the data
```python
import pandas as pd
df = pd.read_csv("/content/BankChurners.csv")
df.drop('CLIENTNUM', axis=1, inplace=True)          # id column

label_map = {'Attrition_Flag': {'Existing Customer': 0, 'Attrited Customer': 1}}
df.replace(label_map, inplace=True)                 # label encoding of the target
df_ohe = pd.get_dummies(df)                         # one-hot encoding
```
See [[label-encoding]] and [[one-hot-encoding]].

## 2. Split the data
Y = target column `Attrition_Flag`, X = all the other 37 columns.
```python
X = df_ohe.drop('Attrition_Flag', axis=1)
Y = df_ohe['Attrition_Flag']

from sklearn.model_selection import train_test_split
X_train, X_test, Y_train, Y_test = train_test_split(X, Y, test_size=0.3,
                                                    random_state=7, stratify=Y)
Y.value_counts(normalize=True)          # check the class ratio in Y, Y_train, Y_test
```
`stratify=Y` keeps the class balance in both parts: [[stratified-split]], [[random-state]].

## 3. Unsupervised: PCA
```python
from sklearn.preprocessing import StandardScaler
sc = StandardScaler()
from sklearn.decomposition import PCA
pca = PCA(n_components=0.99, random_state=7)
```
See [[pca]] and [[sklearn-preprocessing-steps]].

## 4. Supervised: Decision Tree importance and RFE
Importance, threshold, mean-importance and top-5 / top-10 selection: [[select-from-model]]. RFE ranking: [[rfe]]. Tree: [[decision-tree]].

## 5. Your exercise
Load the **Employee Attrition** dataset (`EmployeeAttrition.csv`, 1,470 rows × 35 columns), then:
- clean it (basic) ([[data-preprocessing]])
- apply a **Decision Tree classifier**
- select the important features using the **mean of the importances as the threshold**
