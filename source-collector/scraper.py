from playwright.sync_api import sync_playwright
import pandas as pd

COMPANY_URL = "https://www.instagram.com/go_noise/"

all_comments = []

BAD_WORDS = [
    "View all",
    "Reply",
    "Edited",
    "Messages",
    "Original audio",
    "Video credit",
    "For @",
    "likes",
    "like",
    "replies"
]

with sync_playwright() as p:

    browser = p.chromium.launch(headless=False)

    context = browser.new_context(
        storage_state="instagram_session.json"
    )

    page = context.new_page()

    print("Opening company page...")
    page.goto(COMPANY_URL)

    page.wait_for_timeout(10000)

    links = page.locator("a").evaluate_all(
        """
        elements => elements.map(e => e.href)
        """
    )

    post_links = []

    for link in links:

        if (
            "instagram.com" in link
            and ("/p/" in link or "/reel/" in link)
        ):

            if link not in post_links:
                post_links.append(link)

    post_links = post_links[:20]

    print(f"\nPosts Found: {len(post_links)}")

    for index, link in enumerate(post_links, start=1):

        print(f"\nProcessing Post {index}")

        page.goto(link)

        page.wait_for_timeout(8000)

        text = page.locator("body").inner_text()

        lines = [
            line.strip()
            for line in text.split("\n")
            if line.strip()
        ]

        caption = ""

        for line in lines:

            if (
                len(line) > 20
                and "View all" not in line
                and "Reply" not in line
            ):
                caption = line
                break

        print("Caption:", caption)

        for line in lines:

            if len(line) < 5:
                continue

            skip = False

            for bad in BAD_WORDS:

                if bad.lower() in line.lower():
                    skip = True
                    break

            if skip:
                continue

            # Remove usernames only
            if (
                len(line.split()) == 1
                and (
                    "_" in line
                    or "." in line
                )
            ):
                continue

            # Skip caption itself
            if line == caption:
                continue

            all_comments.append({
                "post_id": index,
                "post_url": link,
                "caption": caption,
                "comment": line
            })

    browser.close()

df = pd.DataFrame(all_comments)

df.to_csv("all_comments.csv", index=False)

print(f"\nTotal comments saved: {len(df)}")
print("Saved to all_comments.csv")