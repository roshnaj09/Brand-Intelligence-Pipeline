from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=False)

    context = browser.new_context()
    page = context.new_page()

    page.goto("https://www.instagram.com")

    print("Login to Instagram manually.")
    input("After login, press Enter here...")

    context.storage_state(path="instagram_session.json")

    print("Session saved successfully!")

    browser.close()