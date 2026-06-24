import pandas as pd

df = pd.read_csv("comments_with_sentiment.csv")


def group_product(product):

    product = str(product).lower()

    if "buds" in product:
        return "Buds"

    elif "watch" in product:
        return "Smart Watch"

    elif "ring" in product:
        return "Ring"

    elif "speaker" in product:
        return "Speaker"

    else:
        return "Unknown"


df["product_family"] = df["product"].apply(group_product)

result = pd.crosstab(
    df["product_family"],
    df["sentiment"]
)

print("\nProduct-wise Sentiment Summary:\n")
print(result)

result.to_csv("product_sentiment_summary.csv")

print("\nSaved to product_sentiment_summary.csv")