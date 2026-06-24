Instagram Product Sentiment Analysis

Overview

This project automatically analyzes customer sentiment from a company's Instagram page.

The user provides an Instagram company URL, and the system:

* Fetches recent posts and reels
* Extracts comments automatically
* Detects products from captions, hashtags, and comments
* Performs sentiment analysis
* Generates a product-wise sentiment summary

 Workflow

Company Instagram URL
        ↓
Fetch Posts/Reels
        ↓
Extract Comments
        ↓
Detect Products
        ↓
Sentiment Analysis
        ↓
Generate Product-wise Report
```

---

 Features

* Automatic Instagram post discovery
* Comment extraction using Playwright
* Product detection from captions, hashtags, and comments
* Sentiment classification (Positive, Negative, Neutral)
* Product-wise sentiment summary
* CSV report generation

---
Technologies Used

* Python
* Playwright
* Pandas
* TextBlob

---
 Project Structure

```text
product sentiment analysis/
│
├── scraper.py
├── product_detection.py
├── sentiment.py
├── analysis.py
├── README.md
├── .gitignore
```

Output Files
all_comments.csv

Contains extracted comments from Instagram posts.
 product_comments.csv

Contains detected product information for each comment.

comments_with_sentiment.csv

Contains sentiment labels for each comment.

 product_sentiment_summary.csv

Contains product-wise sentiment statistics.

---

 Example Output

Product Family      Positive  Negative  Neutral

Master Buds            45         8       250
Alt Buds               20         3       120
Smart Watch            14         3       150
Unknown                27         7       308
```

---

 Future Enhancements

* Advanced product detection using LLMs
* OCR-based product identification from reels and images
* Customer perspective extraction
* Aspect-based sentiment analysis
* Product campaign grouping



Gayathri

B.Tech Data Science Engineering

```
```
