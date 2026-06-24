import React, { useState } from 'react'
import { Search, ArrowRight, Radar } from 'lucide-react'

const EXAMPLES = ['Zomato', 'Swiggy', 'Amazon', 'Netflix', 'Tesla']

export default function HeroSearch({ onAnalyze, error }) {
  const [value, setValue] = useState('')

  const submit = (name) => {
    const trimmed = (name ?? value).trim()
    if (trimmed) onAnalyze(trimmed)
  }

  return (
    <div className="hero">
      <div className="hero-badge">
        <span className="dot" />
        Live multi-source reputation intelligence
      </div>

      <h1 className="hero-title">
        Know what the internet<br />
        really thinks about <span className="highlight">your brand</span>
      </h1>

      <p className="hero-subtitle">
        Enter a company name. SentimentScope scours Reddit, Quora, YouTube, review
        sites and forums, then turns the noise into a clear reputation score.
      </p>

      <div className="search-box">
        <div className="search-input-wrap">
          <Search size={20} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Enter a company or brand name…"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            autoFocus
          />
          <button className="btn-analyze" onClick={() => submit()} disabled={!value.trim()}>
            <Radar size={16} />
            Analyze
            <ArrowRight size={16} />
          </button>
        </div>

        {error && (
          <p style={{ color: 'var(--negative)', fontSize: 13, marginTop: 12, textAlign: 'center' }}>
            {error}
          </p>
        )}

        <div className="examples-row">
          {EXAMPLES.map((ex) => (
            <button key={ex} className="example-chip" onClick={() => submit(ex)}>
              {ex}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
