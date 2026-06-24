import React from 'react'

export default function LoadingScreen({ company, progress }) {
  return (
    <div className="loading-screen">
      <div className="spinner-ring" />

      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, marginBottom: 6 }}>
          Analyzing <span style={{ color: 'var(--accent-light)' }}>{company}</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
          This usually takes 30–90 seconds depending on source availability
        </p>
      </div>

      <div className="progress-bar-wrap">
        <div className="progress-label">
          <span>Progress</span>
          <span>{Math.max(0, progress.progress)}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${Math.max(0, progress.progress)}%` }} />
        </div>
        <p className="progress-task">{progress.task}</p>
      </div>
    </div>
  )
}
