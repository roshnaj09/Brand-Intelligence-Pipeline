import pandas as pd
import re

df = pd.read_csv("all_comments.csv")

PRODUCT_KEYWORDS = [
    "buds",
    "airbuds",
    "masterbuds",
    "smartwatch",
    "watch",
    "colorfit",
    "ring",
    "speaker",
    "neckband"
]

STOP_WORDS = [
    "For",
    "And",
    "With",
    "The",
    "To",
    "From",
    "Including",
    "Regarding",
    "About"
]


def clean_product_name(name):

    name = str(name)

    name = name.replace("_", " ")
    name = re.sub(r'([a-z])([A-Z])', r'\1 \2', name)

    words = []

    for word in name.split():

        if len(word) > 1:
            words.append(word.capitalize())

    return " ".join(words)


def remove_stop_words(product):

    words = product.split()

    cleaned = []

    for word in words:

        if word.capitalize() in STOP_WORDS:
            break

        cleaned.append(word)

    return " ".join(cleaned)


def detect_from_hashtags(text):

    hashtags = re.findall(r"#(\w+)", str(text))

    for tag in hashtags:

        tag_lower = tag.lower()

        for keyword in PRODUCT_KEYWORDS:

            if keyword in tag_lower:

                return clean_product_name(tag)

    return None


def detect_from_text(text):

    text = str(text)

    patterns = [
        r'(Buds\s+[A-Za-z0-9]+\s*[A-Za-z0-9]*)',
        r'(Master\s+Buds\s+[A-Za-z0-9]+)',
        r'(Smart\s+Watch)',
        r'(ColorFit\s+[A-Za-z0-9]+)',
        r'(Luna\s+Ring)',
        r'(AirBuds\s+[A-Za-z0-9]+)'
    ]

    for pattern in patterns:

        match = re.search(pattern, text, re.IGNORECASE)

        if match:

            product = clean_product_name(match.group(1))
            product = remove_stop_words(product)

            return product

    return None


product_map = {}

for post_id in df["post_id"].unique():

    post_rows = df[df["post_id"] == post_id]

    product = None

    # Priority 1: Hashtags in captions
    for _, row in post_rows.iterrows():

        product = detect_from_hashtags(row["caption"])

        if product:
            break

    # Priority 2: Caption text
    if not product:

        for _, row in post_rows.iterrows():

            product = detect_from_text(row["caption"])

            if product:
                break

    # Priority 3: Comments
    if not product:

        for _, row in post_rows.iterrows():

            product = detect_from_text(row["comment"])

            if product:
                break

    if not product:

        product = f"Unknown_Post_{post_id}"

    product_map[post_id] = product


df["product"] = df["post_id"].map(product_map)

df.to_csv("product_comments.csv", index=False)

print("\nDetected Products By Post:\n")

for post_id, product in product_map.items():

    print(f"Post {post_id}: {product}")

print("\nSaved to product_comments.csv")