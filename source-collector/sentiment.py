import pandas as pd
from textblob import TextBlob

df = pd.read_csv("product_comments.csv")

sentiments = []

for comment in df["comment"]:

    polarity = TextBlob(str(comment)).sentiment.polarity

    if polarity > 0:
        sentiments.append("POSITIVE")

    elif polarity < 0:
        sentiments.append("NEGATIVE")

    else:
        sentiments.append("NEUTRAL")

df["sentiment"] = sentiments

df.to_csv("comments_with_sentiment.csv", index=False)

print("\nSentiment Counts:\n")
print(df["sentiment"].value_counts())

print("\nSaved to comments_with_sentiment.csv")