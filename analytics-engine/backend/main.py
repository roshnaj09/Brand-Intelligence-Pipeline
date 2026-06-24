from scraper import get_reviews
from sentiment import analyse


url = input(
    "Enter company website: "
)

company = (
    url
    .replace(
        "https://www.",
        ""
    )
    .split(".")[0]
)

print(
    "\nCompany:",
    company
)

reviews = get_reviews(
    company
)

results, pos, neg = analyse(
    reviews
)

print("\nCOMMENTS\n")

for r in results:

    print(
        "\n",
        r["label"],
        "|",
        r["score"]
    )

    print(
        r["text"]
    )

print("\nSUMMARY")

print(
    "Positive:",
    pos
)

print(
    "Negative:",
    neg
)