from transformers import pipeline


classifier = pipeline(
    "sentiment-analysis"
)


def analyse(texts):

    results = []

    pos = 0
    neg = 0

    for t in texts:

        r = classifier(t)[0]

        if r["label"] == "POSITIVE":
            pos += 1
        else:
            neg += 1

        results.append(
            {
                "text": t,
                "label": r["label"],
                "score": round(
                    r["score"],
                    2
                ),
            }
        )

    return results, pos, neg