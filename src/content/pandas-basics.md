---
id: pandas-basics
title: "Pandas Basics"
type: tool
prerequisites: []
related: ["machine-learning", "heart-disease-pandas-practice", "python-basics-practice", "data-preprocessing"]
alsoRelevantTo: []
source: Day 1 notes
---

## Dataset: `MarketArrivals.csv`
10,227 rows × 10 columns: market, month, year, quantity, priceMin, priceMax, priceMod, state, city, date.

## Code from your notebook
```python
import pandas as pd
df = pd.read_csv("/content/MarketArrivals.csv")
df.shape
df.info()

# Average --> mean()
df['quantity'].mean()
df['year'].unique()

# filter rows
df.loc[df['year'] == 2006]
df.loc[df['year'] == 2006, ['quantity']]

# for every year find average pricemin
print(df.groupby(['year'])['priceMin'].mean())
# for every state & every year
print(df.groupby(['state','year'])['priceMin'].mean())
# SQL: select state,year,avg(pricemin) from marketarrivals group by state,year
```

## Practice questions in your notebook
```python
# 1. Market with maximum records
df['market'].mode()

# 2. State with maximum number of markets
df.loc[:, ['state','market']].drop_duplicates().groupby(['state'])['market'].count().sort_values(ascending=False).head(1)

# 3. Max priceMax for one market, for every year
df[df['market'] == 'ABOHAR(PB)'].groupby('year')['priceMax'].max()
```
> Note: your notebook wrote `pricemin` / `pricemax` in a few places, but the column names are `priceMin` / `priceMax`. I used the real column names here.

## Where this is used
Loading and exploring data is the first step of the [[ml-model-building-flow]].

## Practice
- [[heart-disease-pandas-practice]] (12 tasks on the Heart disease dataset)
- [[python-basics-practice]] (3 plain Python exercises)
- Using pandas for cleaning: [[data-preprocessing]]
