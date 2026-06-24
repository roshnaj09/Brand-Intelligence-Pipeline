# Brand Intelligence Pipeline

## Overview

Brand Intelligence Pipeline is a multi-platform sentiment and reputation analysis system that collects user opinions from social media platforms, analyzes sentiment, extracts insights, and visualizes results through an interactive dashboard.

## Pipeline Architecture

User enters company/product name
│
▼
Source Collector
(Instagram, YouTube, Reddit ...)
│
▼
Comment Extractor
│
▼
Sentiment Module
(Positive / Neutral / Negative)
│
▼
Analytics Engine

* Average Score
* Top Complaints
* Top Praises
* Trend Analysis
  │
  ▼
  Dashboard

## Modules

### Source Collector

Collects comments and reviews from social media platforms.

### Comment Extractor

Preprocesses and cleans collected comments.

### Sentiment Module

Classifies comments into Positive, Neutral, and Negative categories using NLP models.

### Analytics Engine

Generates reputation metrics, trend analysis, and key insights.

### Dashboard

Provides visual analytics and sentiment visualization.

## Technologies

* Python
* FastAPI
* Playwright
* Transformers
* React
* Vite
* GitHub Actions

## Repository Structure

BrandPulse/
├── source-collector/
├── comment-extractor/
├── sentiment-module/
├── analytics-engine/
├── dashboard/
└── docs/
