import React from 'react'
import { ThumbsUp, ThumbsDown } from 'lucide-react'

export default function ThemesPanel({ positiveThemes, negativeThemes }) {
  return (
    <div className="themes-grid">
      <div className="themes-card positive">
        <h3><ThumbsUp size={14} style={{ verticalAlign: -2, marginRight: 6 }} />Top Positive Themes</h3>
        <div>
          {positiveThemes.length > 0 ? positiveThemes.map((t) => (
            <span key={t} className="theme-tag positive">{t}</span>
          )) : <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>No strong positive themes detected.</span>}
        </div>
      </div>
      <div className="themes-card negative">
        <h3><ThumbsDown size={14} style={{ verticalAlign: -2, marginRight: 6 }} />Top Negative Themes</h3>
        <div>
          {negativeThemes.length > 0 ? negativeThemes.map((t) => (
            <span key={t} className="theme-tag negative">{t}</span>
          )) : <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>No strong negative themes detected.</span>}
        </div>
      </div>
    </div>
  )
}
