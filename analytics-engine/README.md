@"
# Brand Reputation Monitor

A simple tool that searches the web for public opinions about a company (Reddit, Quora, Trustpilot) and runs sentiment analysis on the results to give a quick reputation snapshot.

## How it works

1. User enters a company website URL.
2. The app extracts the company name from the URL.
3. It queries SerpApi (Google Search API) for:
   - {company} reviews reddit
   - {company} reviews quora
   - {company} reviews trustpilot
4. Result titles and snippets are collected as review text.
5. Each piece of text is run through a Hugging Face sentiment analysis pipeline (DistilBERT - SST-2).
6. The app prints each comment with its sentiment label/score, plus an overall positive/negative summary.

## Tech Stack

- Python
- SerpApi - Google search results via API (no scraping/CAPTCHA)
- Hugging Face transformers - sentiment analysis (DistilBERT SST-2)
- python-dotenv - environment variable management

## Setup

1. Clone the repo
2. Create and activate a virtual environment
3. Install dependencies: pip install -r requirements.txt
4. Create a .env file with SERPAPI_KEY=your_key_here
5. Run: python backend/main.py

## Notes

- Free SerpApi plan allows 250 searches/month.
- Sentiment analysis uses snippet text from search results, not full review pages.
- .env file is excluded from version control via .gitignore.
