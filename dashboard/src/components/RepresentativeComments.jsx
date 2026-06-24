import React from 'react'

export default function RepresentativeComments({ topPositive = [], topNegative = [] }) {
  return (
    <div className="rep-comments-grid">
      <div className="rep-comment-card positive">
        <h4 style={{ color: 'var(--positive)' }}>Most Influential Positive Comments</h4>
        {topPositive.length > 0 ? topPositive.map((c, i) => (
          <div key={i} className="rep-comment-item positive">
            <p className="rep-comment-text">{c.text}</p>
            <div className="rep-comment-meta">
              <span className="platform-badge">{c.platform}</span>
              <span>{Math.round((c.confidence || 0) * 100)}% confidence</span>
            </div>
          </div>
        )) : <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>None found.</p>}
      </div>

      <div className="rep-comment-card negative">
        <h4 style={{ color: 'var(--negative)' }}>Most Influential Negative Comments</h4>
        {topNegative.length > 0 ? topNegative.map((c, i) => (
          <div key={i} className="rep-comment-item negative">
            <p className="rep-comment-text">{c.text}</p>
            <div className="rep-comment-meta">
              <span className="platform-badge">{c.platform}</span>
              <span>{Math.round((c.confidence || 0) * 100)}% confidence</span>
            </div>
          </div>
        )) : <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>None found.</p>}
      </div>
    </div>
  )
}
