import os
from dotenv import load_dotenv
from serpapi import GoogleSearch

load_dotenv()

API_KEY = os.getenv("SERPAPI_KEY")


def get_reviews(company):
    reviews = []

    queries = [
        f"{company} reviews reddit",
        f"{company} reviews quora",
        f"{company} reviews trustpilot",
    ]

    for q in queries:
        print("\nSearching:", q)

        params = {
            "engine": "google",
            "q": q,
            "api_key": API_KEY,
            "num": 10,
        }

        search = GoogleSearch(params)
        results = search.get_dict()

        organic_results = results.get("organic_results", [])

        for r in organic_results:
            title = r.get("title", "")
            snippet = r.get("snippet", "")

            text = f"{title} - {snippet}".strip()

            if len(text) > 20:
                reviews.append(text)

    return reviews[:30]